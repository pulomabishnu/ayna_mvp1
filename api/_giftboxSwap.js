/* global process */
/**
 * Gift box "don't have it": take items off an order and email the winner a
 * link to pick something else or say "I'm ok" (supabase/migrations/20261205120000_giftbox_swap.sql).
 *
 * Used by /admin/gift (the "Don't have it" button) and by the hourly sweep
 * (api/giftbox-sweep.js), which does the same for items whose Reselling HQ
 * status became "Sold" (sold out on a resale platform). "Given away" and
 * "On hold" are how gift box items themselves are tracked in Reselling HQ,
 * so they never trigger it.
 */
import { randomBytes } from 'node:crypto';
import { fetchHqStatuses, syncFromSheet } from './_giftboxSheet.js';
import { giftboxCcRecipients, outOfStockEmail, sendGiftboxEmail } from './_giftbox.js';

export const OPEN_STATUSES = ['new', 'preparing'];
/** Reselling HQ statuses that mean "we don't have it any more". */
export const SOLD_OUT_HQ_STATUSES = ['sold'];

export const newSwapToken = () => randomBytes(18).toString('base64url');

/**
 * Takes each product off the order (one transaction each), then sends one email
 * listing everything taken off in this call. Never throws for an email problem.
 * @returns {{ ok, removed: [], roomCents, order, email: { ok, skipped?, error? }, errors: [] }}
 */
export async function removeItems(db, orderId, productIds, { reason = 'manual', by = '', notify = true, sendImpl = sendGiftboxEmail } = {}) {
  const removed = [];
  const errors = [];
  let last = null;
  for (const productId of productIds) {
    const { data, error } = await db.rpc('giftbox_remove_item', { p_order: orderId, p_product: productId, p_reason: reason, p_by: by, p_token: newSwapToken() });
    if (error) throw error;
    if (data?.ok) { removed.push(data.removed); last = data; } else errors.push({ productId, error: data?.error || 'failed' });
  }
  if (!removed.length) return { ok: false, removed, errors, email: { ok: false, skipped: true } };

  const order = last.order;
  let email = { ok: false, skipped: true };
  if (notify && order.ship_email && order.swap_token) {
    try {
      const message = outOfStockEmail({ name: order.ship_name, removed, roomCents: last.roomCents, budgetCents: order.budget_cents, token: order.swap_token });
      email = await sendImpl(order.ship_email, message, { cc: giftboxCcRecipients() });
      if (email.ok) await db.from('giftbox_orders').update({ swap_emailed_at: new Date().toISOString() }).eq('id', order.id);
      else if (!email.skipped) console.error('[giftbox swap] email', email.error);
    } catch (e) {
      console.error('[giftbox swap] email', e?.message || e);
      email = { ok: false, error: 'email_failed' };
    }
  }
  return { ok: true, removed, errors, roomCents: last.roomCents, order, email };
}

/**
 * Open orders (new / preparing) holding a product whose Reselling HQ status is
 * "Sold". Pure, for tests: orders as stored, products as stored (id, hq_id).
 * @returns {Array<{ orderId, productIds: string[] }>}
 */
export function findSoldOut(orders, products, statuses) {
  const soldOut = new Set(products
    .filter((p) => p.hq_id && SOLD_OUT_HQ_STATUSES.includes(String(statuses.get(p.hq_id) || '').trim().toLowerCase()))
    .map((p) => p.id));
  return orders
    .filter((o) => OPEN_STATUSES.includes(o.status))
    .map((o) => ({ orderId: o.id, productIds: [...new Set((o.items || []).map((it) => it.id).filter((id) => soldOut.has(id)))] }))
    .filter((x) => x.productIds.length);
}

/**
 * The hourly sweep. Off unless GIFTBOX_AUTO_SOLD_OUT=1: until then it only
 * reports what it would take off (dryRun), so the team can check it first.
 */
export async function sweepSoldOut(db, { fetchImpl = fetch, sendImpl = sendGiftboxEmail } = {}) {
  const live = process.env.GIFTBOX_AUTO_SOLD_OUT === '1';
  await syncFromSheet(db, { force: true, fetchImpl });
  const hq = await fetchHqStatuses({ fetchImpl });
  if (!hq.ok) return { ok: false, error: hq.error };

  const [o, p] = await Promise.all([
    db.from('giftbox_orders').select('id, status, items, ship_name').in('status', OPEN_STATUSES).limit(500),
    db.from('giftbox_products').select('id, hq_id, brand, name').not('hq_id', 'is', null),
  ]);
  if (o.error) throw o.error;
  if (p.error) throw p.error;
  const hits = findSoldOut(o.data || [], p.data || [], hq.statuses);
  if (!live) {
    const names = new Map((p.data || []).map((x) => [x.id, [x.brand, x.name].filter(Boolean).join(' · ')]));
    const byOrder = new Map((o.data || []).map((x) => [x.id, x.ship_name]));
    return { ok: true, dryRun: true, wouldRemove: hits.map((h) => ({ orderId: h.orderId, shipName: byOrder.get(h.orderId), items: h.productIds.map((id) => names.get(id) || id) })) };
  }
  const results = [];
  for (const h of hits) {
    const r = await removeItems(db, h.orderId, h.productIds, { reason: 'sold_out', by: 'Reselling HQ (sold out)', sendImpl });
    results.push({ orderId: h.orderId, removed: r.removed.length, emailed: Boolean(r.email?.ok), errors: r.errors });
  }
  return { ok: true, dryRun: false, results };
}
