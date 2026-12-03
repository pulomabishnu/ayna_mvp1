/**
 * /api/allergy-terms: counts typed allergy words with no person attached, lets only the ayna
 * team review them, and shows brands only reviewed words typed by 10 or more shoppers.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { summarize } from './allergy-terms.js';
import { brandIntel } from '../src/partnerStudio/engine/intel.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = { 'tok-admin': { id: 'a1', email: 'eliz@aynahealth.co', email_confirmed_at: CONFIRMED }, 'tok-member': { id: 'm1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED } };
const db = vi.hoisted(() => ({ rpc: [], counts: [], reviews: [], upserts: [] }));
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    rpc: async (name, args) => { db.rpc.push([name, args]); return { error: null }; },
    from: (table) => {
      const chain = {
        select: () => chain, limit: () => chain, in: () => chain,
        eq: async () => ({ data: [{ brand: 'Demo Brand', revoked_at: null }], error: null }),
        upsert: async (row) => { db.upserts.push(row); return { error: null }; },
        then: (resolve) => resolve({ data: table === 'allergy_term_counts' ? db.counts : db.reviews, error: null }),
      };
      return chain;
    },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '127.0.0.1' }));

const call = async (method, { body, query = {}, token } = {}) => {
  const { default: handler } = await import('./allergy-terms.js');
  const res = mockRes();
  if (!res.end) res.end = function end() { this.ended = true; return this; };
  await handler({ method, body, query, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

beforeEach(() => {
  db.rpc = []; db.upserts = []; db.counts = []; db.reviews = [];
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'eliz@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
  vi.stubEnv('ALLERGY_TERMS_COLLECT', '1');
});
afterEach(() => vi.unstubAllEnvs());

describe('collecting typed allergy words', () => {
  it('is off unless switched on', async () => {
    vi.stubEnv('ALLERGY_TERMS_COLLECT', '');
    expect((await call('POST', { body: { terms: ['chamomile'] } })).statusCode).toBe(404);
    expect(db.rpc).toEqual([]);
  });
  it('counts clean words only, with nothing about the person', async () => {
    const res = await call('POST', { body: { terms: ['Chamomile', 'jane@x.com', 'chamomile', '555 1234'], email: 'jane@x.com', userId: 'u1' } });
    expect(res.statusCode).toBe(204);
    expect(db.rpc).toHaveLength(1);
    expect(db.rpc[0][0]).toBe('bump_allergy_term');
    expect(Object.keys(db.rpc[0][1]).sort()).toEqual(['k', 'm', 't']);
    expect(db.rpc[0][1]).toMatchObject({ k: 'allergy', t: 'chamomile' });
    await call('POST', { body: { medications: ['Zepbound'] } });
    expect(db.rpc[1][1]).toMatchObject({ k: 'medication', t: 'zepbound' });
  });
});

describe('team review', () => {
  it('only the ayna team can list or decide', async () => {
    expect((await call('GET', { query: { review: '1' } })).statusCode).toBe(401);
    expect((await call('GET', { query: { review: '1' }, token: 'tok-member' })).statusCode).toBe(403);
    db.counts = [{ term: 'chamomile', month: '2026-11-01', count: 12 }];
    const ok = await call('GET', { query: { review: '1' }, token: 'tok-admin' });
    expect(ok.body.terms[0]).toMatchObject({ term: 'chamomile', status: 'pending' });
  });
  it('mapping needs a known allergen; decisions are saved with the reviewer', async () => {
    expect((await call('PATCH', { body: { term: 'chamomile', status: 'mapped', mappedTo: 'nope' }, token: 'tok-admin' })).statusCode).toBe(400);
    expect((await call('PATCH', { body: { term: 'chamomile', status: 'mapped', mappedTo: 'topical_ingredients' }, token: 'tok-admin' })).statusCode).toBe(200);
    expect(db.upserts[0]).toMatchObject({ kind: 'allergy', term: 'chamomile', status: 'mapped', mapped_to: 'topical_ingredients', reviewed_by: 'eliz@aynahealth.co' });
    expect((await call('PATCH', { body: { kind: 'medication', term: 'zepbound', status: 'mapped', mappedTo: 'latex' }, token: 'tok-admin' })).statusCode).toBe(400);
    expect((await call('PATCH', { body: { kind: 'medication', term: 'zepbound', status: 'mapped', mappedTo: 'sertraline' }, token: 'tok-admin' })).statusCode).toBe(200);
  });
});

describe('what brands see', () => {
  it('summarize counts the last 90 days separately', () => {
    const s = summarize([{ term: 'beeswax', month: '2026-11-01', count: 6 }, { term: 'beeswax', month: '2026-06-01', count: 9 }], [{ term: 'beeswax', status: 'new' }], { now: new Date('2026-12-03') });
    expect(s[0]).toMatchObject({ term: 'beeswax', total: 15, last90: 6, status: 'new' });
  });
  it('a reviewed word becomes an opportunity only for products that do not confirm it', () => {
    const own = [
      { id: 'a', brand: 'Moon', name: 'Moon Balm', category: 'intimate-care', safety: { latex: 'unknown' }, match: { status: 'eligible', needs: [], sensitivities: [], questions: [], issues: [] } },
      { id: 'b', brand: 'Moon', name: 'Moon Gel', category: 'intimate-care', safety: { latex: 'no' }, match: { status: 'eligible', needs: [], sensitivities: [], questions: [], issues: [] } },
    ];
    const intel = brandIntel({ catalog: own, allergyAsks: [{ term: 'rubber', people: 14, status: 'mapped', mappedTo: 'latex' }] }, 'Moon');
    const o = intel.opportunities.find((x) => x.id === 'shopper_allergy_asks');
    expect(o).toMatchObject({ severity: 'high', products: ['a'] });
    expect(o.found).toMatch(/rubber \(14 shoppers\)/);
    const med = brandIntel({ catalog: [{ ...own[0], match: { ...own[0].match, issues: [{ code: 'interaction_info', severity: 'medium' }] } }], allergyAsks: [{ kind: 'medication', term: 'zepbound', label: 'Zepbound', people: 11, status: 'new' }] }, 'Moon');
    expect(med.opportunities.find((x) => x.id === 'shopper_medication_asks').found).toMatch(/Zepbound \(11 shoppers\)/);
    expect(brandIntel({ catalog: own, allergyAsks: [] }, 'Moon').opportunities.find((x) => x.id === 'shopper_allergy_asks')).toBeUndefined();
  });
});
