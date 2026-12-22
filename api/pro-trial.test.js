import { describe, expect, it, vi, beforeEach } from 'vitest';

// Nov 28 (founder: "keep pricing exact same as app"): the website sells $89.99/year and $8.99/month with the
// app's 14-day free trial (card on file, renews unless canceled). One trial per account.
const db = { trials: new Set(), subs: [], purchases: [] };
function from(name) {
  const q = { _id: null };
  q.select = () => q;
  q.eq = (_k, v) => { q._id = v; return q; };
  q.in = () => q;
  q.limit = async () => ({ data: name === 'pro_subscriptions' ? db.subs : name === 'pro_purchases' ? db.purchases : [], error: null });
  q.maybeSingle = async () => ({ data: name === 'pro_trials' && db.trials.has(q._id) ? { user_id: q._id } : null, error: null });
  return q;
}
const create = vi.fn(async () => ({ url: 'https://checkout.stripe.com/c/pay/x' }));
vi.mock('./_usageLimit.js', () => ({ verifyUser: vi.fn(async () => ({ user: { id: 'u1', email: 'a@gmail.com' }, admin: { from } })), getServiceClient: vi.fn(), claimEcosystemBuild: vi.fn() }));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }) }));
vi.mock('./_pro.js', async (orig) => ({
  ...(await orig()),
  proStatus: vi.fn(async () => ({ active: false, hasPurchase: false, launchAt: null, termEndsAt: null, temporaryUntil: null })),
  proConfig: () => ({ enabled: true, product: 'prod_1', origin: 'https://www.aynahealth.co' }),
  proStripe: () => ({ checkout: { sessions: { create } } }),
}));

const { default: handler } = await import('./pro.js');
const res = () => ({ statusCode: 200, body: null, headers: {}, setHeader(k, v) { this.headers[k] = v; }, getHeader(k) { return this.headers[k]; }, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; }, end() { return this; } });
const post = async (body) => { const r = res(); await handler({ method: 'POST', headers: {}, body }, r); return r; };
const rid = '11111111-2222-3333-4444-555555555555';

describe('website Pro matches the app (Nov 28)', () => {
  beforeEach(() => { db.trials.clear(); db.subs = []; db.purchases = []; create.mockClear(); });

  it('yearly: $89.99 a year with a 14-day trial and a card required', async () => {
    const r = await post({ plan: 'year', requestId: rid });
    expect(r.body.url).toContain('checkout.stripe.com');
    const args = create.mock.calls[0][0];
    expect(args.line_items).toEqual([{ price_data: { currency: 'usd', product: 'prod_1', unit_amount: 8999, recurring: { interval: 'year' } }, quantity: 1 }]);
    expect(args.payment_method_collection).toBe('always');
    expect(args.allow_promotion_codes).toBe(true);
    expect(args.subscription_data.trial_period_days).toBe(14);
    expect(args.discounts).toBeUndefined();
    expect(args.custom_text.submit.message).toMatch(/^14 days free, then \$89\.99\/year\. You won't be charged today\./);
  });

  it('monthly: $8.99 a month', async () => {
    await post({ plan: 'month', requestId: rid });
    expect(create.mock.calls[0][0].line_items[0].price_data).toMatchObject({ unit_amount: 899, recurring: { interval: 'month' } });
  });

  it('no second trial: used the old no-card trial or the app trial, or subscribed before', async () => {
    db.trials.add('u1');
    await post({ plan: 'year', requestId: rid });
    const args = create.mock.calls[0][0];
    expect(args.subscription_data.trial_period_days).toBeUndefined();
    expect(args.custom_text.submit.message).toMatch(/^Charged \$89\.99 today/);
  });

  it('promotion codes (LOVEAYNA etc.) only on her first website subscription: once per person (Dec 21)', async () => {
    db.purchases = [{ session_id: 'cs_1' }];
    await post({ plan: 'month', requestId: rid });
    expect(create.mock.calls[0][0].allow_promotion_codes).toBe(false);
  });

  it('the old no-card trial no longer starts', async () => {
    const r = await post({ action: 'start_trial' });
    expect(r.body).toEqual({ started: false, reason: 'checkout' });
  });
});
