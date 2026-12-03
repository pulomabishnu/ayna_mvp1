import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fulfillProInvoice } from './_pro.js';

// Nov 28: access on the website comes from the subscription's invoices. $0 first invoice = the 14-day trial.
const env = { STRIPE_RESTRICTED_KEY: 'rk_test', STRIPE_PRO_LIVEMODE: 'false', STRIPE_PRO_WEBHOOK_SECRET: 'whsec', STRIPE_PRO_PRODUCT_ID: 'prod_1' };
const now = 1_800_000_000;
let saved, trials;
const admin = {
  auth: { admin: { getUserById: async () => ({ data: { user: { id: 'u' } }, error: null }) } },
  from: (t) => ({
    upsert: async (row) => { if (t === 'pro_purchases') saved.push(row); if (t === 'pro_trials') trials.push(row.user_id); return { error: null }; },
  }),
};
const stripe = (invoice, { amount = 8999, trialEnd = now + 14 * 86400, lineAmount = 0 } = {}) => ({
  invoices: {
    retrieve: async () => invoice,
    listLineItems: async () => ({ data: [{ quantity: 1, amount: lineAmount, pricing: { price_details: { price: 'price_x' } }, period: { start: now, end: trialEnd } }] }),
  },
  subscriptions: { retrieve: async () => ({ id: 'sub_1', status: 'trialing', livemode: false, customer: 'cus', trial_end: trialEnd, cancel_at_period_end: false,
    metadata: { flow: 'ayna_pro_v2', user_id: '11111111-2222-3333-4444-555555555555', plan: 'year' } }) },
  prices: { retrieve: async () => ({ id: 'price_x', product: 'prod_1', currency: 'usd', unit_amount: amount, livemode: false, recurring: { interval: 'year', interval_count: 1 } }) },
  invoicePayments: { list: async () => ({ data: [] }) },
});
const inv = (o) => ({ id: 'in_1', status: 'paid', livemode: false, currency: 'usd', parent: { subscription_details: { subscription: 'sub_1' } }, ...o });

describe('website subscription invoices (Nov 28)', () => {
  beforeEach(() => { saved = []; trials = []; for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v); });

  it('the $0 first invoice grants the 14-day trial and marks the trial used', async () => {
    await fulfillProInvoice(stripe(inv({ billing_reason: 'subscription_create', amount_paid: 0 })), admin, 'in_1', 'now');
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({ plan: 'year', payment_intent_id: 'invoice_in_1', subscription_id: 'sub_1' });
    expect((Date.parse(saved[0].term_ends_at) - Date.parse(saved[0].term_starts_at)) / 864e5).toBe(14);
    expect(trials).toEqual(['11111111-2222-3333-4444-555555555555']);
  });

  it('refuses a price that is not $89.99/year', async () => {
    await expect(fulfillProInvoice(stripe(inv({ billing_reason: 'subscription_create', amount_paid: 0 }), { amount: 4500 }), admin, 'in_1', 'now')).rejects.toThrow();
    expect(saved).toHaveLength(0);
  });

  it('refuses a free invoice that is not the trial', async () => {
    await expect(fulfillProInvoice(stripe(inv({ billing_reason: 'subscription_cycle', amount_paid: 0 })), admin, 'in_1', 'now')).rejects.toThrow();
  });

  it('a renewal charge of $89.99 grants its year', async () => {
    await fulfillProInvoice(stripe(inv({ billing_reason: 'subscription_cycle', amount_paid: 8999 }), { lineAmount: 8999, trialEnd: now + 365 * 86400 }), admin, 'in_1', 'now');
    expect(saved).toHaveLength(1);
    expect(trials).toHaveLength(0);
  });
});
