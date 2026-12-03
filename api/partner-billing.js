/* global process */
/**
 * Brand Studio billing endpoint.
 *
 *   GET  /api/partner-billing?brand=X        plan, status, payment history
 *   POST /api/partner-billing { brand, action: 'checkout' | 'portal' }
 *        returns a Stripe-hosted URL. The browser goes to Stripe; card details
 *        never touch ayna.
 *
 * Who: brand owners and members for their own brand, and the ayna team.
 * Off (404) unless PARTNER_STUDIO_ENABLED=1. Checkout only works when
 * billingConfig() says configured (test key, or a live key with approval).
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor, canOpen } from './_partnerStudio/access.js';
import { billingConfig, PRICE_USD, stripe, subscriptionFor } from './_partnerStudio/billing.js';

const origin = (req) => {
  const h = req.headers || {};
  const host = h['x-forwarded-host'] || h.host || 'www.aynahealth.co';
  return `${h['x-forwarded-proto'] || 'https'}://${host}`;
};

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET' && req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  const body = req.method === 'POST' ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {}) : {};
  const brand = String((req.method === 'POST' ? body.brand : req.query?.brand) || '').slice(0, 120);
  if (!brand || !(access.team || canOpen(access, brand))) return res.status(403).json({ error: 'forbidden' });

  const cfg = billingConfig();
  const sub = await subscriptionFor(brand, { admin });

  if (req.method === 'GET') {
    let payments = [];
    if (cfg.configured && sub.row?.stripe_customer_id) {
      try {
        const inv = await stripe().invoices.list({ customer: sub.row.stripe_customer_id, limit: 24 });
        payments = inv.data.map((i) => ({ id: i.id, date: new Date(i.created * 1000).toISOString().slice(0, 10), amount: i.amount_paid / 100, currency: i.currency.toUpperCase(), status: i.status, pdf: i.invoice_pdf || null }));
      } catch { payments = null; }
    }
    return res.status(200).json({ plan: { name: 'Brand Studio', price: PRICE_USD, interval: 'month', trial: false }, billing: { configured: cfg.configured, mode: cfg.mode, reason: cfg.reason || null }, status: sub.status, active: sub.active, cancelAtPeriodEnd: Boolean(sub.row?.cancel_at_period_end), renewsOn: sub.row?.current_period_end || null, payments, commission: { active: false } });
  }

  if (!cfg.configured) return res.status(409).json({ error: 'billing_not_configured', reason: cfg.reason });
  try {
    if (body.action === 'portal') {
      if (!sub.row?.stripe_customer_id) return res.status(409).json({ error: 'no_customer' });
      const s = await stripe().billingPortal.sessions.create({ customer: sub.row.stripe_customer_id, return_url: `${origin(req)}/partner-studio.html?view=account&brand=${encodeURIComponent(brand)}` });
      return res.status(200).json({ url: s.url });
    }
    if (body.action === 'checkout') {
      if (sub.active) return res.status(409).json({ error: 'already_active' });
      const s = await stripe().checkout.sessions.create({
        mode: 'subscription',
        line_items: [{ price: cfg.price, quantity: 1 }],
        customer_email: user.email || undefined,
        client_reference_id: brand,
        metadata: { product: 'brand_studio', brand },
        subscription_data: { metadata: { product: 'brand_studio', brand } },
        allow_promotion_codes: false,
        success_url: `${origin(req)}/partner-studio.html?view=account&brand=${encodeURIComponent(brand)}&billing=done`,
        cancel_url: `${origin(req)}/partner-studio.html?view=account&brand=${encodeURIComponent(brand)}`,
      });
      return res.status(200).json({ url: s.url });
    }
    return res.status(400).json({ error: 'unknown_action' });
  } catch (e) {
    console.error('[partner-billing]', e?.type || e?.message);
    return res.status(502).json({ error: 'stripe_failed' });
  }
}
