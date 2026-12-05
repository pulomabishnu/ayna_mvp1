/* global process */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const state = { rows: [], users: [] };
const admin = {
  from: () => { const q = { select: () => q, gte: () => q, lte: async () => ({ data: state.rows, error: null }) }; return q; },
  auth: { admin: { listUsers: async () => ({ data: { users: state.users }, error: null }) } },
};
vi.mock('./_usageLimit.js', () => ({ getServiceClient: () => admin }));
const { default: handler, dayRange, stepEvents, accountEvents, stableUuid } = await import('./analytics-daily.js');
const res = () => ({ statusCode: 200, body: null, setHeader() {}, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });

describe('daily totals into PostHog', () => {
  beforeEach(() => { process.env.CRON_SECRET = 's'; process.env.VITE_PUBLIC_POSTHOG_KEY = 'phc_x'; state.rows = []; state.users = []; });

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
