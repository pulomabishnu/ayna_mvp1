/* global process */
/**
 * Brand Studio billing ($39/month, paid only, no free trial).
 *
 * Separate from ayna Pro (api/_pro.js): its own Stripe price, its own table
 * (public.brand_studio_subscriptions, migration 20261203120000), its own env.
 * Nothing here charges anyone unless all of these are true:
 *   BRAND_STUDIO_STRIPE_SECRET_KEY  a Stripe key (test mode, sk_test_..., until approved)
 *   BRAND_STUDIO_PRICE_ID           the $39/month recurring price
 *   and, for a live key, BRAND_STUDIO_BILLING_LIVE=1 (needs Ameera's approval).
 * Paid access is enforced only when BRAND_STUDIO_BILLING_ENFORCED=1.
 *
 * Commission on attributable sales: the table brand_studio_commission_terms
 * exists for later. No rate is set and nothing is ever computed from it until
 * terms are agreed in writing and recorded there.
 */
import Stripe from 'stripe';
import { getServiceClient } from '../_usageLimit.js';

export const PRICE_USD = 39;
/** People per brand account on the $39 plan (the ayna team never counts). */
export const SEAT_LIMIT = 3;
/** Ask ayna questions per brand per calendar month, shared by its people. */
export const ASK_MONTHLY_LIMIT = 50;
export const billingEnforced = () => process.env.BRAND_STUDIO_BILLING_ENFORCED === '1';
const key = () => String(process.env.BRAND_STUDIO_STRIPE_SECRET_KEY || '').trim();
export const isTestKey = (k = key()) => k.startsWith('sk_test_') || k.startsWith('rk_test_');

/** Configured = a key and price exist, and a live key has explicit approval. */
export function billingConfig() {
  const k = key();
  const price = String(process.env.BRAND_STUDIO_PRICE_ID || '').trim();
  if (!k || !price) return { configured: false, reason: 'not_configured', mode: null };
  if (!isTestKey(k) && process.env.BRAND_STUDIO_BILLING_LIVE !== '1') return { configured: false, reason: 'live_not_approved', mode: 'live' };
  return { configured: true, mode: isTestKey(k) ? 'test' : 'live', price };
}

export function stripe() { return new Stripe(key(), { maxNetworkRetries: 2, timeout: 10000 }); }

const ACTIVE = new Set(['active', 'trialing', 'past_due']);

/** Pure: is this subscription row good for access today? past_due keeps access during Stripe's retry window. */
export function rowActive(row, now = Date.now()) {
  if (!row || !ACTIVE.has(row.status)) return false;
  if (row.current_period_end && new Date(row.current_period_end).getTime() < now - 3 * 86400000) return false;
  return true;
}

/** Fail closed when enforcement is on: an unreadable table means no access. */
export async function subscriptionFor(brand, { admin = getServiceClient() } = {}) {
  if (!admin) return { active: false, status: 'unknown' };
  try {
    const { data, error } = await admin.from('brand_studio_subscriptions').select('brand, status, current_period_end, cancel_at_period_end, stripe_customer_id').eq('brand', brand).maybeSingle();
    if (error) return { active: false, status: 'unknown' };
    return { active: rowActive(data), status: data?.status || 'none', row: data || null };
  } catch {
    return { active: false, status: 'unknown' };
  }
}
