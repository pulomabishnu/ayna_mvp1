import { describe, expect, it } from 'vitest';
import { buildRundown, sleepChange, cyclePosition, matchTitle, RUNDOWN_RULES } from './buildRundown.js';
import { buildWeeklyRecap } from './weeklyRecap.js';
import { buildTodayState } from '../../health/todayState.js';
import { decide } from '../../health/decisionEngine.js';
import { makeTodayFixture } from '../../health/todayDevFixture.js';
import { addDays } from '../../health/dailyLog.js';

const TODAY = '2026-10-24';
const fromFixture = (scenario = 'today', extra = {}) => {
  const fx = makeTodayFixture(scenario, TODAY);
  const state = buildTodayState({ today: TODAY, log: fx.log, tries: fx.tries, intake: fx.intake });
  const decision = decide(state);
  return { today: TODAY, decision, patterns: state.patterns, log: fx.log, tries: fx.tries, ...extra };
};
const cats = (r) => r.cards.map((c) => c.category);

describe('Daily Rundown', () => {
  it('no data: no rundown at all (no card just because the feature exists)', () => {
    const log = { [TODAY]: { day: TODAY, pain: 0, flow: 'none', pms: 0, sleep: 2, mood: 2, skin: 2 } };
    expect(buildRundown({ today: TODAY, log, decision: decide(buildTodayState({ today: TODAY, log })) }).cards).toEqual([]);
    const r = buildRundown({ today: TODAY, decision: decide(buildTodayState({ today: TODAY })) });
    expect(r.cards).toEqual([]);
  });

  it('real data: opening, cards in priority order, closing', () => {
    const r = buildRundown(fromFixture());
    expect(r.cards[0].kind).toBe('opening');
    expect(r.cards.at(-1).kind).toBe('closing');
    // The check-in goes last (founder, Nov 9), so the order check skips it.
    // Dec 28: "What you might feel" sits right after the cycle card (it takes the daily fact's slot), so skip it here.
    const content = r.cards.slice(1, -1).filter((c) => c.kind !== 'checkin' && c.kind !== 'feel').map((c) => c.category);
    expect(content[0]).toBe('data'); // her data first: where she is in her cycle
    expect(content[1]).toBe('goal'); // then the due follow-up
    expect(content).toContain('pattern');
    const ranks = { data: 1, goal: 2, change: 3, symptom: 4, pattern: 5, win: 10 };
    expect(content.map((c) => ranks[c])).toEqual([...content.map((c) => ranks[c])].sort((a, b) => a - b));
    expect(r.cards.find((c) => c.category === 'pattern').title).toMatch(/may be coming up to the days before your period/);
  });

  it('safety and care always come first and are never hidden by Not useful or rotation', () => {
    const input = fromFixture('today-care');
    const memory = { notUseful: { 'category:safety': { until: '2027-01-01' }, 'key:care:pain_today': { until: '2027-01-01' } }, shownCategories: { [addDays(TODAY, -1)]: ['safety'] } };
    const r = buildRundown({ ...input, memory });
    expect(r.cards[1]).toMatchObject({ category: 'safety', key: 'care:pain_today', protected: true });
  });

  // Nov 9 (founder): every day at least one new product, based on her health data. Care still comes first.
  it('care first, then today\'s pick', () => {
    const product = { id: 'p-thermacare', name: 'ThermaCare' };
    const r = buildRundown({ ...fromFixture('today-care'), matches: [{ product, percent: 90, needId: 'pain.menstrual_cramp', why: 'For your period cramps' }] });
    const c = cats(r);
    expect(c).toContain('match');
    expect(c.indexOf('safety')).toBeLessThan(c.indexOf('match'));
  });

  it('a pick every day when she has a scored match; her data picks the need', () => {
    const base = fromFixture();
    const a = { product: { id: 'p-a', name: 'A' }, percent: 90, needId: 'uti.recurrent' };
    const b = { product: { id: 'p-b', name: 'B' }, percent: 55, needId: 'pain.menstrual_cramp' };
    expect(cats(buildRundown({ ...base, matches: [b] }))).toContain('match');
    // Nov 16: under 50% is never put forward as today's pick (same bar as the shelves).
    expect(cats(buildRundown({ ...base, matches: [{ ...b, percent: 45 }] }))).not.toContain('match');
    expect(buildRundown({ ...base, matches: [a] }).cards.find((x) => x.category === 'match')).toBeTruthy();
    expect(cats(buildRundown({ ...base, matches: [] }))).not.toContain('match');
    // Pain logged today: the pain product wins over a stronger match for something else.
    const log = { ...(base.log || {}), [TODAY]: { ...(base.log?.[TODAY] || {}), pain: 3 } };
    const pick = buildRundown({ ...base, log, matches: [a, b] }).cards.find((x) => x.category === 'match');
    expect(pick.match.product.id).toBe('p-b');
    expect(pick.because).toMatch(/pain/);
  });

  it('a product shown in the last 30 days waits for a new one', () => {
    const base = fromFixture();
    const a = { product: { id: 'p-a', name: 'A' }, percent: 95, needId: 'pain.menstrual_cramp' };
    const b = { product: { id: 'p-b', name: 'B' }, percent: 80, needId: 'pain.menstrual_cramp' };
    const memory = { shown: { 'match:p-a': [addDays(TODAY, -3)] } };
    const pick = buildRundown({ ...base, matches: [a, b], memory }).cards.find((x) => x.category === 'match');
    expect(pick.match.product.id).toBe('p-b');
  });

  it('match card title says the real reason, never "what you logged" without logs', () => {
    const product = { id: 'p-thermacare', name: 'ThermaCare' };
    const r = buildRundown({ ...fromFixture(), matches: [{ product, percent: 90, needId: 'pain.menstrual_cramp' }] });
    const card = r.cards.find((c) => c.category === 'match');
    expect(card.title).not.toBe('One of your matches fits what you logged');
    expect(matchTitle({ needId: 'pain.menstrual_cramp' }, { period_pain: { sources: [{ source: 'intake' }] } })).toBe('A match for your period pain goal');
    expect(matchTitle({ needId: 'pain.menstrual_cramp' }, { period_pain: { sources: [{ source: 'intake' }, { source: 'log' }] } })).toBe('A match for the period pain you logged');
    expect(matchTitle({ needId: 'meno.hot_flashes' }, {}, { 'meno.hot_flashes': 'Hot flashes' })).toBe('A match for your hot flashes goal');
  });

  it('no wedge need (post-menopause): a sleep check-in and her match for a goal she picked', () => {
    const product = { id: 'p-fan', name: 'Cooling fan' };
    const decision = decide(buildTodayState({ today: TODAY }));
    const r = buildRundown({ today: TODAY, decision, hasProfile: true, needLabels: { 'meno.hot_flashes': 'hot flashes' }, matches: [{ product, percent: 80, needId: 'meno.hot_flashes' }] });
    // One everyday question, rotating by day (Dec 28): sleep, mood or energy.
    expect(['sleep', 'mood', 'energy']).toContain(r.cards.find((c) => c.kind === 'checkin').field);
    expect(r.cards.find((c) => c.kind === 'match').title).toBe('A match for your hot flashes goal');
    // Without a profile, nothing is made up.
    expect(buildRundown({ today: TODAY, decision }).cards).toEqual([]);
  });

  it('one card per topic among what-changed cards (no two sleep cards)', () => {
    const rows = Array.from({ length: 14 }, (_, i) => ({ metric: 'sleep_minutes', day: addDays(TODAY, -(i + 1)), value: i === 0 ? 300 : 480 }));
    const log = {};
    for (let i = 1; i <= 12; i += 1) log[addDays(TODAY, -i)] = { day: addDays(TODAY, -i), sleep: i === 1 ? 1 : 3 };
    const r = buildRundown({ today: TODAY, decision: decide(buildTodayState({ today: TODAY, log })), log, healthRows: rows });
    expect(r.cards.filter((c) => ['change', 'data'].includes(c.category) && c.topic === 'sleep')).toHaveLength(1);
    expect(r.cards.find((c) => c.topic === 'sleep').kind).toBe('sleep'); // her data card wins over the check-in change
    expect(r.skipped.some((x) => x.why === 'same_topic')).toBe(true);
  });

  it('Not useful hides the card or the whole type; rotation skips yesterday\'s extras', () => {
    const base = fromFixture();
    const pattern = buildRundown(base).cards.find((c) => c.category === 'pattern');
    expect(buildRundown({ ...base, memory: { notUseful: { [`key:${pattern.key}`]: { until: '2026-11-01' } } } }).cards.some((c) => c.key === pattern.key)).toBe(false);
    expect(cats(buildRundown({ ...base, memory: { notUseful: { 'category:pattern': { until: '2027-01-01' } } } }))).not.toContain('pattern');
    const product = { id: 'p1', name: 'P' };
    const withMatch = { ...base, matches: [{ product, percent: 90, needId: 'pain.menstrual_cramp' }] };
    // The daily pick is every day (founder, Nov 9), even when one was shown yesterday.
    expect(cats(buildRundown({ ...withMatch, memory: { shownCategories: { [addDays(TODAY, -1)]: ['match'] } } }))).toContain('match');
  });

  it('never more than the content cap (safety excepted)', () => {
    const r = buildRundown({ ...fromFixture(), matches: [{ product: { id: 'p1', name: 'P' }, percent: 90, needId: 'pain.menstrual_cramp' }], saved: [{ id: 's1', name: 'S' }], reads: true, community: [{ id: 'c1', title: 'Heat or ibuprofen first?', count: 12 }] });
    // Focus group, Nov 11 ("10 pages was too long"): everything between the opening and the end,
    // the daily fact and the check-in included, fits in the cap.
    // Nov 16 (founder): plus the daily fact, which always shows.
    expect(r.cards.length - 2).toBeLessThanOrEqual(RUNDOWN_RULES.maxContentCards + 1);
    // The daily fact's slot goes to "What you might feel" when she has one (Dec 28).
    if (r.cards.some((c) => c.kind === 'feel')) expect(r.cards.some((c) => c.kicker === 'Daily health fact')).toBe(false);
    else expect(r.cards.at(-2).kicker).toBe('Daily health fact');
    const ci = r.cards.findIndex((c) => c.kind === 'checkin');
    // Nov 11 follow-up: the check-in is the first page after the opening (after any safety card).
    if (ci >= 0) expect(ci).toBe(1 + r.cards.filter((c) => c.category === 'safety').length);
  });

  it('sleep change uses only connected rows and needs a real drop', () => {
    const rows = Array.from({ length: 10 }, (_, i) => ({ metric: 'sleep_minutes', day: addDays(TODAY, -(i + 1)), value: 420 }));
    expect(sleepChange([...rows, { metric: 'sleep_minutes', day: TODAY, value: 340 }], TODAY).diff).toBe(-80);
    const r = buildRundown({ ...fromFixture(), healthRows: [...rows, { metric: 'sleep_minutes', day: TODAY, value: 340 }] });
    expect(r.cards.find((c) => c.kind === 'sleep')).toMatchObject({ title: '1h 20m less than usual.', lastNight: 340, usual: 420 });
    // Within her usual: still her data, but no "what it may affect" lines.
    const ok = buildRundown({ ...fromFixture(), healthRows: [...rows, { metric: 'sleep_minutes', day: TODAY, value: 400 }] }).cards.find((c) => c.kind === 'sleep');
    expect(ok.title).toBe('Close to your usual.');
    expect(ok.mayAffect).toBeUndefined();
  });

  it('cycle position from her own period logs', () => {
    expect(cyclePosition(makeTodayFixture('today', TODAY).log, TODAY)).toMatchObject({ cycleDay: 27, avgLength: 28, daysToNext: 2 });
  });

  it('no em dashes and no invented percent in any card', () => {
    const text = JSON.stringify(buildRundown({ ...fromFixture(), reads: true }).cards.map(({ title, body, basisLine, kicker }) => ({ title, body, basisLine, kicker })));
    expect(text).not.toMatch(/—/);
    expect(text).not.toMatch(/\d+%/);
  });
});

describe('Your week on ayna', () => {
  it('only with enough logged days; counts and plain changes, no scoring', () => {
    expect(buildWeeklyRecap({ today: TODAY, log: {} }).cards).toEqual([]);
    const log = {};
    for (let i = 0; i < 14; i += 1) { const d = addDays(TODAY, -i); log[d] = { day: d, pain: i < 7 ? 1 : 2, sleep: 2 }; }
    const r = buildWeeklyRecap({ today: TODAY, log, tries: [{ id: 't', startedDay: addDays(TODAY, -2), recordedDay: TODAY, outcome: 'worse' }], patterns: [{ id: 'p' }] });
    const text = JSON.stringify(r.cards);
    expect(r.cards[0].title).toBe('Your week on ayna');
    expect(text).toContain('Pain was mostly mild this week, and moderate the week before.');
    expect(text).toContain('told ayna how 1 thing went');
    expect(text).not.toMatch(/worse|fail|goal|streak|—/i);
  });
});

describe('Rundown weighted to last night and recent context (data -> action)', () => {
  const rowsFor = (metric, base, last, days = 14) => [
    ...Array.from({ length: days }, (_, i) => ({ metric, day: addDays(TODAY, -(i + 1)), value: base + (i % 2 ? 1 : -1) })),
    { metric, day: TODAY, value: last },
  ];
  it('sleep card says what changed, what it may affect, what you can do, with .gov sources and See data', () => {
    const rows = Array.from({ length: 10 }, (_, i) => ({ metric: 'sleep_minutes', day: addDays(TODAY, -(i + 1)), value: 420 }));
    const c = buildRundown({ ...fromFixture(), healthRows: [...rows, { metric: 'sleep_minutes', day: TODAY, value: 340 }] }).cards.find((x) => x.kind === 'sleep');
    expect(c.changed).toBe('Last night: 5h 40m, about 1h 20m less than your recent average of 7h 00m.');
    expect(c.mayAffect).toMatch(/focus/);
    expect(c.canDo).toMatch(/same time/);
    expect(c.sources.every((s) => /\.gov\//.test(s.url))).toBe(true);
    expect(c.seeData).toEqual({ tab: 'sleep' });
  });
  it('recovery signal below her own range: a card, no claimed meaning', () => {
    const r = buildRundown({ ...fromFixture(), healthRows: rowsFor('hrv_rmssd_ms', 50, 30) });
    const c = r.cards.find((x) => x.key.startsWith('change:hrv_rmssd_ms'));
    expect(c.title).toBe('Recovery signal lower than usual');
    expect(c.mayAffect).toBeUndefined();
    expect(c.seeData).toEqual({ tab: 'heart' });
    expect(buildRundown({ ...fromFixture(), healthRows: rowsFor('hrv_rmssd_ms', 50, 50) }).cards.some((x) => x.key.startsWith('change:hrv'))).toBe(false);
  });
  it('yesterday clearly off her usual check-in', () => {
    const log = {};
    for (let i = 2; i < 20; i += 1) { const d = addDays(TODAY, -i); log[d] = { day: d, pain: 0 }; }
    log[addDays(TODAY, -1)] = { day: addDays(TODAY, -1), pain: 2 };
    const r = buildRundown({ ...fromFixture(), log: { ...fromFixture().log, ...log } });
    expect(r.cards.find((x) => x.key.startsWith('change:log:pain'))?.title).toBe('Yesterday your pain was moderate.');
  });
  it('routine progress for something she is trying, and the closing card offers Ask follow-ups about what she saw', () => {
    const tries = [{ id: 'r1', kind: 'action', ref: 'movement', startedDay: addDays(TODAY, -11), horizonDays: 56, status: 'pending', outcome: null }];
    const r = buildRundown({ ...fromFixture(), tries });
    expect(r.cards.find((x) => x.key === 'goal:progress:r1').title).toBe('Day 12 of trying gentle movement.');
    const closing = r.cards.at(-1);
    expect(closing.followUps.length).toBeGreaterThan(0);
    expect(closing.followUps.length).toBeLessThanOrEqual(3);
    expect(closing.followUps.map((f) => f.question)).toContain('Does this change my routine?');
  });
});

describe('today\'s pick from a signal fits her (Nov 11 audit)', () => {
  it('rough sleep never brings a night-sweats product to someone without that need', async () => {
    const { buildRundown } = await import('./buildRundown.js');
    const today = '2026-11-11';
    const embr = { product: { id: 'p-embr', name: 'Embr Wave 2' }, needId: 'vasomotor.night_sweats', percent: 72 };
    const r = buildRundown({ today, log: { [today]: { day: today, sleep: 1 } }, matches: [embr], needs: [], memory: {} });
    expect(JSON.stringify(r)).not.toContain('Embr Wave 2');
  });
});

describe('today\'s pick has alternates for "Show another" (founder, Nov 16)', () => {
  it('lists other matches, never the pick itself', async () => {
    const { buildRundown } = await import('./buildRundown.js');
    const mk = (id, needId, percent) => ({ product: { id, name: id }, needId, percent, needSignal: 'strong' });
    const r = buildRundown({ today: '2026-11-16', matches: [mk('a', 'pain.menstrual_cramp', 90), mk('b', 'pain.menstrual_cramp', 85), mk('c', 'sleep.trouble', 80)], needs: [], log: {}, healthRows: [] });
    const m = r.cards.find((c) => c.kind === 'match');
    expect(m).toBeTruthy();
    expect(m.alternates.map((x) => x.product.id)).not.toContain(m.match.product.id);
    expect(m.alternates.length).toBeGreaterThan(0);
  });
});

describe('Dec 16: check-in only asks what fits the day', () => {
  it('does not ask about period pain mid-cycle, but does around the period', () => {
    const fx = makeTodayFixture('today', TODAY);
    const mid = addDays(TODAY, -12);
    const log = Object.fromEntries(Object.entries(fx.log).filter(([d]) => d < mid));
    const pos = cyclePosition(log, mid);
    const build = (day, lg) => buildRundown({ today: day, decision: decide(buildTodayState({ today: day, log: lg, tries: fx.tries, intake: fx.intake })), log: lg, tries: fx.tries, intake: fx.intake });
    if (pos && pos.cycleDay > 4 && pos.daysToNext > 2) {
      const r = build(mid, log);
      expect(r.cards.some((c) => c.kind === 'checkin' && c.field === 'pain')).toBe(false);
    }
    const near = cyclePosition(fx.log, TODAY);
    expect(near.daysToNext).toBeLessThanOrEqual(2);
  });
});

describe('Daily Rundown v3 (Dec 27 ayna sync)', () => {
  const routine = { blocks: [{ name: 'Morning', items: [{ key: 'act:a', type: 'activity', id: 'a', title: 'Magnesium', time: '08:00', state: 'done' }] }], done: 1, total: 3, weekPct: 64, week: [{ day: TODAY, share: 0.33 }], nudge: null };
  it('her day always makes the cut, and the end says how her week went', () => {
    const r = buildRundown(fromFixture('today', { routine }));
    const day = r.cards.find((c) => c.kind === 'routine');
    expect(day).toMatchObject({ title: '1 of 3 done', kicker: 'Your day' });
    expect(r.cards.slice(1, -1).length).toBeLessThanOrEqual(RUNDOWN_RULES.maxContentCards + 1);
    const end = r.cards.at(-1);
    expect(end.title).toBe('See you tomorrow.');
    expect(end.weekPct).toBe(64);
    expect(end.week).toEqual(routine.week);
  });
  it('every day, if she can post, a "Your turn" page with ideas from her own day (Dec 29: "u can type and post directly")', () => {
    const fx = fromFixture('today', { canPost: true });
    for (const day of ['2026-10-24', '2026-10-25']) {
      const r = buildRundown({ ...fx, today: day });
      const post = r.cards.find((c) => c.kind === 'post');
      expect(post).toBeTruthy();
      expect(post.prompts).toHaveLength(3);
      expect(r.cards.at(-2)).toBe(post); // last page before the end
    }
    expect(buildRundown({ ...fx, canPost: false }).cards.some((c) => c.kind === 'post')).toBe(false);
  });
});

describe('Daily Rundown check-in fits the day (Dec 28)', () => {
  const DAY = '2026-12-10';
  const back = (n) => { const d = new Date(`${DAY}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - n); return d.toISOString().slice(0, 10); };
  it('never asks about PMS on a period day, even with a PMS goal', () => {
    const log = { [DAY]: { flow: 'medium' }, [back(1)]: { flow: 'heavy' } };
    const decision = { items: [], debug: { needs: { pms: 1 } } };
    const r = buildRundown({ today: DAY, decision, log, hasProfile: true });
    expect(r.cards.some((c) => c.kind === 'checkin' && c.field === 'pms')).toBe(false);
  });
  it('never asks about PMS without a cycle estimate', () => {
    const decision = { items: [], debug: { needs: { pms: 1 } } };
    const r = buildRundown({ today: DAY, decision, log: {}, hasProfile: true });
    expect(r.cards.some((c) => c.kind === 'checkin' && c.field === 'pms')).toBe(false);
  });
  it('rotates the everyday question across days', () => {
    const decision = { items: [], debug: { needs: {} } };
    const days = ['2026-12-10', '2026-12-11', '2026-12-12'].map((d) => buildRundown({ today: d, decision, hasProfile: true }).cards.filter((c) => c.kind === 'checkin'));
    // Dec 29: with no watch and nothing typed, the sleep log is the first page every day; the everyday question follows it.
    for (const list of days) { expect(list[0].field).toBe('sleep'); expect(list[0].sleepLog).toBe(true); expect(list.length).toBeLessThanOrEqual(2); }
    const second = days.map((list) => list[1]?.field).filter(Boolean);
    expect(new Set(second)).toEqual(new Set(['mood', 'energy']));
  });
  it('with last night recorded, there is no sleep log page', () => {
    const fx = fromFixture('today', { hasProfile: true, healthRows: makeTodayFixture('today', TODAY).healthRows });
    expect(buildRundown({ ...fx }).cards.some((c) => c.sleepLog)).toBe(false);
    expect(buildRundown({ ...fx, healthRows: [] }).cards.some((c) => c.sleepLog)).toBe(true);
  });
});

describe('Daily Rundown: her day and the daily fact fit her (Dec 29)', () => {
  it('with nothing planned yet, her day is still a page, with the way to set it up', () => {
    const fx = fromFixture('today', { canPlan: true });
    const r = buildRundown({ ...fx, routine: null, plan: null });
    expect(r.cards.some((c) => c.kind === 'routine_empty')).toBe(true);
    expect(buildRundown({ ...fx, routine: null, plan: null, canPlan: false }).cards.some((c) => c.kind === 'routine_empty')).toBe(false);
  });
  it('no period facts when she is pregnant', async () => {
    const { factFor } = await import('./dailyFacts.js');
    for (let d = 1; d <= 28; d += 1) {
      const day = `2026-12-${String(d).padStart(2, '0')}`;
      expect(['walk-mood', 'gratitude']).toContain(factFor(day, { noCycle: true }).id);
    }
  });
});
