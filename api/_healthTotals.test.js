/* global process */
import { readFileSync } from 'node:fs';
import { describe, it, expect, afterEach } from 'vitest';
import { TOTAL_OPTIONS, ageGroup, countsInHealthTotals, healthTotals, readHealthTotals, isHealthTotalsDay } from './_healthTotals.js';
import { healthTotalEvents, runDailyTotals } from './analytics-daily.js';

const yes = { choice: 'granted', at: '2026-12-22T00:00:00Z' };
const user = (i, choice = yes) => ({ id: `u${i}`, email: `person${i}@example.com`, user_metadata: { health_totals_choice: choice } });
const many = (n, p) => Array.from({ length: n }, () => p);
function fakeAdmin(users, profileFor) {
  const asked = [];
  return { asked,
    auth: { admin: { listUsers: async () => ({ data: { users }, error: null }), getUserById: async (id) => ({ data: { user: { id } } }) } },
    from: (table) => {
      if (table === 'health_intakes') return { select: () => ({ in: async (_c, ids) => { asked.push(...ids); return { data: ids.map((id) => ({ profile: profileFor(id) })), error: null }; } }) };
      if (table === 'journey_step_daily') { const q = { select: () => q, gte: () => q, lte: async () => ({ data: [], error: null }) }; return q; }
      return { select: async () => ({ data: [], error: null }) };
    } };
}

describe('weekly quiz totals', () => {
  afterEach(() => { delete process.env.HEALTH_TOTALS_ENABLED; });

  it('leaves out groups under 10 and rounds down to 5', () => {
    expect(healthTotals(many(9, { diagnosisSelections: ['PCOS'] }))).toEqual([]);
    expect(healthTotals(many(10, { diagnosisSelections: ['PCOS'] }))).toEqual([{ question: 'condition', answer: 'PCOS', count: 10 }]);
    expect(healthTotals(many(14, { diagnosisSelections: ['PCOS'] }))[0].count).toBe(10);
  });
  it('counts a person once per option and never counts typed or unlisted answers', () => {
    const p = { age: '29', name: 'Jane', zipcode: '02139', supportSelections: ['Nausea', 'Nausea', 'my secret'], supportOtherText: 'secret', currentMedicationItems: ['Zoloft'], allergyItems: ['Latex'] };
    const out = healthTotals(many(20, p));
    expect(out).toEqual([{ question: 'age_group', answer: '25-34', count: 20 }, { question: 'support_need', answer: 'Nausea', count: 20 }]);
  });
  it('groups ages and ignores missing or under-18 ones', () => {
    expect([18, '24', 25, 44, 54, 55].map(ageGroup)).toEqual(['18-24', '18-24', '25-34', '35-44', '45-54', '55+']);
    expect(['', null, 17, 'x', 400].map(ageGroup)).toEqual([null, null, null, null, null]);
  });
  it('counts a yes or a checked undecided member, never a no or someone who has not been back', () => {
    expect(countsInHealthTotals(user(1))).toBe(true);
    expect(countsInHealthTotals(user(1, { ...yes, choice: 'denied' }))).toBe(false);
    expect(countsInHealthTotals(user(1, { ...yes, choice: 'undecided' }))).toBe(true);
    expect(countsInHealthTotals({ id: 'x', user_metadata: {} })).toBe(false);
    expect(countsInHealthTotals({ id: 'x' })).toBe(false);
    expect(countsInHealthTotals({ ...user(1), is_anonymous: true })).toBe(false);
  });
  it("never reads answers from people who said no, or the team", async () => {
    const users = [...Array.from({ length: 12 }, (_, i) => user(i)), user(50, { ...yes, choice: 'denied' }), { id: 'not-back-yet', user_metadata: {} }, { ...user(60), email: 'team@aynahealth.co' }];
    const admin = fakeAdmin(users, () => ({ diagnosisSelections: ['PMS'] }));
    expect(await readHealthTotals(admin, (e) => e.endsWith('@aynahealth.co'))).toEqual([{ question: 'condition', answer: 'PMS', count: 10 }]);
    expect(admin.asked).toHaveLength(12);
    expect(admin.asked).not.toContain('u50');
    expect(admin.asked).not.toContain('not-back-yet');
  });
  it('reads no answers at all when fewer than 10 people count', async () => {
    const admin = fakeAdmin([user(1)], () => ({}));
    expect(await readHealthTotals(admin)).toEqual([]);
    expect(admin.asked).toEqual([]);
  });
  it('events carry only the question, answer and count', () => {
    const [e] = healthTotalEvents('2026-12-28', [{ question: 'condition', answer: 'PCOS', count: 10 }]);
    expect(e).toMatchObject({ event: 'weekly_health_total', distinct_id: 'ayna_daily_totals', properties: { $process_person_profile: false } });
    expect(Object.keys(e.properties).sort()).toEqual(['$host', '$process_person_profile', 'answer', 'count', 'day', 'question', 'source']);
  });
  it('is off unless enabled, runs Mondays only, and sends no one’s details', async () => {
    process.env.VITE_PUBLIC_POSTHOG_KEY = 'phc_x';
    const monday = new Date('2026-12-28T12:23:00Z');
    expect(isHealthTotalsDay(monday)).toBe(true);
    const admin = fakeAdmin(Array.from({ length: 12 }, (_, i) => user(i)), () => ({ diagnosisSelections: ['PMS'] }));
    const sent = [];
    const fetchImpl = async (_u, o) => { sent.push(o.body); return { ok: true }; };
    expect((await runDailyTotals({ admin, fetchImpl, now: monday })).health).toBe(0);
    expect(admin.asked).toEqual([]);
    process.env.HEALTH_TOTALS_ENABLED = '1';
    expect((await runDailyTotals({ admin, fetchImpl, now: new Date('2026-12-29T12:23:00Z') })).health).toBe(0);
    expect((await runDailyTotals({ admin, fetchImpl, now: monday })).health).toBe(1);
    expect(sent.join()).toContain('weekly_health_total');
    expect(sent.join()).not.toMatch(/person\d|"u\d/);
  });
  it('every counted option is still a real quiz option', () => {
    const quiz = readFileSync(new URL('../src/components/HealthIntakeForm.jsx', import.meta.url), 'utf8');
    for (const { options } of Object.values(TOTAL_OPTIONS)) for (const o of options) expect(quiz).toContain(`'${o}'`);
  });
});
