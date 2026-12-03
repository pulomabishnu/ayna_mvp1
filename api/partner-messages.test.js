/**
 * /api/partner-messages: one thread per brand. The ayna team and that brand's people can read
 * and post; nobody else can, and no other brand's thread ever leaks.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockRes } from './_test-helpers.js';
import { cleanBody, publicMessage } from './partner-messages.js';

const CONFIRMED = '2026-10-01T00:00:00Z';
const USERS = {
  'tok-admin': { id: 'a1', email: 'puloma@aynahealth.co', email_confirmed_at: CONFIRMED },
  'tok-member': { id: 'm1', email: 'founder@demo.com', email_confirmed_at: CONFIRMED },
  'tok-other': { id: 'o1', email: 'someone@lava.com', email_confirmed_at: CONFIRMED },
};
const MEMBERS = { 'founder@demo.com': [{ brand: 'Demo Brand', revoked_at: null }], 'someone@lava.com': [{ brand: 'Lava', revoked_at: null }] };
const MSGS = [];
const PROFILES = [{ email: 'puloma@aynahealth.co', full_name: 'Puloma Bishnu' }, { email: 'founder@demo.com', full_name: 'Dana Founder' }];
vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: vi.fn(async (t) => (USERS[t] ? { data: { user: USERS[t] }, error: null } : { data: null, error: { message: 'bad' } })) },
    from: (table) => {
      const f = {};
      const chain = {
        select: () => chain, order: () => chain, limit: () => chain, is: () => chain,
        eq: (k, v) => { f[k] = v; return table === 'partner_brand_members' ? Promise.resolve({ data: MEMBERS[v] || [], error: null }) : chain; },
        insert: (row) => { const r = { id: `m${MSGS.length + 1}`, created_at: '2026-12-03T12:00:00Z', ...row }; MSGS.push(r); return { select: async () => ({ data: [r], error: null }) }; },
        update: (patch) => { const w = {}; const u = { eq: (k, v) => { w[k] = v; return u; }, then: (resolve) => { MSGS.filter((m) => m.id === w.id && m.brand === w.brand).forEach((m) => Object.assign(m, patch)); resolve({ error: null }); } }; return u; },
        then: (resolve) => (table === 'brand_studio_profiles' ? resolve({ data: PROFILES.filter((p) => p.email === f.email), error: null }) : resolve({ data: MSGS.filter((m) => m.brand === f.brand && (!f.id || m.id === f.id) && !m.deleted_at).slice().reverse(), error: null })),
      };
      return chain;
    },
  }),
}));
vi.mock('./_rateLimit.js', () => ({ rateLimit: async () => ({ ok: true }), getClientIp: () => '127.0.0.1' }));

const call = async (method, { body, query = {}, token = 'tok-admin' } = {}) => {
  const { default: handler } = await import('./partner-messages.js');
  const res = mockRes();
  await handler({ method, body, query, headers: token ? { authorization: `Bearer ${token}` } : {} }, res);
  return res;
};

beforeEach(() => {
  MSGS.length = 0;
  vi.stubEnv('SUPABASE_URL', 'https://example.supabase.co');
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only-not-a-key');
  vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co');
  vi.stubEnv('PARTNER_STUDIO_ENABLED', '1');
  vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
  vi.stubEnv('PARTNER_STUDIO_MESSAGES', '1');
});
afterEach(() => vi.unstubAllEnvs());

describe('brand messages', () => {
  it('is off unless switched on', async () => {
    vi.stubEnv('PARTNER_STUDIO_MESSAGES', '');
    expect((await call('GET', { query: { brand: 'Demo Brand' } })).statusCode).toBe(404);
  });
  it('the ayna team and the brand both post to one thread, each side labeled', async () => {
    expect((await call('POST', { body: { brand: 'Demo Brand', body: 'Hi, we confirmed the fragrance fix.' } })).statusCode).toBe(201);
    expect((await call('POST', { body: { brand: 'Demo Brand', body: 'Thank you!', topic: 'feedback' }, token: 'tok-member' })).statusCode).toBe(201);
    const brandView = await call('GET', { query: { brand: 'Demo Brand' }, token: 'tok-member' });
    expect(brandView.body.messages.map((m) => [m.side, m.author, m.body])).toEqual([['ayna', 'Puloma Bishnu', 'Hi, we confirmed the fragrance fix.'], ['brand', 'Dana Founder', 'Thank you!']]);
    expect(brandView.body.messages.map((m) => m.topic)).toEqual(['question', 'feedback']);
    expect(brandView.body.messages[0].email).toBeUndefined();
    const teamView = await call('GET', { query: { brand: 'Demo Brand' } });
    expect(teamView.body.messages[1].email).toBe('founder@demo.com');
  });
  it('another brand can neither read nor post here', async () => {
    await call('POST', { body: { brand: 'Demo Brand', body: 'private' } });
    expect((await call('GET', { query: { brand: 'Demo Brand' }, token: 'tok-other' })).statusCode).toBe(403);
    expect((await call('POST', { body: { brand: 'Demo Brand', body: 'hi' }, token: 'tok-other' })).statusCode).toBe(403);
    expect((await call('GET', { query: { brand: 'Demo Brand' }, token: null })).statusCode).toBe(401);
  });
  it('rejects empty or overlong messages', async () => {
    expect((await call('POST', { body: { brand: 'Demo Brand', body: '   ' } })).statusCode).toBe(400);
    expect((await call('POST', { body: { brand: 'Demo Brand', body: 'x'.repeat(2001) } })).statusCode).toBe(400);
    const odd = await call('POST', { body: { brand: 'Demo Brand', body: 'hello', topic: 'DROP TABLE' } });
    expect(odd.body.message.topic).toBe('question');
    expect(cleanBody(' line one\r\nline two ')).toBe('line one\nline two');
    expect(publicMessage({ id: '1', author_email: 'a@b.co', author_side: 'ayna', body: 'x', created_at: 't' }, { team: false }).email).toBeUndefined();
  });

  it('lets the author edit and delete, the ayna team delete, and nobody else', async () => {
    const posted = await call('POST', { body: { brand: 'Demo Brand', body: 'first draft', topic: 'other' }, token: 'tok-member' });
    expect(posted.body.message).toMatchObject({ topic: 'other', mine: true });
    const id = posted.body.message.id;
    expect((await call('PATCH', { body: { brand: 'Demo Brand', id, body: 'changed' }, token: 'tok-admin' })).statusCode).toBe(403);
    expect((await call('PATCH', { body: { brand: 'Demo Brand', id, body: 'x' }, token: 'tok-other' })).statusCode).toBe(403);
    const edited = await call('PATCH', { body: { brand: 'Demo Brand', id, body: 'final words', topic: 'feedback' }, token: 'tok-member' });
    expect(edited.statusCode).toBe(200);
    expect(edited.body.message).toMatchObject({ body: 'final words', topic: 'feedback', mine: true });
    expect(edited.body.message.edited).toBeTruthy();
    const second = (await call('POST', { body: { brand: 'Demo Brand', body: 'remove me' }, token: 'tok-member' })).body.message.id;
    expect((await call('DELETE', { body: { brand: 'Demo Brand', id: second }, token: 'tok-other' })).statusCode).toBe(403);
    expect((await call('DELETE', { body: { brand: 'Demo Brand', id: second }, token: 'tok-admin' })).statusCode).toBe(200);
    expect((await call('DELETE', { body: { brand: 'Demo Brand', id }, token: 'tok-member' })).statusCode).toBe(200);
    const list = (await call('GET', { query: { brand: 'Demo Brand' }, token: 'tok-member' })).body.messages.map((m) => m.id);
    expect(list).not.toContain(id);
    expect(list).not.toContain(second);
    expect((await call('DELETE', { body: { brand: 'Demo Brand', id }, token: 'tok-member' })).statusCode).toBe(404);
  });
});

describe('names on messages', () => {
  beforeEach(() => {
    vi.stubEnv('PARTNER_STUDIO_ENABLED', '1'); vi.stubEnv('PARTNER_STUDIO_MESSAGES', '1'); vi.stubEnv('PARTNER_STUDIO_BRAND_ACCESS', '1');
    vi.stubEnv('SUPABASE_URL', 'https://x.supabase.co'); vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'k'); vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co');
  });
  afterEach(() => { vi.unstubAllEnvs(); });
  it('shows the writer name and refuses a message until a name is saved', async () => {
    const ok = await call('POST', { body: { brand: 'Demo Brand', body: 'Hello from Dana', topic: 'question' }, token: 'tok-member' });
    expect(ok.statusCode).toBe(201);
    expect(ok.body.message.author).toBe('Dana Founder');
    PROFILES.splice(1, 1);
    const no = await call('POST', { body: { brand: 'Demo Brand', body: 'No name yet' }, token: 'tok-member' });
    expect(no.statusCode).toBe(409);
    expect(no.body.error).toBe('name_required');
  });
});

describe('message alert emails', () => {
  afterEach(() => { vi.unstubAllEnvs(); });
  it('stay off by default and email the other side when switched on', async () => {
    const { notifyThread } = await import('./partner-messages.js');
    const admin = { from: () => { const c = { select: () => c, eq: () => c, is: () => Promise.resolve({ data: [{ email: 'Founder@demo.com' }], error: null }) }; return c; } };
    const fetchImpl = vi.fn(async () => ({ ok: true }));
    vi.stubEnv('BRAND_STUDIO_ALERTS', ''); vi.stubEnv('RESEND_API_KEY', 'k');
    expect((await notifyThread({ admin, brand: 'Demo Brand', side: 'ayna', author: 'eliz', topic: 'question', body: 'hi', fetchImpl })).reason).toBe('off');
    vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co');
    expect((await notifyThread({ admin, brand: 'Team Only', side: 'brand', author: 'founder', topic: 'feedback', body: 'hi', fetchImpl })).sent).toBe(1); // team hears even with brand alerts off
    fetchImpl.mockClear();
    vi.stubEnv('BRAND_STUDIO_ALERTS', '1'); vi.stubEnv('ADMIN_EMAILS', 'puloma@aynahealth.co, ameera@aynahealth.co');
    const toBrand = await notifyThread({ admin, brand: 'Demo Brand', side: 'ayna', author: 'eliz', topic: 'question', body: 'Can you confirm?', fetchImpl });
    expect(toBrand).toEqual({ sent: 1, reason: 'ok' });
    const sentBody = JSON.parse(fetchImpl.mock.calls[0][1].body);
    expect(sentBody.to).toEqual(['founder@demo.com']);
    expect(sentBody.subject).toBe('New question from the ayna team');
    const toTeam = await notifyThread({ admin, brand: 'Demo Brand', side: 'brand', author: 'founder', topic: 'feedback', body: 'Love it', fetchImpl });
    expect(toTeam.sent).toBe(2);
    expect(JSON.parse(fetchImpl.mock.calls[1][1].body).subject).toBe('New feedback from Demo Brand in Brand Studio');
  });
});
