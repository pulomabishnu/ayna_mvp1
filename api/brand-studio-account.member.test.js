/* global process */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const state = { user: null, rows: [] };
vi.mock('./_usageLimit.js', () => ({ verifyUser: vi.fn(async () => ({ user: state.user })) }));
vi.mock('./_rateLimit.js', () => ({ rateLimit: vi.fn(async () => ({ ok: true })), getClientIp: () => '1.1.1.1' }));
vi.mock('./_admin.js', () => ({ isAdminEmail: (e) => e === 'team@aynahealth.co' }));
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ from: () => ({ select: () => ({ eq: () => ({ is: () => ({ limit: async () => ({ data: state.rows, error: null }) }) }) }) }) }),
}));

import handler from './brand-studio-account.js';

const call = async (method) => {
  const res = { code: 0, body: null, headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; }, end() { return this; } };
  await handler({ method, headers: {} }, res);
  return res;
};

describe('GET /api/brand-studio-account (am I a brand member?)', () => {
  beforeEach(() => {
    process.env.PARTNER_STUDIO_ENABLED = '1';
    process.env.SUPABASE_URL = 'https://x.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'k';
  });

  it('needs sign-in', async () => {
    state.user = null;
    expect((await call('GET')).code).toBe(401);
  });

  it('says yes for an invited brand email', async () => {
    state.user = { id: 'u', email: 'Kristen@Brand.com' }; state.rows = [{ brand: 'Lava' }];
    expect((await call('GET')).body).toEqual({ member: true });
  });

  it('says no for a shopper', async () => {
    state.user = { id: 'u', email: 'shopper@x.com' }; state.rows = [];
    expect((await call('GET')).body).toEqual({ member: false });
  });

  it('says no for the ayna team', async () => {
    state.user = { id: 'u', email: 'team@aynahealth.co' }; state.rows = [{ brand: 'Lava' }];
    expect((await call('GET')).body).toEqual({ member: false });
  });

  it('answers the app preflight', async () => {
    const r = await call('OPTIONS');
    expect(r.code).toBe(204);
    expect(r.headers['Access-Control-Allow-Headers']).toContain('Authorization');
  });
});
