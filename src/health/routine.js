/**
 * Her day as a routine (Dec 27 ayna sync: Puloma and Eliz asked for "morning, afternoon, night", a weekly
 * percentage, a nudge when she keeps skipping something, and Ameera for ticking a walk off from her steps).
 * Built only from her own plan (dayPlan.js: her activities, her doses, her goals). ayna never invents a step.
 * On this phone only; never sent to analytics.
 */
import { planFor, recordActivity, readActivities } from './dayPlan.js';
import { localDay } from './medications.js';

export const ROUTINE_RULES = {
  morningBefore: '12:00', // before noon
  nightFrom: '17:00', // 5 PM and later
  walkSteps: 7000, // a walk ticks itself off at this many steps today (Dec 27 sync)
  skipDays: 5, // nudge after she skipped or missed it this many of the last 7 days
};
const BLOCKS = ['Morning', 'Afternoon', 'Night', 'Any time'];
const WALK = /\bwalk/i;

const shift = (day, n) => { const [y, m, d] = day.split('-').map(Number); return localDay(new Date(y, m - 1, d + n)); };
export const blockOf = (time) => (!time ? 'Any time' : time < ROUTINE_RULES.morningBefore ? 'Morning' : time < ROUTINE_RULES.nightFrom ? 'Afternoon' : 'Night');

/** Share of a past day's plan she finished (0..1), or null when that day had nothing planned. */
export function dayShare(day, opts = {}) {
  const items = planFor(day, opts);
  if (!items.length) return null;
  return items.filter((i) => i.state === 'done').length / items.length;
}

/** Steps so far today from her connected data, or null. */
export function stepsToday(healthRows = [], day = localDay()) {
  let v = null;
  for (const r of healthRows || []) if (r?.metric === 'steps' && r.day === day && Number(r.value) >= 0) v = Math.max(v ?? 0, Number(r.value));
  return v;
}

/**
 * Ticks a planned walk off when her steps today reach ROUTINE_RULES.walkSteps (Dec 27 sync: "if it's logging
 * your steps it could just check it off"). Only activities she added with "walk" in the name, only today, only
 * when nothing was recorded yet. Returns the titles it ticked.
 */
export function autoTickWalks({ day = localDay(), steps = null, storage = globalThis.localStorage, now = new Date() } = {}) {
  if (steps == null || steps < ROUTINE_RULES.walkSteps) return [];
  const acts = readActivities(storage);
  const ticked = [];
  for (const item of planFor(day, { now, acts })) {
    if (item.type !== 'activity' || !WALK.test(item.title) || item.record || item.state === 'done') continue;
    if (recordActivity({ activityId: item.id, day, status: 'done', now }, storage).ok) ticked.push(item.title);
  }
  return ticked;
}

/**
 * The routine card's data: today's plan in blocks, today's count, the last 7 days, and one nudge.
 * @returns {null | { blocks, done, total, weekPct, week: {day, share}[], nudge, steps }}
 */
export function routineFor(day = localDay(), { now = new Date(), healthRows = [], ...opts } = {}) {
  const items = planFor(day, { now, ...opts });
  if (!items.length) return null;
  const steps = stepsToday(healthRows, day);
  const blocks = BLOCKS.map((name) => ({
    name,
    items: items.filter((i) => blockOf(i.time) === name).map((i) => ({
      key: i.key, type: i.type, id: i.id, title: i.title, time: i.time, state: i.state,
      steps: i.type === 'activity' && WALK.test(i.title) && steps != null && i.state !== 'done' ? { now: steps, goal: ROUTINE_RULES.walkSteps } : null,
    })),
  })).filter((b) => b.items.length);
  const week = Array.from({ length: 7 }, (_, k) => { const d = shift(day, k - 6); return { day: d, share: d === day ? items.filter((i) => i.state === 'done').length / items.length : dayShare(d, { now, ...opts }) }; });
  const past = week.filter((w) => w.share != null);
  const weekPct = past.length ? Math.round((past.reduce((a, w) => a + w.share, 0) / past.length) * 100) : null;
  // The month (Dec 27 sync: "weekly or monthly"): the last 30 days with a plan, today included.
  const month = Array.from({ length: 30 }, (_, k) => (k < 7 ? week[6 - k].share : dayShare(shift(day, -k), { now, ...opts }))).filter((v) => v != null);
  const monthPct = month.length > 7 ? Math.round((month.reduce((a, v) => a + v, 0) / month.length) * 100) : null;
  // One nudge: the activity she skipped or missed most over the last 7 days (not today), if it's 5 or more.
  let nudge = null;
  const acts = items.filter((i) => i.type === 'activity');
  for (const a of acts) {
    let n = 0;
    for (let k = 1; k <= 7; k += 1) {
      const it = planFor(shift(day, -k), { now, ...opts }).find((x) => x.key === a.key);
      if (it && ['skipped', 'missed'].includes(it.state)) n += 1;
    }
    if (n >= ROUTINE_RULES.skipDays && (!nudge || n > nudge.days)) nudge = { title: a.title, days: n };
  }
  return { blocks, done: items.filter((i) => i.state === 'done').length, total: items.length, weekPct, monthPct, week, nudge, steps };
}
