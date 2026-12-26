/* global process */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const state = { rows: [], users: [], tables: {}, emails: {} };
const admin = {
  from: (table) => {
    if (table !== 'journey_step_daily') return { select: async () => ({ data: state.tables[table] || [], error: null }) };
    const q = { select: () => q, gte: () => q, lte: async () => ({ data: state.rows, error: null }) }; return q;
  },
  auth: { admin: {
    listUsers: async () => ({ data: { users: state.users }, error: null }),
    getUserById: async (id) => ({ data: { user: { id, email: state.emails[id] || `${id}@example.com` } }, error: null }),
  } },
};
vi.mock('./_usageLimit.js', () => ({ getServiceClient: () => admin }));
const { default: handler, dayRange, stepEvents, accountEvents, stableUuid, proMemberships, proMemberEvents, trialEvents, isTeamEmail, deletionEvents } = await import('./analytics-daily.js');
const res = () => ({ statusCode: 200, body: null, setHeader() {}, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });

describe('daily totals into PostHog', () => {
  beforeEach(() => { process.env.CRON_SECRET = 's'; process.env.VITE_PUBLIC_POSTHOG_KEY = 'phc_x'; state.rows = []; state.users = []; state.tables = {}; state.emails = {}; });

  it('sends finished days only, yesterday by default', () => {
    const now = new Date('2026-12-04T15:00:00Z');
    expect(dayRange(undefined, now)).toEqual({ from: '2026-12-03', to: '2026-12-03' });
    expect(dayRange('30', now)).toEqual({ from: '2026-11-04', to: '2026-12-03' });
  });

  it('one event per step and platform, with a fixed id and no person', () => {
    const [e] = stepEvents([{ day: '2026-12-03', step: 'quiz_started', platform: 'ios_app', count: 3 }, { day: '2026-12-03', step: 'x', platform: 'web', count: 0 }]);
    expect(e).toMatchObject({ event: 'daily_step_total', distinct_id: 'ayna_daily_totals', timestamp: '2026-12-03T12:00:00Z', properties: { step: 'quiz_started', platform: 'ios_app', count: 3, $process_person_profile: false } });
    expect(e.uuid).toBe(stableUuid('step:2026-12-03:quiz_started:ios_app'));
    expect(e.uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(stepEvents([{ day: '2026-12-03', step: 'x', platform: 'web', count: 0 }])).toHaveLength(0);
  });

  it('counts new accounts by method, leaving out the team and guests, and never sends who', () => {
    const ev = accountEvents([
      { created_at: '2026-12-03T10:00:00Z', email: 'a@gmail.com', app_metadata: { provider: 'google' } },
      { created_at: '2026-12-03T11:00:00Z', email: 'b@gmail.com', app_metadata: { provider: 'google' } },
      { created_at: '2026-12-03T12:00:00Z', email: 'c@icloud.com', app_metadata: { provider: 'apple' } },
      { created_at: '2026-12-03T12:00:00Z', email: 'puloma@aynahealth.co', app_metadata: { provider: 'google' } },
      { created_at: '2026-12-03T12:00:00Z', is_anonymous: true, app_metadata: {} },
    ]);
    expect(ev.map((e) => [e.properties.method, e.properties.count])).toEqual([['google', 2], ['apple', 1]]);
    expect(JSON.stringify(ev)).not.toMatch(/@|gmail|icloud/);
  });

  it('leaves out personal test accounts listed in ANALYTICS_TEAM_EMAILS', () => {
    const ev = accountEvents([{ created_at: '2026-12-03T10:00:00Z', email: 'Tester@Gmail.com', app_metadata: { provider: 'google' } }], {});
    expect(ev).toHaveLength(1);
    process.env.ANALYTICS_TEAM_EMAILS = 'x@y.co, tester@gmail.com';
    expect(accountEvents([{ created_at: '2026-12-03T10:00:00Z', email: 'Tester@Gmail.com', app_metadata: { provider: 'google' } }])).toHaveLength(0);
    delete process.env.ANALYTICS_TEAM_EMAILS;
  });

  it('counts deleted accounts by day and sign-in method, leaving out team accounts, with a fixed id', () => {
    const ev = deletionEvents([
      { deleted_at: '2026-12-24T10:00:00Z', auth_provider: 'apple', is_team: false },
      { deleted_at: '2026-12-24T11:00:00Z', auth_provider: 'apple', is_team: false },
      { deleted_at: '2026-12-24T12:00:00Z', auth_provider: 'email', is_team: true },
      { deleted_at: '2026-12-23T00:00:00Z', auth_provider: 'backfill', is_team: false },
      { deleted_at: '2026-12-24T12:00:00Z', auth_provider: 'weird' },
    ]);
    expect(ev.map((e) => [e.properties.day, e.properties.method, e.properties.count])).toEqual([['2026-12-24', 'apple', 2], ['2026-12-23', 'backfill', 1], ['2026-12-24', 'other', 1]]);
    expect(ev[0]).toMatchObject({ event: 'daily_accounts_deleted', distinct_id: 'ayna_daily_totals', properties: { $process_person_profile: false } });
    expect(ev[0].uuid).toBe(stableUuid('deleted:2026-12-24:apple'));
  });

  it('needs the cron secret', async () => {
    const r = res(); await handler({ headers: {}, query: {} }, r);
    expect(r.statusCode).toBe(401);
  });

  it('posts one batch to PostHog', async () => {
    const day = dayRange().from;
    state.rows = [{ day, step: 'landed', platform: 'ios_app', count: 4 }];
    state.users = [{ created_at: `${day}T09:00:00Z`, email: 'z@gmail.com', app_metadata: { provider: 'email' } }];
    const fetchImpl = vi.fn(async () => ({ ok: true }));
    const r = res(); await handler({ headers: { authorization: 'Bearer s' }, query: {} }, r, { fetchImpl });
    expect(r.body).toMatchObject({ ok: true, sent: 2 });
    const body = JSON.parse(fetchImpl.mock.calls[0][1].body);
    expect(fetchImpl.mock.calls[0][0]).toBe('https://us.i.posthog.com/batch/');
    expect(body.api_key).toBe('phc_x');
    expect(body.batch.map((e) => e.event).sort()).toEqual(['daily_accounts_total', 'daily_step_total']);
  });
});

describe('Pro members and trials', () => {
  beforeEach(() => { process.env.CRON_SECRET = 's'; process.env.VITE_PUBLIC_POSTHOG_KEY = 'phc_x'; state.rows = []; state.users = []; state.tables = {}; state.emails = {}; });
  const now = Date.parse('2026-12-05T12:00:00Z');
  const later = '2027-01-01T00:00:00Z', past = '2026-12-01T00:00:00Z';

  it('counts each member once, by where, plan and status', () => {
    const m = proMemberships({
      apple: [
        { user_id: 'a', plan: 'year', expires_at: later, revoked_at: null, auto_renew: true, environment: 'Production' },
        { user_id: 'b', plan: 'month', expires_at: later, revoked_at: null, auto_renew: false, environment: 'Production' },
        { user_id: 'c', plan: 'trial', expires_at: later, revoked_at: null, auto_renew: false, environment: 'Sandbox' },
        { user_id: 'd', plan: 'month', expires_at: past, revoked_at: null, auto_renew: true, environment: 'Production' },
        { user_id: 'e', plan: 'year', expires_at: later, revoked_at: past, auto_renew: true, environment: 'Production' },
        { user_id: 'f', plan: 'trial', expires_at: later, revoked_at: null, auto_renew: false, environment: 'Production' },
      ],
      stripe: [
        { user_id: 'f', plan: 'year', status: 'active', cancel_at_period_end: false },
        { user_id: 'g', plan: 'month', status: 'trialing', cancel_at_period_end: false },
        { user_id: 'h', plan: 'month', status: 'canceled', cancel_at_period_end: false },
      ],
      purchases: [{ user_id: 'i', plan: 'year', payment_intent_id: 'pi_1', term_ends_at: null }, { user_id: 'j', plan: 'month', payment_intent_id: 'pi_2', term_ends_at: null }],
      revocations: [{ payment_intent_id: 'pi_2' }],
      grants: [{ user_id: 'k', expires_at: later }, { user_id: 'l', expires_at: past }],
    }, now);
    expect(Object.fromEntries(m)).toEqual({
      a: { source: 'app_store', plan: 'year', status: 'paying' },
      b: { source: 'app_store', plan: 'month', status: 'canceling' },
      c: { source: 'testflight', plan: 'none', status: 'free_trial' },
      f: { source: 'website', plan: 'year', status: 'paying' }, // paid beats the app trial
      g: { source: 'website', plan: 'month', status: 'free_trial' },
      i: { source: 'website', plan: 'year', status: 'paying' },
      k: { source: 'given_free', plan: 'none', status: 'free_pass' },
    });
  });

  it('free trials count as Pro until they end or she cancels, and never as paying', () => {
    const intro = (user_id, extra = {}) => ({ user_id, plan: 'year', expires_at: '2026-12-15T00:00:00Z', purchased_at: '2026-12-01T00:00:00Z',
      original_transaction_id: `o_${user_id}`, last_transaction_id: `o_${user_id}`, revoked_at: null, auto_renew: true, environment: 'Production', ...extra });
    const m = proMemberships({
      apple: [
        intro('a'), // App Store free-trial offer on the yearly plan
        intro('b', { auto_renew: false }), // canceled during the trial
        intro('c', { last_transaction_id: 't2', purchased_at: '2026-11-15T00:00:00Z', expires_at: '2027-11-15T00:00:00Z' }), // trial turned paid
        intro('d', { expires_at: '2027-12-01T00:00:00Z' }), // first transaction, but a full paid year
      ],
      stripe: [
        { user_id: 'w1', plan: 'month', status: 'trialing', cancel_at_period_end: false },
        { user_id: 'w2', plan: 'year', status: 'trialing', cancel_at_period_end: true }, // canceled during the trial
        { user_id: 'ea', plan: 'year', status: 'trialing', cancel_at_period_end: true }, // Early Access: prepaid, renewal off
      ],
      purchases: [
        { user_id: 'w1', plan: 'month', payment_intent_id: 'invoice_in_1', term_ends_at: later }, // the $0 trial invoice
        { user_id: 'w2', plan: 'year', payment_intent_id: 'invoice_in_2', term_ends_at: later },
        { user_id: 'ea', plan: 'year', payment_intent_id: 'pi_ea', term_ends_at: later },
      ],
    }, now);
    expect(Object.fromEntries(m)).toEqual({
      a: { source: 'app_store', plan: 'year', status: 'free_trial' },
      c: { source: 'app_store', plan: 'year', status: 'paying' },
      d: { source: 'app_store', plan: 'year', status: 'paying' },
      w1: { source: 'website', plan: 'month', status: 'free_trial' },
      ea: { source: 'website', plan: 'year', status: 'paying' },
    });
  });

  it('one event per kind, team left out, no ids sent', () => {
    const m = new Map([['a', { source: 'app_store', plan: 'year', status: 'paying' }], ['b', { source: 'app_store', plan: 'year', status: 'paying' }], ['t', { source: 'app_store', plan: 'year', status: 'paying' }]]);
    const [e, ...rest] = proMemberEvents('2026-12-05', m, new Set(['t']));
    expect(rest).toHaveLength(0);
    expect(e).toMatchObject({ event: 'daily_pro_members', distinct_id: 'ayna_daily_totals', properties: { day: '2026-12-05', source: 'app_store', plan: 'year', status: 'paying', count: 2, $process_person_profile: false } });
    expect(JSON.stringify(e)).not.toMatch(/"a"|"b"|"t"/);
  });

  it('trials started per day, app trials by environment', () => {
    const ev = trialEvents(
      [{ user_id: 'a', started_at: '2026-12-04T10:00:00Z' }, { user_id: 'b', started_at: '2026-12-04T11:00:00Z' }, { user_id: 'c', started_at: '2026-12-04T12:00:00Z' }, { user_id: 't', started_at: '2026-12-04T12:00:00Z' }],
      [{ user_id: 'a', environment: 'Production' }, { user_id: 'b', environment: 'Sandbox' }],
      new Set(['t']),
    );
    expect(ev.map((e) => [e.properties.day, e.properties.source, e.properties.count])).toEqual([['2026-12-04', 'app_store', 1], ['2026-12-04', 'testflight', 1], ['2026-12-04', 'website', 1]]);
  });

  it('the founders personal accounts count as team', () => {
    expect(isTeamEmail('O.Ameera24@gmail.com', {})).toBe(true);
    expect(isTeamEmail('someone@gmail.com', {})).toBe(false);
  });

  it('the daily run sends Pro totals too and leaves out the team', async () => {
    const day = dayRange().from;
    state.tables.pro_apple_subscriptions = [
      { user_id: 'u1', plan: 'year', expires_at: '2099-01-01T00:00:00Z', revoked_at: null, auto_renew: true, environment: 'Production' },
      { user_id: 'u2', plan: 'trial', expires_at: '2099-01-01T00:00:00Z', revoked_at: null, auto_renew: false, environment: 'Production' },
    ];
    state.tables.pro_trials = [{ user_id: 'u2', started_at: `${day}T08:00:00Z` }];
    state.emails.u1 = 'puloma@aynahealth.co';
    const fetchImpl = vi.fn(async () => ({ ok: true }));
    const r = res(); await handler({ headers: { authorization: 'Bearer s' }, query: {} }, r, { fetchImpl });
    expect(r.body).toMatchObject({ ok: true, pro: 2 });
    const body = JSON.parse(fetchImpl.mock.calls[0][1].body);
    const pro = body.batch.filter((e) => e.event === 'daily_pro_members');
    expect(pro.map((e) => [e.properties.source, e.properties.status, e.properties.count])).toEqual([['app_store', 'free_trial', 1]]);
    expect(body.batch.find((e) => e.event === 'daily_trials_started').properties).toMatchObject({ day, source: 'app_store', count: 1 });
  });

  it('a Pro table error never stops the other totals', async () => {
    const orig = admin.from;
    admin.from = (t) => (t === 'pro_trials' ? { select: async () => ({ data: null, error: { message: 'boom' } }) } : orig(t));
    state.rows = [{ day: dayRange().from, step: 'landed', platform: 'web', count: 1 }];
    const fetchImpl = vi.fn(async () => ({ ok: true }));
    const r = res(); await handler({ headers: { authorization: 'Bearer s' }, query: {} }, r, { fetchImpl });
    admin.from = orig;
    expect(r.body).toMatchObject({ ok: true, sent: 1, pro: 0 });
    expect(r.body.proError).toContain('pro_trials');
  });
});
