/* global process */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { livePerformance, buildQueries, _clearLiveCache } from './live.js';
import { billingConfig, rowActive, isTestKey } from './billing.js';
import { rowFromSubscription } from '../partner-billing-webhook.js';
import { scopeCatalog } from './access.js';

const env = { ...process.env };
afterEach(() => { process.env = { ...env }; _clearLiveCache(); });

describe('live PostHog activity', () => {
  beforeEach(() => { delete process.env.POSTHOG_PERSONAL_API_KEY; });
  it('without a key it says unavailable, never zero', async () => {
    expect(await livePerformance({ brand: 'Moon', productIds: ['p-a'], from: '2026-11-01', to: '2026-11-30' })).toEqual({ available: false, reason: 'not_configured' });
  });
  it('validates ids and dates so nothing typed reaches the query', () => {
    expect(buildQueries({ productIds: ["p-a') OR 1=1 --"], from: '2026-11-01', to: '2026-11-30' })).toBeNull();
    expect(buildQueries({ productIds: ['p-a'], from: "2026-11-01' --", to: '2026-11-30' })).toBeNull();
    const q = buildQueries({ productIds: ['p-a', 'bad id!'], categoryIds: ['intimate-care'], from: '2026-11-01', to: '2026-11-30' });
    expect(q.totals).toContain("IN ('p-a')");
    expect(q.totals).not.toContain('bad id');
    expect(q.totals).toMatch(/is_internal/);
    expect(q.totals).toMatch(/\$virt_is_bot/);
  });
  it('counts each person once across the brand and caches for 15 minutes', async () => {
    process.env.POSTHOG_PERSONAL_API_KEY = 'phx_test';
    let calls = 0;
    const fetchImpl = async (url, init) => {
      calls += 1;
      const q = JSON.parse(init.body).query.query;
      expect(init.headers.Authorization).toBe('Bearer phx_test');
      if (q.includes('GROUP BY bucket')) return { ok: true, json: async () => ({ columns: ['bucket', 'saw', 'opened', 'store'], results: [['2026-11-01T00:00:00Z', 5, 1, 0], ['2026-11-08T00:00:00Z', 7, 2, 1]] }) };
      if (q.includes('GROUP BY pid')) return { ok: true, json: async () => ({ columns: ['pid', 'saw', 'opened', 'store', 'rec'], results: [['p-a', 8, 2, 1, 0], ['p-b', 6, 1, 0, 0]] }) };
      if (q.includes('uniq(person_id) AS people')) return { ok: true, json: async () => ({ columns: ['people'], results: [[12]] }) };
      return { ok: true, json: async () => ({ columns: ['saw', 'opened', 'store', 'rec', 'search', 'browse'], results: [[11, 3, 1, 0, 1, 2]] }) };
    };
    const q = { brand: 'Moon', productIds: ['p-a', 'p-b'], categoryIds: ['intimate-care'], from: '2026-11-01', to: '2026-11-30' };
    const r = await livePerformance(q, { fetchImpl, now: 1000 });
    expect(r.totals).toEqual({ saw: 11, opened: 3, store: 1, rec: 0 });
    expect(r.totals.saw).toBeLessThan(8 + 6); // brand-level distinct, not a per-product sum
    expect(r.sources).toEqual({ search: 1, browse: 2, other: 0 });
    expect(r.recommendation).toEqual({ brandPeople: 0, categoryPeople: 12 });
    expect(r.trend).toEqual({ unit: 'week', points: [{ start: '2026-11-01', saw: 5, opened: 1, store: 0 }, { start: '2026-11-08', saw: 7, opened: 2, store: 1 }] });
    expect(JSON.stringify(r)).not.toMatch(/person_id|distinct_id|email/);
    await livePerformance(q, { fetchImpl, now: 1000 + 60000 });
    expect(calls).toBe(4);
  });
  it('a PostHog error is reported as unavailable', async () => {
    process.env.POSTHOG_PERSONAL_API_KEY = 'phx_test';
    const r = await livePerformance({ brand: 'Moon', productIds: ['p-a'], from: '2026-11-01', to: '2026-11-30' }, { fetchImpl: async () => ({ ok: false, status: 401 }) });
    expect(r).toMatchObject({ available: false, reason: 'unavailable' });
  });
});

describe('Brand Studio billing gates', () => {
  it('needs a key and a price; a live key needs explicit approval', () => {
    delete process.env.BRAND_STUDIO_STRIPE_SECRET_KEY; delete process.env.BRAND_STUDIO_PRICE_ID; delete process.env.BRAND_STUDIO_BILLING_LIVE;
    expect(billingConfig()).toMatchObject({ configured: false, reason: 'not_configured' });
    process.env.BRAND_STUDIO_STRIPE_SECRET_KEY = 'sk_test_123'; process.env.BRAND_STUDIO_PRICE_ID = 'price_1';
    expect(billingConfig()).toMatchObject({ configured: true, mode: 'test' });
    process.env.BRAND_STUDIO_STRIPE_SECRET_KEY = 'sk_live_123';
    expect(billingConfig()).toMatchObject({ configured: false, reason: 'live_not_approved' });
    expect(isTestKey('sk_live_x')).toBe(false);
  });
  it('active, past due and canceled subscriptions', () => {
    const now = Date.parse('2026-12-03');
    expect(rowActive({ status: 'active', current_period_end: '2026-12-20' }, now)).toBe(true);
    expect(rowActive({ status: 'past_due', current_period_end: '2026-12-02' }, now)).toBe(true);
    expect(rowActive({ status: 'canceled' }, now)).toBe(false);
    expect(rowActive(null, now)).toBe(false);
  });
  it('the webhook only touches Brand Studio subscriptions', () => {
    expect(rowFromSubscription({ id: 'sub_1', status: 'active', metadata: { product: 'pro' } })).toBeNull();
    expect(rowFromSubscription({ id: 'sub_2', status: 'active', customer: 'cus_1', current_period_end: 1767225600, metadata: { product: 'brand_studio', brand: 'Moon' } })).toMatchObject({ brand: 'Moon', status: 'active', stripe_customer_id: 'cus_1', stripe_subscription_id: 'sub_2' });
  });
});

describe('cross-brand scoping', () => {
  it('a brand sees its own matching verdict and conflicts, never a competitor’s', () => {
    const catalog = [
      { id: 'a', brand: 'Moon', listing: { x: 1 }, match: { status: 'limited', needs: [{ id: 'n', label: 'N', strength: 'strong' }], issues: [{ code: 'x' }] }, research: { claims: 2, conflicts: [{ attr: 'fragrance' }] } },
      { id: 'b', brand: 'Sun', listing: { x: 1 }, match: { status: 'limited', needs: [{ id: 'n', label: 'N', strength: 'strong' }], issues: [{ code: 'x' }] }, research: { claims: 3, conflicts: [{ attr: 'dyes' }] } },
    ];
    const [mine, theirs] = scopeCatalog(catalog, ['Moon']);
    expect(mine.match.issues).toHaveLength(1);
    expect(mine.research.conflicts).toHaveLength(1);
    expect(mine.listing).toBeTruthy();
    expect(theirs.match).toEqual({ needs: [{ id: 'n', label: 'N' }] });
    expect(theirs.research.conflicts).toBeUndefined();
    expect(theirs.listing).toBeUndefined();
  });
});
