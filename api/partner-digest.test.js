/**
 * /api/partner-digest: the ayna team previews the weekly email; sending stays off unless switched on.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { digestEmail } from './_partnerStudio/digestEmail.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'puloma@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED },
};
const NOTICES = [{ brand: 'Demo Brand', key: 'views-10' }];
const MEMBERS = [{ email: 'founder@demo.com', brand: 'Demo Brand', revoked_at: null }, { email: 'ops@demo.com', brand: 'Demo Brand', revoked_at: null }];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: (table) => {
      const f = {};
      const rows = table === 'brand_studio_notices' ? NOTICES : MEMBERS;
      const chain = {
        select: () => chain, is: () => chain,
        eq: (k, v) => { f[k] = v; return chain; },
        upsert: async (list) => { NOTICES.push(...list); return { error: null }; },
        then: (resolve) => resolve({ data: rows.filter((m) => (!f.email || m.email === f.email) && (!f.brand || m.brand === f.brand)), error: null }),
      };
      return chain;
    },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '127.0.0.1' }));

const digest = { subject: 'Brand Studio: two products are hidden', weekOf: '2026-11-30', sections: [{ title: 'Top fixes', lines: ['Fix first: confirm fragrance <b>'] }] };
const call = async (body, token = 'tok-admin') => {
  const { default: handler } = await import('./partner-digest.js');
  const res = mockRes();
  await handler({ method: 'POST', body, query: {}, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

describe('weekly digest email', () => {
  beforeEach(() => {
    vi.stubEnv('PARTNER_STUDIO_ENABLED', '1'); vi.stubEnv('SUPABASE_URL', 'https://x.supabase.co'); vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'k');
    vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co'); vi.stubEnv('BRAND_STUDIO_DIGEST_SEND', ''); vi.stubEnv('RESEND_API_KEY', '');
  });
  afterEach(() => { vi.unstubAllEnvs(); });

  it('builds escaped html and plain text with the address and a way to stop', () => {
    const e = digestEmail({ ...digest, brand: 'Demo Brand' });
    expect(e.html).toContain('&lt;b&gt;');
    expect(e.text).toContain('Top fixes');
    expect(e.text).toMatch(/Turn off the weekly email/);
    expect(e.text).toContain('312 West 119th St');
  });
  it('previews for the ayna team only and never sends while switched off', async () => {
    expect((await call({ brand: 'Demo Brand', digest }, 'tok-member')).statusCode).toBe(403);
    const prev = await call({ brand: 'Demo Brand', digest });
    expect(prev.statusCode).toBe(200);
    expect(prev.body.to).toEqual(['founder@demo.com', 'ops@demo.com']);
    expect(prev.body.sendEnabled).toBe(false);
    expect((await call({ brand: 'Demo Brand', digest, send: true })).statusCode).toBe(409);
  });
  it('adds only milestones not emailed before', async () => {
    const milestones = [{ key: 'views-10', title: '10 product views' }, { key: 'store-1', title: 'Your first click to your store', detail: 'It is not a sale.' }];
    const prev = await call({ brand: 'Demo Brand', digest, milestones });
    expect(prev.body.milestones).toEqual(['store-1']);
    expect(prev.body.text).toContain('New milestones');
    expect(prev.body.text).toContain('Your first click to your store');
    expect(prev.body.text).not.toContain('10 product views');
  });
});
