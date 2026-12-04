import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';

const MEMBERS = ['founder@moon.co'];
const USERS = [{ email: 'Founder@Moon.co' }, { email: 'someone@gmail.com' }];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { admin: { listUsers: async () => ({ data: { users: USERS }, error: null }) } },
    from: () => { let em = ''; const c = { select: () => c, eq: (_k, v) => { em = v; return c; }, is: () => c, limit: async () => ({ data: MEMBERS.includes(em) ? [{ brand: 'Moon' }] : [], error: null }) }; return c; },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '1.1.1.1' }));

const call = async (email) => { const { default: h } = await import('./brand-studio-account.js'); const res = mockRes(); await h({ method: 'POST', body: { email }, headers: {} }, res); return res; };

describe('brand studio account check', () => {
  beforeEach(() => { vi.stubEnv('PARTNER_STUDIO_ENABLED', '1'); vi.stubEnv('SUPABASE_URL', 'https://x.supabase.co'); vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'k'); });
  afterEach(() => { vi.unstubAllEnvs(); });
  it('answers only for invited emails', async () => {
    expect((await call('founder@moon.co')).body.status).toBe('has_account');
    expect((await call('someone@gmail.com')).body.status).toBe('not_invited'); // has an ayna account, but we never say so
    MEMBERS.push('new@moon.co');
    expect((await call('new@moon.co')).body.status).toBe('no_account');
    expect((await call('nope')).statusCode).toBe(400);
  });
});
