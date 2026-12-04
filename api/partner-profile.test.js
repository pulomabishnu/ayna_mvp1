/**
 * /api/partner-profile: every Brand Studio user saves a name once, so messages show who wrote them.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { cleanName } from './partner-profile.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'puloma@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED },
  'tok-stranger': { id: 's1', email: 'nobody@else.com', email_confirmed_at: CONFIRMED },
};
const MEMBERS = { 'founder@demo.com': [{ brand: 'Demo Brand', revoked_at: null }] };
const PROFILES = {};
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: (table) => {
      const f = {};
      const chain = {
        select: () => chain, limit: () => chain,
        eq: (k, v) => { f[k] = v; return table === 'partner_brand_members' ? Promise.resolve({ data: MEMBERS[v] || [], error: null }) : chain; },
        upsert: async (row) => { PROFILES[row.email] = row.full_name; return { error: null }; },
        then: (resolve) => resolve({ data: PROFILES[f.email] ? [{ full_name: PROFILES[f.email] }] : [], error: null }),
      };
      return chain;
    },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '127.0.0.1' }));

const call = async (method, body, token) => {
  const { default: handler } = await import('./partner-profile.js');
  const res = mockRes();
  await handler({ method, body, query: {}, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

describe('partner profile names', () => {
  beforeEach(() => {
    vi.stubEnv('PARTNER_STUDIO_ENABLED', '1'); vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
    vi.stubEnv('SUPABASE_URL', 'https://x.supabase.co'); vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'k'); vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co');
  });
  afterEach(() => { vi.unstubAllEnvs(); });

  it('cleans names and refuses emails, links and blanks', () => {
    expect(cleanName('  Dana   Founder ')).toBe('Dana Founder');
    expect(cleanName('María José Núñez')).toBe('María José Núñez');
    expect(cleanName('dana@demo.com')).toBeNull();
    expect(cleanName('www.spam.com')).toBeNull();
    expect(cleanName('1')).toBeNull();
    expect(cleanName('12345')).toBeNull();
  });
  it('lets brand members and the team save a name; nobody else', async () => {
    expect((await call('GET', null, 'tok-stranger')).statusCode).toBe(403);
    expect((await call('GET', null, 'tok-member')).body).toMatchObject({ name: '', emails: { messages: true, weekly: true } });
    expect((await call('POST', { name: 'x@y.com' }, 'tok-member')).statusCode).toBe(400);
    expect((await call('POST', { name: 'Dana Founder' }, 'tok-member')).body).toEqual({ name: 'Dana Founder' });
    expect((await call('GET', null, 'tok-member')).body).toMatchObject({ name: 'Dana Founder' });
    expect((await call('POST', { name: 'Puloma Bishnu' }, 'tok-admin')).statusCode).toBe(200);
  });
});

describe('email choices', () => {
  it('keeps everyone unless they turned an email off, and keeps everyone if choices cannot be read', async () => {
    const { wantsEmail } = await import('./partner-profile.js');
    const admin = { from: () => ({ select: () => ({ in: async () => ({ data: [{ email: 'b@x.co', messages: false }], error: null }) }) }) };
    expect(await wantsEmail(admin, ['A@x.co', 'b@x.co', 'a@x.co'], 'messages')).toEqual(['a@x.co']);
    const broken = { from: () => ({ select: () => ({ in: async () => ({ data: null, error: { message: 'no table' } }) }) }) };
    expect(await wantsEmail(broken, ['a@x.co', 'b@x.co'], 'weekly')).toEqual(['a@x.co', 'b@x.co']);
  });
});
