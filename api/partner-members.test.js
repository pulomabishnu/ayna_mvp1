/**
 * /api/partner-members: only the ayna team can invite brand people or remove access,
 * and an invite must name a real email and a brand ayna knows.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { validateInvite } from './partner-members.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'admin@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'member@example.com', email_confirmed_at: CONFIRMED },
  'tok-owner': { id: 'o1', email: 'owner@lava.com', email_confirmed_at: CONFIRMED },
};
const ROWS = [{ id: 'r1', email: 'member@example.com', brand: 'Demo Brand', role: 'member', revoked_at: null }, { id: 'o1', email: 'owner@lava.com', brand: 'Lava', role: 'owner', revoked_at: null }];
const inserted = [];
const updated = [];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: () => {
      const f = {};
      const chain = {
        select: () => chain, order: () => chain, limit: () => chain,
        eq: (k, v) => { f[k] = v; return chain; },
        is: () => chain,
        insert: (row) => { inserted.push(row); return { select: async () => ({ data: [{ id: 'new', ...row }], error: null }) }; },
        update: (row) => { updated.push(row); return { eq: () => ({ is: async () => ({ error: null }) }) }; },
        then: (resolve) => { const data = ROWS.filter((r) => (!f.email || r.email === f.email) && (!f.brand || r.brand === f.brand)); return resolve({ data, count: data.length, error: null }); },
      };
      return chain;
    },
  }),
}));
vi.mock('./partner-studio.js', () => ({ brandList: () => [{ name: 'Demo Brand' }, { name: 'Lava' }] }));

const call = async (method, { body, query = {}, token = 'tok-admin' } = {}) => {
  const { default: handler } = await import('./partner-members.js');
  const res = mockRes();
  await handler({ method, body, query, headers: { authorization: `Bearer ${token}` } }, res);
  return res;
};

beforeEach(() => {
  inserted.length = 0; updated.length = 0;
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'admin@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
});
afterEach(() => vi.unstubAllEnvs());

describe('validateInvite', () => {
  const brands = ['Demo Brand', 'Lava'];
  it('lowercases the email and keeps a known brand', () => {
    expect(validateInvite({ email: ' Founder@Lava.com ', brand: 'Lava', role: 'owner' }, brands)).toEqual({ email: 'founder@lava.com', brand: 'Lava', role: 'owner' });
  });
  it('rejects bad emails, team emails and unknown brands', () => {
    expect(validateInvite({ email: 'nope', brand: 'Lava' }, brands).error).toBe('bad_email');
    expect(validateInvite({ email: 'x@aynahealth.co', brand: 'Lava' }, brands).error).toBe('team_email');
    expect(validateInvite({ email: 'a@b.com', brand: 'Made Up' }, brands).error).toBe('unknown_brand');
  });
  it('defaults the role to member', () => {
    expect(validateInvite({ email: 'a@b.com', brand: 'Lava', role: 'admin' }, brands).role).toBe('member');
  });
});

describe('partner members access', () => {
  it('is off unless brand access is switched on', async () => {
    vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '');
    expect((await call('GET')).statusCode).toBe(404);
  });
  it('brand members cannot list, invite or remove', async () => {
    expect((await call('GET', { token: 'tok-member' })).statusCode).toBe(403);
    expect((await call('POST', { token: 'tok-member', body: { email: 'a@b.com', brand: 'Lava' } })).statusCode).toBe(403);
    expect((await call('PATCH', { token: 'tok-member', body: { id: 'r1' } })).statusCode).toBe(403);
    expect(inserted).toHaveLength(0);
    expect(updated).toHaveLength(0);
  });
  it('the team invites, and a duplicate is refused', async () => {
    const ok = await call('POST', { body: { email: 'Founder@Lava.com', brand: 'Lava' } });
    expect(ok.statusCode).toBe(201);
    expect(inserted[0]).toMatchObject({ email: 'founder@lava.com', brand: 'Lava', role: 'member', invited_by: 'admin@aynahealth.co' });
    const dup = await call('POST', { body: { email: 'member@example.com', brand: 'Demo Brand' } });
    expect(dup.statusCode).toBe(409);
    expect(inserted).toHaveLength(1);
  });
  it('the team removes access by setting revoked_at', async () => {
    const res = await call('PATCH', { body: { id: 'r1' } });
    expect(res.statusCode).toBe(200);
    expect(updated[0].revoked_at).toBeTruthy();
  });
});

describe('3-person plan limit', () => {
  it('refuses a fourth person on one brand and saves nothing', async () => {
    ROWS.push({ id: 'r2', email: 'b@example.com', brand: 'Demo Brand', role: 'member', revoked_at: null }, { id: 'r3', email: 'c@example.com', brand: 'Demo Brand', role: 'member', revoked_at: null });
    try {
      const res = await call('POST', { body: { email: 'd@example.com', brand: 'Demo Brand', role: 'member' } });
      expect(res.statusCode).toBe(409);
      expect(res.body).toEqual({ error: 'seat_limit', limit: 3 });
      expect(inserted).toEqual([]);
      const ok = await call('POST', { body: { email: 'd@example.com', brand: 'Lava', role: 'member' } });
      expect(ok.statusCode).toBe(201);
    } finally { ROWS.splice(2); }
  });
});

describe('brand owners manage their own team', () => {
  it('an owner sees their brand, invites a member (never an owner) and cannot touch other brands', async () => {
    const list = await call('GET', { token: 'tok-owner', query: { brand: 'Lava' } });
    expect(list.statusCode).toBe(200);
    expect(list.body.canManage).toBe(true);
    expect(list.body.limit).toBe(3);
    expect((await call('GET', { token: 'tok-owner', query: { brand: 'Demo Brand' } })).statusCode).toBe(403);
    const ok = await call('POST', { token: 'tok-owner', body: { email: 'teammate@lava.com', brand: 'Lava', role: 'owner' } });
    expect(ok.statusCode).toBe(201);
    expect(inserted[0]).toMatchObject({ email: 'teammate@lava.com', brand: 'Lava', role: 'member', invited_by: 'owner@lava.com' });
    expect(ok.body.emailed).toBe(false);
    expect((await call('POST', { token: 'tok-owner', body: { email: 'x@demo.com', brand: 'Demo Brand' } })).statusCode).toBe(403);
  });
  it('an owner cannot remove themselves, and resending waits for invite emails to be switched on', async () => {
    expect((await call('PATCH', { token: 'tok-owner', body: { id: 'o1' } })).body.error).toBe('self');
    expect((await call('PATCH', { token: 'tok-owner', body: { id: 'o1', action: 'resend' } })).body.error).toBe('sending_off');
  });
  it('a member can see the list but not invite', async () => {
    const list = await call('GET', { token: 'tok-member', query: { brand: 'Demo Brand' } });
    expect(list.statusCode).toBe(200);
    expect(list.body.canManage).toBe(false);
  });
});
