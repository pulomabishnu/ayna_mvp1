import { describe, it, expect, vi, beforeEach } from 'vitest';

const NOW = Date.now();
const iso = (ms) => new Date(NOW - ms).toISOString();
const state = { user: null, rows: {} };
const deleteUser = vi.fn(async () => ({ error: null }));
const admin = {
  auth: { admin: { getUserById: async () => ({ data: { user: state.user }, error: null }), deleteUser } },
  from: (t) => { const q = { select: () => q, eq: () => q, limit: async () => ({ data: state.rows[t] || [], error: null }) }; return q; },
};
vi.mock('./_usageLimit.js', () => ({ verifyUser: async () => ({ user: state.user, error: null, admin }) }));
const { default: handler, isUnusedOAuthAccount } = await import('./auth-unknown-account.js');
const res = () => ({ statusCode: 200, body: null, setHeader() {}, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });
const post = async () => { const r = res(); await handler({ method: 'POST', headers: { authorization: 'Bearer t' }, body: {} }, r); return r; };
const google = { identities: [{ provider: 'google' }], app_metadata: { providers: ['google'] } };

describe('auth-unknown-account removes only a brand-new, empty Google/Apple account', () => {
  beforeEach(() => { deleteUser.mockClear(); state.rows = {}; });
  it('deletes the account a Sign in just created', async () => {
    state.user = { id: 'u1', created_at: iso(5000), last_sign_in_at: iso(4000), ...google };
    expect((await post()).body).toEqual({ deleted: true });
    expect(deleteUser).toHaveBeenCalledWith('u1', false);
  });
  it('never an older account', async () => {
    state.user = { id: 'u1', created_at: iso(3 * 864e5), last_sign_in_at: iso(1000), ...google };
    expect((await post()).body.deleted).toBe(false);
    expect(deleteUser).not.toHaveBeenCalled();
  });
  it('never one with an email or phone login', () => {
    expect(isUnusedOAuthAccount({ id: 'u', created_at: iso(5000), identities: [{ provider: 'google' }, { provider: 'email' }] }).ok).toBe(false);
    expect(isUnusedOAuthAccount({ id: 'u', created_at: iso(5000), identities: [{ provider: 'google' }], app_metadata: { providers: ['email', 'google'] } }).ok).toBe(false);
  });
  it('never one with anything saved', async () => {
    state.user = { id: 'u1', created_at: iso(5000), last_sign_in_at: iso(4000), ...google };
    state.rows = { user_ecosystems: [{ user_id: 'u1' }] };
    expect((await post()).body).toEqual({ deleted: false, reason: 'has_data' });
    expect(deleteUser).not.toHaveBeenCalled();
  });
});
