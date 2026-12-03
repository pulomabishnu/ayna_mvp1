/**
 * /api/partner-studio: feature flag, admin gate, tenant validation and the
 * "no consumer data" contract (Phase 1 plan, pp.13 and 17). Fictional seed data.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { fixtureSnapshot } from '../src/partnerStudio/engine/fixture.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'admin@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-unconfirmed': { id: 'a2', email: 'admin@aynahealth.co', email_confirmed_at: null, confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'member@example.com', email_confirmed_at: CONFIRMED },
  'tok-guest': { id: 'g1', email: 'admin@aynahealth.co', email_confirmed_at: CONFIRMED, is_anonymous: true },
};
const MEMBERS = { 'member@example.com': [{ brand: 'Demo Brand', revoked_at: null }, { brand: 'Out Of Scope Co', revoked_at: '2026-11-01T00:00:00Z' }] };
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: () => ({ select: () => ({ eq: async (_k, email) => ({ data: MEMBERS[email] || [], error: null }) }) }),
  }),
}));
const holder = vi.hoisted(() => ({ snap: null }));
const rl = vi.hoisted(() => ({ counts: {} }));
vi.mock('./_rateLimit.js', () => ({
  getClientIp: () => '127.0.0.1',
  // Counts per key; the hourly per-person limit stays generous so the monthly plan limit is what these tests reach.
  rateLimit: async (key, { max }) => { rl.counts[key] = (rl.counts[key] || 0) + 1; return rl.counts[key] > max ? { ok: false, retryAfterSec: 60 } : { ok: true }; },
}));
vi.mock('./_partnerStudio/snapshot.js', () => ({ get default() { return holder.snap; } }));

const call = async (query = {}, token = 'tok-admin') => {
  const { default: handler } = await import('./partner-studio.js');
  const res = mockRes();
  await handler({ method: 'GET', query, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

beforeEach(() => {
  holder.snap = fixtureSnapshot();
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'admin@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_LOCAL_DEMO', '');
});
afterEach(() => vi.unstubAllEnvs());

describe('partner-studio route', () => {
  it('is a 404 when the feature flag is off, even for an admin', async () => {
    vi.stubEnv('PARTNER_STUDIO_ENABLED', '');
    expect((await call()).statusCode).toBe(404);
  });

  it('rejects logged-out, forged and guest sessions with 401', async () => {
    expect((await call({}, null)).statusCode).toBe(401);
    expect((await call({}, 'tok-forged')).statusCode).toBe(401);
    expect((await call({}, 'tok-guest')).statusCode).toBe(401);
  });

  it('rejects a normal user and an unconfirmed admin address with 403', async () => {
    expect((await call({}, 'tok-member')).statusCode).toBe(403);
    expect((await call({}, 'tok-unconfirmed')).statusCode).toBe(403);
  });

  it('fails closed when ADMIN_EMAILS is empty', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    expect((await call()).statusCode).toBe(403);
  });

  it('tells the signed-in person why they were refused, without revealing the allowlist', async () => {
    const reasonOf = async (tok) => { const r = await call({}, tok); return [r.statusCode, r.body?.reason]; };
    expect(await reasonOf('tok-member')).toEqual([403, 'not_team_domain']);
    expect(await reasonOf('tok-unconfirmed')).toEqual([403, 'unconfirmed']);
    vi.stubEnv('ADMIN_EMAILS', '');
    expect(await reasonOf('tok-admin')).toEqual([403, 'not_listed']);
    const r = await call({}, 'tok-member');
    expect(JSON.stringify(r.body)).not.toMatch(/admin@aynahealth\.co/);
  });

  it('returns a brand rollup with run metadata to an admin', async () => {
    const res = await call({ brand: 'Demo Brand' });
    expect(res.statusCode).toBe(200);
    expect(res.body.brand.name).toBe('Demo Brand');
    expect(res.body.run.runId).toBe('run-fixture');
    expect(res.body.brand.categories[0].slotShare).not.toBeUndefined();
    expect(res.headers['cache-control']).toMatch(/no-store/);
    expect(res.body.traffic.people).toBeGreaterThan(0);
    expect(Object.keys(res.body.traffic)).not.toContain('brands');
  });

  it('rejects a brand that is not a tenant, including prototype keys', async () => {
    expect((await call({ brand: 'constructor' })).statusCode).toBe(404);
    expect((await call({ brand: 'Not A Brand' })).statusCode).toBe(404);
  });

  it('answers 503 when no benchmark was built', async () => {
    holder.snap = { run: null, categories: [], brands: {}, outOfScope: '' };
    expect((await call()).statusCode).toBe(503);
  });

  it('the local demo bypass never works on Vercel', async () => {
    vi.stubEnv('PARTNER_STUDIO_LOCAL_DEMO', '1');
    vi.stubEnv('VERCEL_ENV', 'preview');
    expect((await call({}, null)).statusCode).toBe(401);
  });

  it('carries no consumer, user or event fields', async () => {
    const text = JSON.stringify((await call({ brand: 'Demo Brand' })).body);
    expect(text).not.toMatch(/"(user_?id|email|distinct_id|session_?id|analytics_id)"\s*:/i);
  });

  it('only allows GET and POST', async () => {
    const { default: handler } = await import('./partner-studio.js');
    const res = mockRes();
    await handler({ method: 'PUT', query: {}, headers: {} }, res);
    expect(res.statusCode).toBe(405);
  });
  it('Ask ayna (POST) needs the same sign-in and says when AI isn\u2019t configured', async () => {
    const { default: handler } = await import('./partner-studio.js');
    const post = async (body, token) => { const res = mockRes(); await handler({ method: 'POST', query: {}, body, headers: token ? { authorization: `Bearer ${token}` } : {} }, res); return res; };
    expect((await post({ brand: 'Demo Brand', question: 'How am I doing?' })).statusCode).toBe(401);
    expect((await post({ brand: 'Demo Brand', question: 'How am I doing?' }, 'tok-member')).statusCode).toBe(403);
    expect((await post({ brand: 'Demo Brand', question: '' }, 'tok-admin')).statusCode).toBe(400);
    vi.stubEnv('ANTHROPIC_API_KEY', '');
    vi.stubEnv('OPENAI_API_KEY', '');
    expect((await post({ brand: 'Demo Brand', question: 'How am I doing?' }, 'tok-admin')).statusCode).toBe(503);
  });
  it('brand preview shows own activity and every competitor product by name (Nov 29: no combined rows)', async () => {
    holder.snap = { ...fixtureSnapshot(), catalog: [
      { id: 'x1', name: 'Demo Pad', brand: 'Demo Brand', category: 'pad', eng: { seen: 5, opened: 9, detail: 1, buy: 2 } },
      { id: 'x2', name: 'Other Pad', brand: 'Other Labs', category: 'pad', eng: { seen: 3, opened: 4, detail: 0, buy: 1 } },
    ] };
    const team = await call({ brand: 'Demo Brand' });
    expect(team.statusCode).toBe(200);
    expect(team.body.catalog.find((p) => p.id === 'x2').eng.opened).toBe(4);
    expect(team.body.privacy).toMatchObject({ view: 'team', min: 0, activityHidden: false });
    const preview = await call({ brand: 'Demo Brand', as: 'brand' });
    expect(preview.body.privacy.view).toBe('brand');
    expect(preview.body.catalog.find((p) => p.id === 'x1').eng.opened).toBe(9);
    expect(preview.body.catalog.find((p) => p.id === 'x2').eng.opened).toBe(4);
    expect(preview.body.catalog.some((p) => p.aggregate)).toBe(false);
  });
  it('recall check keeps failed lookups distinct from no recalls', async () => {
    holder.snap = { ...fixtureSnapshot(), catalog: [
      { id: 'x1', name: 'Demo Pad', brand: 'Demo Brand', category: 'pad' },
      { id: 'x2', name: 'Demo Cup', brand: 'Demo Brand', category: 'cup' },
      { id: 'x3', name: 'Other Pad', brand: 'Other Labs', category: 'pad' },
    ] };
    const { recallsFor } = await import('./partner-studio.js');
    const body = await recallsFor('Demo Brand', { check: async ({ name }) => (name === 'Demo Pad'
      ? { status: 'ok', recalls: [{ date: '2026-01-02', reason: 'Mislabeled', classification: 'Class II', recallNumber: 'Z-1', status: 'Ongoing', description: 'Demo Pad' }], historicalRecalls: [] }
      : { status: 'failed', recalls: [], historicalRecalls: [], failedDatasets: [{ dataset: 'deviceRecall' }] }) });
    expect(body.products.map((p) => p.id)).toEqual(['x1', 'x2']);
    expect(body.products[0].active[0].recallNumber).toBe('Z-1');
    expect(body.products[1].status).toBe('failed');
  });
  it('a brand account sees only its own brand, always in the brand view, with listing text only for its own products', async () => {
    vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
    holder.snap = { ...fixtureSnapshot(), catalog: [
      { id: 'x1', name: 'Demo Pad', brand: 'Demo Brand', category: 'pad', facts: {}, listing: { summary: 'Ours.' }, eng: { seen: 5, opened: 9, detail: 1, buy: 2 } },
      { id: 'x2', name: 'Other Pad', brand: 'Other Labs', category: 'pad', facts: {}, listing: { summary: 'Theirs.' }, eng: { seen: 3, opened: 4, detail: 0, buy: 1 } },
    ] };
    const res = await call({}, 'tok-member');
    expect(res.statusCode).toBe(200);
    expect(res.body.access).toBe('brand');
    expect(res.body.privacy.view).toBe('brand');
    expect(res.body.brands.map((b) => b.name)).toEqual(['Demo Brand']);
    expect(res.body.brand.name).toBe('Demo Brand');
    expect(res.body.catalog.find((p) => p.id === 'x1').listing).toEqual({ summary: 'Ours.' });
    expect(res.body.catalog.find((p) => p.id === 'x2').listing).toBeUndefined();
    // A revoked brand and any other brand stay closed, and asking for the team view changes nothing.
    expect((await call({ brand: 'Out Of Scope Co' }, 'tok-member')).statusCode).toBe(404);
    expect((await call({ brand: 'Other Labs' }, 'tok-member')).statusCode).toBe(404);
    expect((await call({ brand: 'Demo Brand', as: 'team' }, 'tok-member')).body.privacy.view).toBe('brand');
  });
  it('a brand account with no brand gets a reason it can act on, and nothing else', async () => {
    vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
    USERS['tok-stranger'] = { id: 's1', email: 'stranger@example.com', email_confirmed_at: CONFIRMED };
    const res = await call({}, 'tok-stranger');
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ error: 'forbidden', reason: 'no_brand_access', email: 'stranger@example.com' });
  });
});

describe('Ask ayna plan limit', () => {
  it('a brand gets 50 questions a month, shared; the ayna team is not limited', async () => {
    rl.counts = {};
    vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
    vi.stubEnv('ANTHROPIC_API_KEY', '');
    vi.stubEnv('OPENAI_API_KEY', '');
    const { default: handler } = await import('./partner-studio.js');
    const post = async (token) => { const res = mockRes(); await handler({ method: 'POST', query: {}, body: { brand: 'Demo Brand', question: 'How am I doing?' }, headers: { authorization: `Bearer ${token}` } }, res); return res; };
    for (let i = 0; i < 50; i += 1) {
      // Reset only the hourly per-person bucket, so this reaches the monthly brand limit.
      rl.counts = Object.fromEntries(Object.entries(rl.counts).filter(([k]) => k.includes('-month:')));
      expect((await post('tok-member')).statusCode).toBe(503);
    }
    const over = await post('tok-member');
    expect(over.statusCode).toBe(429);
    expect(over.body).toEqual({ error: 'monthly_limit', limit: 50 });
    for (let i = 0; i < 3; i += 1) expect((await post('tok-admin')).statusCode).toBe(503);
  });
});
