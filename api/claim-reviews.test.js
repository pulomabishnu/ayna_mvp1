/** /api/claim-reviews: only the ayna team signs off claim research; the sign-off reaches every page. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { applyReview } from './claim-reviews.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = { 'tok-admin': { id: 'a1', email: 'puloma@aynahealth.co', email_confirmed_at: CONFIRMED }, 'tok-member': { id: 'm1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED } };
const saved = vi.hoisted(() => ({ rows: [] }));
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: () => ({
      select: () => ({ eq: async () => ({ data: [{ brand: 'Momotaro Apotheca', revoked_at: null }], error: null }) }),
      upsert: async (row) => { saved.rows.push(row); return { error: null }; },
    }),
  }),
}));

const call = async (body, token) => {
  const { default: handler } = await import('./claim-reviews.js');
  const res = mockRes();
  await handler({ method: 'PATCH', body, query: {}, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

beforeEach(() => {
  saved.rows = [];
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
  vi.stubEnv('PARTNER_STUDIO_CLAIM_REVIEWS', '1');
});
afterEach(() => vi.unstubAllEnvs());

describe('claim research sign-off', () => {
  it('is off unless switched on', async () => {
    vi.stubEnv('PARTNER_STUDIO_CLAIM_REVIEWS', '');
    expect((await call({ brand: 'Momotaro Apotheca', status: 'reviewed' }, 'tok-admin')).statusCode).toBe(404);
  });
  it('only the ayna team can sign off, and only a researched brand', async () => {
    expect((await call({ brand: 'Momotaro Apotheca', status: 'reviewed' }, 'tok-member')).statusCode).toBe(403);
    expect((await call({ brand: 'Nobody Co', status: 'reviewed' }, 'tok-admin')).statusCode).toBe(400);
    const ok = await call({ brand: 'momotaro apotheca', status: 'reviewed', note: ' Checked every claim. ' }, 'tok-admin');
    expect(ok.statusCode).toBe(200);
    expect(saved.rows[0]).toMatchObject({ brand: 'Momotaro Apotheca', status: 'reviewed', note: 'Checked every claim.', reviewed_by: 'puloma@aynahealth.co' });
  });
  it('the sign-off changes only that brand on every page', () => {
    const cat = [{ id: 'a', brand: 'Moon', research: { review: 'draft' } }, { id: 'b', brand: 'Sun', research: { review: 'draft' } }, { id: 'c', brand: 'Moon' }];
    const out = applyReview(cat, 'Moon', { status: 'reviewed' });
    expect(out.map((p) => p.research?.review)).toEqual(['reviewed', 'draft', undefined]);
    expect(applyReview(cat, 'Moon', null)).toBe(cat);
  });
});
