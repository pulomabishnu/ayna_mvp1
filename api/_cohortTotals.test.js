import { describe, it, expect } from 'vitest';
import { needsOf, mondayOf, memberJourneys, groupByNeed, cohortEvents, STAGES, MIN_GROUP } from './_cohortTotals.js';

const NOW = Date.parse('2026-12-27T12:00:00Z');
const daysAgo = (n) => new Date(NOW - n * 864e5).toISOString();
const helpers = { base: (day) => ({ timestamp: `${day}T12:00:00Z`, distinct_id: 'ayna_daily_totals' }), common: { source: 'daily_totals' }, uuid: (k) => `u:${k}` };

describe('needsOf', () => {
  it('maps quiz areas to slugs and anything else to other', () => {
    expect(needsOf({ primaryConcerns: ['Sleep and energy', 'Hormonal bloating', 'Something custom', 'Sleep and energy'] })).toEqual(['sleep_energy', 'bloating', 'other']);
    expect(needsOf({})).toEqual([]);
    expect(needsOf(null)).toEqual([]);
  });
});

describe('mondayOf', () => {
  it('returns the Monday of the UTC week', () => {
    expect(mondayOf('2026-12-27T10:00:00Z')).toBe('2026-12-21'); // Sunday
    expect(mondayOf('2026-12-21T00:00:00Z')).toBe('2026-12-21');
  });
});

describe('memberJourneys', () => {
  it('works out each member’s stages and return windows from database activity', () => {
    const users = [
      { id: 'a', created_at: daysAgo(40), email_confirmed_at: daysAgo(40), last_sign_in_at: daysAgo(35) },
      { id: 'b', created_at: daysAgo(3), app_metadata: { provider: 'apple' } },
      { id: 'c', created_at: daysAgo(10) },
    ];
    const rows = {
      intakes: [{ user_id: 'a', profile: { primaryConcerns: ['Sleep and energy'] }, created_at: daysAgo(40), updated_at: daysAgo(5) }],
      ecosystems: [{ user_id: 'a', in_ecosystem: true, created_at: daysAgo(40), updated_at: daysAgo(36) }, { user_id: 'c', in_ecosystem: false, created_at: daysAgo(10) }],
      aiUsage: [{ user_id: 'a', action: 'chat', count: 2, created_at: daysAgo(39), updated_at: daysAgo(39) }, { user_id: 'b', action: 'insights', count: 1, created_at: daysAgo(2) }],
      proIds: new Set(['b']),
    };
    const [a, b, c] = memberJourneys(users, rows, NOW);
    expect([...a.stages].sort()).toEqual(['account', 'asked_ayna', 'back_after_30', 'back_week_1', 'ecosystem_built', 'quiz_done', 'verified'].sort());
    expect([...a.eligible].sort()).toEqual(['back_after_30', 'back_week_1', 'back_week_2', 'back_week_4'].sort());
    expect(a.needs).toEqual(['sleep_energy']);
    expect([...b.stages].sort()).toEqual(['account', 'pro', 'verified'].sort()); // not old enough for any window
    expect(b.eligible.size).toBe(0);
    expect([...c.stages]).toEqual(['account']); // a removed product isn't an ecosystem
    expect([...c.eligible]).toEqual(['back_week_1']);
  });
  it('never keeps ids or activity times on the result', () => {
    const [m] = memberJourneys([{ id: 'x', created_at: daysAgo(1) }], {}, NOW);
    expect(Object.keys(m).sort()).toEqual(['eligible', 'needs', 'signupAt', 'stages']);
  });
});

describe('groupByNeed and cohortEvents', () => {
  const member = (needs, extra = []) => ({ signupAt: Date.parse('2026-12-01T10:00:00Z'), needs, stages: new Set(['account', ...extra]), eligible: new Set(['back_week_1']) });
  it('folds areas with fewer than 5 members into other, and drops other if it is still small', () => {
    const members = [...Array(5)].map(() => member(['sleep_energy'])).concat([member(['bloating']), member(['telehealth'])]);
    const groups = groupByNeed(members);
    expect([...groups.keys()].sort()).toEqual(['all', 'sleep_energy']);
    expect(groups.get('all')).toHaveLength(7);
  });
  it('sends only totals: one row per need and stage, plus signup weeks of 5 or more', () => {
    const members = [...Array(6)].map((_, i) => member(['sleep_energy'], i < 2 ? ['quiz_done', 'back_week_1'] : []));
    const events = cohortEvents('2026-12-27', members, helpers);
    const funnel = events.filter((e) => e.event === 'daily_journey_funnel');
    expect(funnel).toHaveLength(2 * STAGES.length);
    const quiz = funnel.find((e) => e.properties.need === 'sleep_energy' && e.properties.stage === 'quiz_done');
    expect(quiz.properties.count).toBe(2);
    const back = funnel.find((e) => e.properties.need === 'all' && e.properties.stage === 'back_week_1');
    expect(back.properties).toMatchObject({ count: 2, eligible: 6 });
    const weeks = events.filter((e) => e.event === 'daily_signup_cohort');
    expect(new Set(weeks.map((e) => e.properties.signup_week))).toEqual(new Set(['2026-11-30']));
    for (const e of events) expect(Object.keys(e.properties).every((k) => ['source', 'day', 'need', 'signup_week', 'stage', 'count', 'eligible'].includes(k))).toBe(true);
    expect(cohortEvents('2026-12-27', members.slice(0, MIN_GROUP - 1), helpers).filter((e) => e.event === 'daily_signup_cohort')).toHaveLength(0);
  });
});
