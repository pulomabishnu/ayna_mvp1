/**
 * /api/brand-applications: brands apply without signing in; only the ayna team reads or changes applications.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { validateApplication } from './brand-applications.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = { 'tok-admin': { id: 'a1', email: 'puloma@aynahealth.co', email_confirmed_at: CONFIRMED }, 'tok-brand': { id: 'b1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED } };
const SAVED = [];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: () => {
      const chain = {
        select: () => chain, is: () => chain, order: () => chain, limit: () => chain,
        eq: () => Promise.resolve({ data: [], error: null }),
        insert: async (row) => { SAVED.push(row); return { error: null }; },
        update: () => ({ eq: async () => ({ error: null }) }),
        then: (resolve) => resolve({ data: SAVED, error: null }),
      };
      return chain;
    },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '127.0.0.1' }));

const good = { brand: 'Moon Co', website: 'mooncare.com', name: 'Dana Smith', email: 'Dana@MoonCare.com', categories: ['Period care', 'Made up'], productCount: '6 to 20' };
const call = async (method, body, token) => {
  const { default: handler } = await import('./brand-applications.js');
  const res = mockRes();
  await handler({ method, body, query: {}, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

describe('brand applications', () => {
  beforeEach(() => {
    vi.stubEnv('PARTNER_STUDIO_ENABLED', '1'); vi.stubEnv('SUPABASE_URL', 'https://x.supabase.co'); vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'k');
    vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co'); vi.stubEnv('RESEND_API_KEY', '');
  });
  afterEach(() => { vi.unstubAllEnvs(); });

  it('cleans an application and keeps only known product types', () => {
    const v = validateApplication(good);
    expect(v).toMatchObject({ brand: 'Moon Co', website: 'https://mooncare.com', contact_name: 'Dana Smith', email: 'dana@mooncare.com', categories: ['Period care'], product_count: '6 to 20' });
    expect(validateApplication({ ...good, email: 'nope' }).error).toBe('bad_email');
    expect(validateApplication({ ...good, categories: [] }).error).toBe('categories_required');
    expect(validateApplication({ ...good, company: 'bot' }).error).toBe('spam');
  });
  it('anyone can apply; only the ayna team can read', async () => {
    expect((await call('POST', good)).statusCode).toBe(201);
    expect(SAVED).toHaveLength(1);
    expect((await call('GET', null)).statusCode).toBe(401);
    expect((await call('GET', null, 'tok-brand')).statusCode).toBe(403);
    const list = await call('GET', null, 'tok-admin');
    expect(list.statusCode).toBe(200);
    expect(list.body.applications).toHaveLength(1);
    expect((await call('DELETE', { id: 'x' }, 'tok-brand')).statusCode).toBe(403);
    expect((await call('DELETE', { id: 'x' }, 'tok-admin')).statusCode).toBe(200);
  });
});
