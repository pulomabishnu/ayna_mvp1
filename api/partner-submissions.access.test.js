/**
 * /api/partner-submissions access: a brand account can send and read only its own brand's
 * submissions, and only the ayna team can change a review status.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'admin@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'member@example.com', email_confirmed_at: CONFIRMED },
};
const MEMBERS = { 'member@example.com': [{ brand: 'Demo Brand', revoked_at: null }] };
const inserted = [];
const reads = [];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    storage: { from: () => ({ upload: async () => ({ error: null }), createSignedUrl: async () => ({ data: { signedUrl: 'https://signed' } }) }) },
    from: (table) => {
      if (table === 'partner_brand_members') return { select: () => ({ eq: async (_k, email) => ({ data: MEMBERS[email] || [], error: null }) }) };
      const q = { filters: [] };
      const chain = {
        insert: async (row) => { inserted.push(row); return { error: null }; },
        update: () => ({ eq: async () => ({ error: null }) }),
        select: () => chain, order: () => chain, limit: () => chain, is: () => chain,
        eq: (k, v) => { q.filters.push([k, v]); return chain; },
        in: (k, v) => { q.filters.push([k, v]); return chain; },
        then: (resolve) => { reads.push(q.filters); resolve({ data: [], error: null }); },
      };
      return chain;
    },
  }),
}));

const call = async (method, { body, query = {}, token = 'tok-member' } = {}) => {
  const { default: handler } = await import('./partner-submissions.js');
  const res = mockRes();
  await handler({ method, body, query, headers: { authorization: `Bearer ${token}` } }, res);
  return res;
};

beforeEach(() => {
  inserted.length = 0; reads.length = 0;
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'admin@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_SUBMISSIONS', '1');
  vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
});
afterEach(() => vi.unstubAllEnvs());

describe('partner submissions access', () => {
  it('a brand can send for its own brand only', async () => {
    const ok = await call('POST', { body: { brand: 'Demo Brand', actionId: 'research-x', actionTitle: 'Research summary request: X', body: 'Newer study.' } });
    expect(ok.statusCode).toBe(201);
    expect(inserted[0]).toMatchObject({ brand: 'Demo Brand', action_id: 'research-x', author_email: 'member@example.com' });
    const other = await call('POST', { body: { brand: 'Other Labs', actionId: 'edit-y', body: 'Hi' } });
    expect(other.statusCode).toBe(403);
    expect(inserted).toHaveLength(1);
  });
  it('a brand reads only its own submissions', async () => {
    expect((await call('GET', { query: { brand: 'Other Labs' } })).statusCode).toBe(403);
    const own = await call('GET');
    expect(own.statusCode).toBe(200);
    expect(reads.at(-1)).toEqual([['brand', ['Demo Brand']]]);
  });
  it('only the ayna team can change a review status', async () => {
    expect((await call('PATCH', { body: { id: 'abc', status: 'done' } })).statusCode).toBe(403);
    expect((await call('PATCH', { body: { id: 'abc', status: 'done' }, token: 'tok-admin' })).statusCode).toBe(200);
  });
});
