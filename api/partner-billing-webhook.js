/* global Buffer, process */
/**
 * Stripe webhook for Brand Studio subscriptions only (metadata.product =
 * 'brand_studio'). Verifies the signature with BRAND_STUDIO_STRIPE_WEBHOOK_SECRET
 * and keeps public.brand_studio_subscriptions in sync. Ignores every other
 * Stripe event, so it can never touch ayna Pro.
 */
import { stripe, billingConfig } from './_partnerStudio/billing.js';
import { getServiceClient } from './_usageLimit.js';

export const config = { api: { bodyParser: false } };

async function rawBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(typeof c === 'string' ? Buffer.from(c) : c);
  return Buffer.concat(chunks);
}

/** Pure: the row to store for a Stripe subscription object, or null when it isn't Brand Studio. */
export function rowFromSubscription(subObj) {
  const meta = subObj?.metadata || {};
  if (meta.product !== 'brand_studio' || !meta.brand) return null;
  const end = subObj.current_period_end || subObj.items?.data?.[0]?.current_period_end;
  return {
    brand: String(meta.brand).slice(0, 120),
    status: subObj.status,
    stripe_customer_id: typeof subObj.customer === 'string' ? subObj.customer : subObj.customer?.id || null,
    stripe_subscription_id: subObj.id,
    current_period_end: end ? new Date(end * 1000).toISOString() : null,
    cancel_at_period_end: Boolean(subObj.cancel_at_period_end),
    updated_at: new Date().toISOString(),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  const secret = String(process.env.BRAND_STUDIO_STRIPE_WEBHOOK_SECRET || '').trim();
  if (!billingConfig().configured || !secret) return res.status(404).json({ error: 'not_found' });
  let event;
  try {
    event = stripe().webhooks.constructEvent(await rawBody(req), req.headers['stripe-signature'], secret);
  } catch {
    return res.status(400).json({ error: 'bad_signature' });
  }
  const admin = getServiceClient();
  if (!admin) return res.status(503).json({ error: 'db_unavailable' });
  try {
    let subObj = null;
    if (event.type === 'checkout.session.completed' && event.data.object?.metadata?.product === 'brand_studio' && event.data.object.subscription) {
      subObj = await stripe().subscriptions.retrieve(event.data.object.subscription);
    } else if (event.type.startsWith('customer.subscription.')) {
      subObj = event.data.object;
    }
    const row = rowFromSubscription(subObj);
    if (row) {
      const { error } = await admin.from('brand_studio_subscriptions').upsert(row, { onConflict: 'brand' });
      if (error) throw error;
    }
    return res.status(200).json({ received: true });
  } catch (e) {
    console.error('[partner-billing-webhook]', e?.message);
    return res.status(500).json({ error: 'sync_failed' });
  }
}
