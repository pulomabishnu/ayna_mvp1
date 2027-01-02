/**
 * Your Daily Rundown: which story cards to show today (UX spec 7 to 9).
 * Pure: the same inputs give the same cards. Built ONLY from real data:
 * decide()'s items, her cross-cycle patterns, her daily log, her tries,
 * connected health rows, her matches (one engine), saved items, Library
 * reads and Community items handed in. A card exists only when it passes
 * its relevance rule, never just because data exists.
 *
 * Order (spec 9): safety / meaningful health context, active goals, recent
 * changes, current symptoms, patterns, education, recommendations, saved,
 * community, extras. Safety and care cards always come first and are never
 * rotated away, capped, or hidden by "Not useful".
 *
 * Wording: may / could / pattern / based on your data. Never a diagnosis.
 */
import { factFor } from './dailyFacts.js';
import { addDays, daysBetweenDays } from '../../health/dailyLog.js';
import { cycleStartsFrom, cyclesFrom, PATTERN_METRICS } from '../../health/cyclePatterns.js';
import { READ_SUMMARIES } from '../../data/readPicks.js';
import { DATA_RULES, deltaCard, periodCard, periodStatus, sleepCard, stepsCard } from './rundownData.js';
import { nextStepLine } from '../../utils/freeProductSteps.js';
import { phaseBody, commonFor } from './phaseBody.js';

export const CATEGORY_RANK = {
  // Her data comes right after safety and care (founder, Oct 24 23:29). Nov 12 run-through: the one-tap
  // check-in moves to the start (right after safety), so she acts before reading.
  safety: 1, symptom: 1.5, data: 2, goal: 3, change: 4, pattern: 6, education: 7, match: 8, complement: 8.5, saved: 9, community: 10, reward: 10.5, win: 11,
};
export const CATEGORIES = Object.keys(CATEGORY_RANK);
// Ranking heuristics, not clinical thresholds.
// Her sleep from a ring and her sleep from her log are one topic (focus group Nov 11: "sleep and
// steps again" on the "what changed" card right after the sleep and steps cards).
const topicBase = (t) => String(t || '').replace(/_(minutes|steady|hours|score)$/, '').replace(/^(heart|resting_heart|hr|rhr).*/, 'heart');
const sameTopic = (a, b) => topicBase(a) === topicBase(b);

export const RUNDOWN_RULES = {
  maxContentCards: 5, // focus group Nov 11: 10 pages was too long, she checked out on page 5
  maxDataCards: DATA_RULES.maxDataCards,
  rotateCategories: ['education', 'saved', 'community', 'win'], // not two days running (the daily pick is every day, founder Nov 9)
  patternRepeatDays: 3, // a pattern card shows at most 2 of any 3 days
  sleepChangeMinutes: 45, // last night vs her recent average
  sleepMinNights: 7,
  matchMinPercent: 50,
  savedMinDays: 3,
  winMinDays: 3,
  rewardEveryDays: 3, // Update #2: the free-product card in progress shows at most once every 3 days
  rewardEndingDays: 3, // ...or every day in the campaign's last 3 days
};

const content0Cycle = (list) => list.find((c) => c.kind === 'cycle' || c.kind === 'period')?.cycleDay || null;

const WEDGE_TO_INTAKE_NEED = { period_pain: ['pain.menstrual_cramp', 'pain.pelvic'], pms: ['cycle.pms', 'mood.pmdd', 'mood.cycle_related'], cycle_sleep: ['sleep.trouble'] };
const EDUCATION_BY_NEED = { period_pain: 'period-pain-when-to-seek-care' };
const CHECKIN_BY_NEED = {
  period_pain: { field: 'pain', title: 'How is your pain today?' },
  pms: { field: 'pms', title: 'How is PMS today?' },
  cycle_sleep: { field: 'sleep', title: 'How did you sleep?' },
};
// What each wedge need is called in a card title.
const NEED_WORDS = { period_pain: 'period pain', pms: 'PMS', cycle_sleep: 'sleep' };
const FIELD_OPTIONS = {
  pain: { values: [0, 1, 2, 3], labels: ['None', 'Mild', 'Moderate', 'Severe'] },
  pms: { values: [0, 1, 2, 3], labels: ['None', 'Mild', 'Moderate', 'Severe'] },
  sleep: { values: [1, 2, 3], labels: ['Rough', 'Okay', 'Good'] },
  mood: { values: [1, 2, 3], labels: ['Low', 'Okay', 'Good'] },
  energy: { values: [1, 2, 3], labels: ['Low', 'Okay', 'Good'] },
  skin: { values: [1, 2, 3], labels: ['Flared', 'Okay', 'Clear'] },
  hair: { values: [1, 2, 3], labels: ['Shedding', 'Okay', 'Good'] },
};
const ROTATE_CHECKINS = ['sleep', 'mood', 'energy'];
// Her usual symptom on these cycle days -> the needs a pick could help with (src/matching/ontology.js ids).
const USUAL_NEEDS = {
  cramps: ['pain.menstrual_cramp'], pain: ['pain.menstrual_cramp', 'pain.pelvic'], back: ['pain.back'], head: ['pain.cycle_headache', 'pain.headache'],
  pelvic: ['pain.pelvic'], breast: ['cycle.breast_tenderness'], pms: ['cycle.pms', 'mood.cycle_related', 'bloating.cycle_related'],
  sleep: ['sleep.trouble'], mood: ['mood.cycle_related', 'mood.low'], energy: ['energy.fatigue'], skin: ['skin.hormonal', 'skin.acne'], hair: ['hair.loss'],
};
const CHECKIN_TITLES = { sleep: 'How did you sleep?', mood: 'How is your mood today?', energy: 'How is your energy today?' };

const weekday = (day) => new Date(`${day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long' });

// .gov sources for the "what it may affect / what you can do" lines (founder: .gov or brand site only).
export const RUNDOWN_SOURCES = {
  nhlbiSleepEffects: { label: 'NHLBI: How sleep deficiency affects your health', url: 'https://www.nhlbi.nih.gov/health/sleep-deprivation/health-effects' },
  nhlbiSleepHabits: { label: 'NHLBI: Healthy sleep habits', url: 'https://www.nhlbi.nih.gov/health/sleep-deprivation/healthy-sleep-habits' },
};

/**
 * Connected signals read against her own recent range (last 21 days before
 * the reading). `worse`: which direction is the one worth a card. No
 * meaning is claimed for a change; the card says what changed and offers
 * the data. Thresholds are ranking heuristics, not clinical cut-offs.
 */
export const BASELINE_SIGNALS = [
  { metric: 'hrv_rmssd_ms', worse: 'lower', z: 1.5, tab: 'heart', title: 'Recovery signal lower than usual', what: 'Heart rate variability', unit: (v) => `${Math.round(v)} ms` },
  { metric: 'hrv_sdnn_ms', worse: 'lower', z: 1.5, tab: 'heart', title: 'Recovery signal lower than usual', what: 'Heart rate variability', unit: (v) => `${Math.round(v)} ms` },
  { metric: 'readiness_score', worse: 'lower', z: 1.5, tab: 'recovery', title: 'Readiness lower than usual', what: 'Readiness', unit: (v) => String(Math.round(v)) },
  { metric: 'resting_hr_bpm', worse: 'higher', z: 1.5, tab: 'heart', title: 'Resting heart rate higher than usual', what: 'Resting heart rate', unit: (v) => `${Math.round(v)} bpm` },
  { metric: 'temp_deviation_c', worse: 'higher', z: 1.5, tab: 'temperature', title: 'Temperature higher than usual', what: 'Temperature change from your normal', unit: (v) => `${v > 0 ? '+' : ''}${v.toFixed(2)} °C` },
];

export function baselineSignal(healthRows, metric, today) {
  const byDay = new Map();
  for (const r of healthRows || []) if (r?.metric === metric && Number.isFinite(Number(r.value)) && r.day <= today) byDay.set(r.day, Number(r.value));
  const lastDay = byDay.has(today) ? today : byDay.has(addDays(today, -1)) ? addDays(today, -1) : null;
  if (!lastDay) return null;
  const prior = [...byDay.entries()].filter(([d]) => d < lastDay && daysBetweenDays(d, lastDay) <= 21).map(([, v]) => v);
  if (prior.length < 10) return null;
  const mean = prior.reduce((a, b) => a + b, 0) / prior.length;
  const sd = Math.sqrt(prior.reduce((a, b) => a + (b - mean) ** 2, 0) / prior.length);
  const last = byDay.get(lastDay);
  return { last, mean, sd, n: prior.length, day: lastDay, z: sd > 0 ? (last - mean) / sd : 0 };
}

const LOG_WORDS = { pain: ['none', 'mild', 'moderate', 'severe'], pms: ['none', 'mild', 'moderate', 'severe'], sleep: [null, 'rough', 'okay', 'good'], mood: [null, 'low', 'okay', 'good'] };
const LOG_WORSE = { pain: 'higher', pms: 'higher', sleep: 'lower', mood: 'lower' };
const LOG_NAME = { pain: 'pain', pms: 'PMS', sleep: 'sleep', mood: 'mood' };

/** Yesterday's logged value against her own usual for that field (last 30 days before it). */
export function logChange(log, field, today) {
  const y = addDays(today, -1);
  const v = log?.[y]?.[field];
  if (typeof v !== 'number') return null;
  const prior = Array.from({ length: 30 }, (_, i) => log?.[addDays(y, -(i + 1))]?.[field]).filter((x) => typeof x === 'number');
  if (prior.length < 7) return null;
  const usual = prior.reduce((a, b) => a + b, 0) / prior.length;
  const diff = v - usual;
  const worse = LOG_WORSE[field] === 'higher' ? diff >= 1 : diff <= -1;
  return worse ? { field, value: v, usual, word: LOG_WORDS[field][v], usualWord: LOG_WORDS[field][Math.round(usual)] } : null;
}

/**
 * The match card's title says why it is here, from where the need came from
 * (decide()'s activeNeeds sources): what she logged, a pattern in her
 * check-ins, or a goal she picked. Never "what you logged" when she logged nothing.
 */
export function matchTitle(match, needs = {}, needLabels = {}) {
  const wedge = Object.keys(WEDGE_TO_INTAKE_NEED).find((n) => WEDGE_TO_INTAKE_NEED[n].includes(match?.needId) && needs[n]);
  const sources = new Set((needs[wedge]?.sources || []).map((x) => x.source));
  const words = NEED_WORDS[wedge] || String(needLabels[match?.needId] || '').trim().toLowerCase();
  if (sources.has('log')) return words ? `A match for the ${words} you logged` : 'A match for what you logged';
  if (sources.has('pattern')) return words ? `A match for a ${words} pattern in your check-ins` : 'A match for a pattern in your check-ins';
  return words ? `A match for your ${words} goal` : 'A match for one of your goals';
}

function suppressed(memory, card, today) {
  const nu = memory?.notUseful || {};
  const byKey = nu[`key:${card.key}`];
  const byCat = nu[`category:${card.category}`];
  const live = (x) => x && x.until && x.until > today;
  return live(byKey) ? 'not_useful' : live(byCat) ? 'type_hidden' : null;
}

function shownOn(memory, key, today, days) {
  const list = memory?.shown?.[key] || [];
  return list.filter((d) => { const n = daysBetweenDays(d, today); return n > 0 && n <= days; }).length;
}
function categoryShownYesterday(memory, category, today) {
  return (memory?.shownCategories?.[addDays(today, -1)] || []).includes(category);
}

/** Days to her next period, from her logged period starts (null when unknown). */
export function cyclePosition(log, today) {
  const starts = cycleStartsFrom({ log, today });
  const cycles = cyclesFrom(starts, today).filter((c) => c.complete).slice(-6);
  if (!starts.length || cycles.length < 2) return null;
  const avg = Math.round(cycles.reduce((n, c) => n + daysBetweenDays(c.start, c.next), 0) / cycles.length);
  const last = starts.at(-1);
  const cycleDay = daysBetweenDays(last, today) + 1;
  if (cycleDay < 1 || cycleDay > avg + 7) return null;
  return { cycleDay, avgLength: avg, daysToNext: avg - cycleDay + 1 };
}

/** Last night's sleep against her own recent average, from connected rows. */
export function sleepChange(healthRows, today) {
  const rows = (healthRows || []).filter((r) => r?.metric === 'sleep_minutes' && Number(r.value) > 0 && r.day <= today);
  const byDay = new Map();
  for (const r of rows) byDay.set(r.day, Math.max(byDay.get(r.day) || 0, Number(r.value)));
  const lastNight = byDay.get(today) ?? byDay.get(addDays(today, -1));
  const lastDay = byDay.has(today) ? today : addDays(today, -1);
  const prior = [...byDay.entries()].filter(([d]) => d < lastDay && daysBetweenDays(d, lastDay) <= 21).map(([, v]) => v);
  if (lastNight == null || prior.length < RUNDOWN_RULES.sleepMinNights) return null;
  const avg = prior.reduce((a, b) => a + b, 0) / prior.length;
  return { lastNight, avg, diff: lastNight - avg, nights: prior.length };
}


/**
 * What her own data says today, strongest first, as the needs a product could help with
 * (src/matching/ontology.js ids). Used to choose the Rundown's daily pick.
 */
export function todaySignals({ log = {}, healthRows = [], today, answer = null, quiet = false, pos = null } = {}) {
  const out = [];
  const t = log?.[today] || {};
  const y = log?.[addDays(today, -1)] || {};
  const pain = Math.max(...[t.pain, y.pain].filter((v) => typeof v === 'number'), -1);
  const onPeriod = !quiet && periodStatus({ log, healthRows, today, answer }).state === 'on';
  if (pain >= 2) out.push({ id: 'pain', words: 'the pain you logged', reason: `You logged ${pain >= 3 ? 'severe' : 'moderate'} pain.`, needs: onPeriod ? ['pain.menstrual_cramp', 'pain.pelvic'] : ['pain.pelvic', 'pain.menstrual_cramp', 'pain.abdominal'] });
  if (onPeriod) out.push({ id: 'period', words: 'your period', reason: 'You are on your period.', needs: ['pain.menstrual_cramp', 'period.product_support', 'period.heavy', 'bloating.cycle_related'] });
  const sl = sleepCard(healthRows, today);
  const shortSleep = sl?.explain?.kind === 'sleep';
  if (shortSleep || t.sleep === 1 || y.sleep === 1) out.push({ id: 'sleep', words: 'your sleep', reason: shortSleep ? 'You slept less than your usual last night.' : 'You logged rough sleep.', needs: ['sleep.trouble', 'vasomotor.night_sweats'] });
  const pms = Math.max(...[t.pms, y.pms].filter((v) => typeof v === 'number'), -1);
  if (pms >= 2) out.push({ id: 'pms', words: 'the PMS you logged', reason: 'You logged PMS.', needs: ['cycle.pms', 'mood.cycle_related', 'bloating.cycle_related', 'cycle.breast_tenderness'] });
  if (t.mood === 1 || y.mood === 1) out.push({ id: 'mood', words: 'your mood', reason: 'You logged a low mood.', needs: ['mood.low', 'mood.cycle_related', 'mood.general_anxiety'] });
  // Dec 28 (Ameera: the pick "can be generated from what they logged"): what she usually logs on these cycle days
  // (phaseBody), so the pick gets ahead of it, not only yesterday's log.
  if (!quiet) {
    const pb = phaseBody({ log, periods: periodStatus({ log, healthRows, today, answer }).periods || [], today });
    const have = new Set(out.map((x) => x.id));
    for (const m of pb?.personal || []) {
      const needs = USUAL_NEEDS[m.id];
      if (!needs || have.has(m.id)) continue;
      out.push({ id: `usual:${m.id}`, words: `the ${m.label.toLowerCase()} you often get around now`, reason: `You logged ${m.label.toLowerCase()} around day ${pb.cycleDay} in ${m.hits} of your last ${pb.logged} cycles.`, needs });
    }
  }
  if (!quiet && pos && pos.daysToNext >= 1 && pos.daysToNext <= 4) out.push({ id: 'before', words: 'the days before your period', reason: `Your period is due in about ${pos.daysToNext} ${pos.daysToNext === 1 ? 'day' : 'days'}.`, needs: ['cycle.pms', 'bloating.cycle_related', 'pain.menstrual_cramp', 'period.product_support'] });
  return out;
}

/**
 * @param {object} input
 *   today, decision (decide() output), patterns, log (map), healthRows,
 *   needs (decision.debug.needs), matches: [{ product, percent, why, evidence }]
 *   already scored by the one engine (caller), saved: [product], reads (bool:
 *   Library available), community: [{ id, title, count, topic }] (real items only),
 *   memory (rundownStore), hasCare
 * @returns {{ cards: object[], skipped: object[] }}
 */
// The campaign's last day on her calendar (the deadline is the end of a day where the team set it; the UTC date can be a day later).
function endDayOf(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addDaysKey(day, n) {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function buildRundown(input = {}) {
  const { today, decision = { items: [] }, patterns = [], log = {}, healthRows = [], matches = [], saved = [], reads = false, community = [], memory = {}, reward = null } = input;
  const needs = Object.keys(decision?.debug?.needs || {});
  const cards = [];
  const skipped = [];
  const add = (card) => { cards.push(card); };

  // 1. Safety and care: every decide() care/safety item, always first.
  for (const it of decision.items || []) {
    if (it.tier === 'safety' || it.tier === 'care') {
      add({ key: it.id, category: 'safety', protected: true, kind: 'care', kicker: it.level === 'urgent' ? 'Get help now' : 'Worth acting on', title: it.title, body: it.body, reason: it.reason, sources: it.basis?.sources || [], item: it, followUps: ['What should I tell my clinician?'] });
    }
  }
  const hasCare = cards.length > 0;

  // 2. Active goals: a follow-up that is due.
  for (const it of decision.items || []) {
    if (it.type === 'follow_up') add({ key: it.id, category: 'goal', kind: 'followup', kicker: 'Something you tried', title: it.title, body: it.body, item: it, followUps: ['Does this change my routine?'] });
  }

  // 3. Her data first: period or cycle, last night's sleep, steps, heart,
  //    since yesterday (src/components/rundown/rundownData.js). Each card is
  //    data -> context from her own usual -> one thing to do. Max 4.
  const cycleNeed = needs.some((n) => ['period_pain', 'pms', 'cycle_sleep'].includes(n));
  const quiet = Boolean(input.postCycle || input.pregnant);
  const answer = memory?.periodAnswers?.[today] || null;
  const dataCards = [];
  const pc = periodCard({ log, healthRows, today, answer, hormonalBC: Boolean(input.hormonalBC), quiet, cycleNeed });
  if (pc) dataCards.push(pc);
  const sl = sleepCard(healthRows, today);
  if (sl) dataCards.push(sl);
  // Gentler on a period day or with moderate or severe pain logged (rest counts too).
  const onPeriod = !quiet && periodStatus({ log, healthRows, today, answer }).state === 'on';
  const sorePain = [log?.[today]?.pain, log?.[addDays(today, -1)]?.pain].some((v) => typeof v === 'number' && v >= 2);
  let feel = null;
  // 3d. Her body around now (Dec 28): what she has logged on these cycle days before, plus what's common in her phase.
  const pStat = quiet ? null : periodStatus({ log, healthRows, today, answer });
  const pb = pStat ? phaseBody({ log, periods: pStat.periods || [], today }) : null;
  const phaseId = onPeriod ? 'period' : pc?.phase?.id || null;
  const toNext = pc?.avgLength && pc?.cycleDay ? pc.avgLength - pc.cycleDay + 1 : null;
  const common = phaseId ? commonFor(phaseId, toNext) : { items: [], sources: [] };
  // Its own card right after her cycle card (Dec 28: the phase card got crowded with it): what she logged on these
  // cycle days before, then what's common now.
  if (pc && pb && (pb.personal.length || common.items.length)) {
    const top = pb.personal[0];
    const feelCard = {
      key: `feel:${today}`, category: 'education', topic: 'feel', kind: 'feel', kicker: 'Your body now',
      title: top ? `You often get ${top.label.toLowerCase()} around day ${pb.cycleDay}.` : `What's common around day ${pb.cycleDay}.`,
      personal: pb.personal.filter((m) => !(m.label === 'Pain' && pb.personal.some((x) => x.label === 'Cramps'))).slice(0, 3), common: common.items.filter((x) => !pb.personal.some((m) => m.label.toLowerCase() === x.toLowerCase())).slice(0, pb.personal.length ? 3 : 5),
      logged: pb.logged, cycleDay: pb.cycleDay, sources: common.sources,
      body: top ? `From your check-ins on days ${Math.max(1, pb.cycleDay - 2)} to ${pb.cycleDay + 2} of your last ${pb.logged} cycles.` : 'Common now. Check in and ayna learns yours.',
      basisLine: 'From your own check-ins and .gov health pages. A pattern, not a diagnosis.',
      // Only her own pattern earns an Ask question; the cycle card already asks about the day.
      followUps: top ? [`Why do I get ${top.label.toLowerCase()} around day ${pb.cycleDay}?`] : [],
      signature: `${pb.cycleDay}:${pb.personal.map((m) => m.id).join(',')}`,
    };
    feel = feelCard;
  }

  const stc = stepsCard(healthRows, today, { gentle: onPeriod || sorePain });
  if (stc) dataCards.push(stc);
  // 3b. Recent change from connected signals (existing baseline logic), drawn as her range.
  const usedSignals = new Set();
  for (const sig of BASELINE_SIGNALS) {
    if (usedSignals.has(sig.title)) continue;
    const b = baselineSignal(healthRows, sig.metric, today);
    if (!b) continue;
    const flagged = sig.worse === 'lower' ? b.z <= -sig.z : b.z >= sig.z;
    if (!flagged) { skipped.push({ key: `change:${sig.metric}`, why: 'within_range' }); continue; }
    usedSignals.add(sig.title);
    dataCards.push({
      key: `change:${sig.metric}:${b.day}`, category: 'data', topic: sig.metric, kind: 'signal', tone: 'sky', kicker: 'Something changed',
      range: { low: b.mean - b.sd, high: b.mean + b.sd, last: b.last, lowLabel: sig.unit(b.mean - b.sd), highLabel: sig.unit(b.mean + b.sd), lastLabel: sig.unit(b.last), what: sig.what },
      title: sig.title,
      body: 'Log how you feel today.',
      facts: [{ k: 'Your recent range', v: `${sig.unit(b.mean - b.sd)} to ${sig.unit(b.mean + b.sd)}` }, { k: b.day === today ? 'Today' : 'Last night', v: sig.unit(b.last) }],
      changed: `${sig.what}: ${sig.unit(b.last)}, outside your recent range from ${b.n} days of your connected data.`,
      canDo: 'Log how you feel today, so ayna can see whether this goes with anything else.',
      seeData: { tab: sig.tab },
      basisLine: 'A change in your own data, not a diagnosis.',
      followUps: [`Why was my ${sig.what.toLowerCase()} flagged?`],
      explain: { kind: 'signal', what: sig.what, last: sig.unit(b.last), low: sig.unit(b.mean - b.sd), high: sig.unit(b.mean + b.sd), n: b.n },
    });
  }
  const dc = deltaCard(healthRows, today);
  if (dc) dataCards.push(dc);
  // Nothing flagged: one calm heart card, only when the data is there.
  if (!usedSignals.size) {
    for (const sig of BASELINE_SIGNALS) {
      const b = baselineSignal(healthRows, sig.metric, today);
      if (!b) continue;
      dataCards.push({
        key: `data:heart:${today}`, category: 'data', topic: 'heart_steady', kind: 'signal', tone: 'sky', kicker: sig.what,
        title: `${b.day === today ? 'Today' : 'Last night'}: ${sig.unit(b.last)}, inside your usual range.`,
        range: { low: b.mean - b.sd, high: b.mean + b.sd, last: b.last, lowLabel: sig.unit(b.mean - b.sd), highLabel: sig.unit(b.mean + b.sd), lastLabel: sig.unit(b.last), what: sig.what },
        seeData: { tab: sig.tab },
        basisLine: `Your usual range is from your last ${b.n} days of connected data.`,
        followUps: [`What does my ${sig.what.toLowerCase()} tell me?`],
        explain: { kind: 'signal_steady', what: sig.what, last: sig.unit(b.last) },
      });
      break;
    }
  }
  // 3c. Putting it together (founder, Nov 9: "way more insightful"): when she is after ovulation and
  //     her sleep is shorter or her resting heart rate is up, say that these often go together in
  //     this part of the cycle, from studies ayna read (not a diagnosis, not a cause for her).
  //     Shilaih 2017 (Sci Rep, 91 women, 274 cycles, wrist sensor during sleep): mid-luteal pulse
  //     about 1.8 bpm above the fertile window and 3.8 bpm above the period. Sleep review (PubMed
  //     25688329): women often report poorer sleep in the premenstrual week.
  if (pc?.phase?.id === 'luteal') {
    const shortSleep = Boolean(sl && /less than usual/.test(sl.title || ''));
    const hrUp = usedSignals.has(BASELINE_SIGNALS.find((x) => x.metric === 'resting_hr_bpm')?.title) && dataCards.some((c) => c.topic === 'resting_hr_bpm');
    if (shortSleep || hrUp) {
      const both = shortSleep && hrUp;
      const what = both ? 'less sleep, higher heart rate' : shortSleep ? 'less sleep than usual' : 'higher heart rate';
      const SRC = {
        hr: { label: 'Shilaih et al. 2017, Scientific Reports (91 women, wrist sensor during sleep)', url: 'https://pubmed.ncbi.nlm.nih.gov/28465583/' },
        sleep: { label: 'Sleep and women\u2019s health (review, PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/25688329/' },
      };
      add({
        key: `together:luteal:${today}`, category: 'pattern', kind: 'together', kicker: 'Putting it together',
        title: `Day ${pc.cycleDay}: ${what}. Common before a period.`,
        links: [{ k: 'Cycle', v: `Day ${pc.cycleDay}, after ovulation` }, ...(shortSleep ? [{ k: 'Sleep', v: 'Below your usual' }] : []), ...(hrUp ? [{ k: 'Heart', v: 'Above your usual' }] : [])],
        body: [hrUp ? 'In a study of 91 women, resting pulse during sleep ran about 2 to 4 beats a minute higher after ovulation.' : null,
          shortSleep ? 'Many women sleep worse in the week before a period.' : null].filter(Boolean).join(' '),
        canDo: 'Log how you feel today. If it repeats next cycle, ayna will show you the pattern.',
        basisLine: 'From your own data and published studies. A pattern, not a diagnosis.',
        sources: [...(hrUp ? [SRC.hr] : []), ...(shortSleep ? [SRC.sleep] : [])],
        ask: 'Why do sleep and heart rate change before a period?',
        followUps: ['Why do sleep and heart rate change before a period?'],
      });
    }
  }
  for (const c of dataCards.slice(0, RUNDOWN_RULES.maxDataCards)) add(c);
  for (const c of dataCards.slice(RUNDOWN_RULES.maxDataCards)) skipped.push({ key: c.key, why: 'data_cap' });

  // Yesterday's own check-in, when it was clearly off her usual.
  for (const field of ['pain', 'pms', 'sleep', 'mood']) {
    const lc = logChange(log, field, today);
    if (!lc) continue;
    add({
      key: `change:log:${field}:${today}`, category: 'change', topic: field, kind: 'text', kicker: 'From your check-ins',
      title: `Yesterday your ${LOG_NAME[field]} was ${lc.word}.`,
      changed: `Usually it is closer to ${lc.usualWord}, from your last check-ins.`,
      canDo: (log?.[today]?.[field] == null) ? 'Check in today so ayna can see whether it continues.' : null,
      basisLine: 'From what you logged. A change, not a diagnosis.',
      followUps: [field === 'sleep' || field === 'mood' ? 'What can I do about my energy today?' : `What can help with ${LOG_NAME[field]} today?`],
      explain: { kind: 'log', field: LOG_NAME[field], word: lc.word, usual: lc.usualWord },
    });
  }
  // Routine progress: something she is trying, not yet due.
  const RT_LABEL = { heat: 'heat', movement: 'gentle movement', sleep_routine: 'a steady sleep routine', tracking: 'tracking', nsaid_pain_relief: 'pain relievers', acetaminophen_pain_relief: 'acetaminophen' };
  const active = (input.tries || []).filter((tr) => tr && !tr.outcome && tr.startedDay && tr.horizonDays && (tr.status === 'pending' || daysBetweenDays(tr.startedDay, today) < tr.horizonDays));
  const tr = active.sort((a, b) => (a.startedDay < b.startedDay ? 1 : -1))[0];
  if (tr) {
    const dayN = daysBetweenDays(tr.startedDay, today) + 1;
    const due = addDays(tr.startedDay, tr.horizonDays);
    const name = input.labels?.[tr.ref] || RT_LABEL[tr.ref] || 'what you started';
    add({
      key: `goal:progress:${tr.id}`, category: 'goal', kind: 'text', kicker: 'Your routine',
      title: `Day ${dayN} of trying ${name}.`,
      changed: `ayna will ask how it went on ${new Date(`${due}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.`,
      canDo: 'Keep going, and log how you feel so the answer is clearer.',
      followUps: ['Does this change my routine?'],
      signature: String(dayN),
    });
  }

  // Her day plan (founder brief Nov 15: the rundown syncs with her routine). Only what she added:
  // counts, the next step, and how she said she felt after an activity yesterday.
  const plan = input.plan;
  // Dec 27 ayna sync: her day as Morning / Afternoon / Night, with this week's % and one nudge (routine.js).
  const routine = input.routine;
  if (routine && routine.total > 0) {
    add({
      key: `routine:${today}`, category: 'goal', kind: 'routine', kicker: 'Your day',
      title: routine.done >= routine.total ? 'All done today' : `${routine.done} of ${routine.total} done`,
      routine,
      basisLine: 'From the routine you set up. Tap a step to tick it off.',
      signature: `${routine.total}:${routine.done}`,
    });
  } else if (plan && plan.total > 0) {
    const left = plan.total - plan.done - plan.skipped;
    const y = input.planYesterday;
    const felt = (y?.feels || [])[0];
    const yLine = y && y.total > 0 ? `Yesterday: ${y.done} of ${y.total} done${y.missed ? `, ${y.missed} not logged` : ''}.` : null;
    add({
      key: `plan:today:${today}`, category: 'goal', kind: 'text', kicker: 'Your plan today',
      title: left > 0 ? `${plan.done} of ${plan.total} done on your plan` : 'Today\u2019s plan: all done',
      changed: [plan.next ? `Next: ${plan.next.title}${plan.next.time ? ` at ${plan.next.time}` : ''}.` : null, yLine].filter(Boolean).join(' ') || null,
      canDo: felt ? `You said you felt ${felt.feel} after ${felt.title.toLowerCase()} yesterday.` : 'Tick things off on your Routine tab.',
      signature: `${plan.total}:${plan.done}:${plan.skipped}`,
    });
  } else if (input.canPlan) {
    // Dec 27 ayna sync (Puloma: "it literally tells you ... in the morning ... in the afternoon ... at night"): with
    // nothing set up yet, her day is still a page, with the way to set it up.
    add({ key: `routine:empty:${today}`, category: 'goal', kind: 'routine_empty', kicker: 'Your day', title: 'Plan your morning, afternoon and night.', body: 'Pick a few things for each. ayna ticks off a walk from your steps.' });
  }

  // 4. Current symptoms: one micro check-in for her top need, if today is not logged for it.
  const todays = log?.[today] || {};
  // Dec 16 (founder: "fix all the pain stuff", "don't show things that aren't relevant"): ask about period pain
  // only around her period, and PMS only in the days before it, when ayna can place her in her cycle.
  // MSD Manual (PMS, reviewed Jun 2026): dysmenorrhea comes "when menses begins", and PMS symptoms "typically
  // start during the 5 days before menses". womenshealth.gov (PMS): diagnosed when symptoms "happen in the five
  // days before your period". So pain: 2 days before to day 4; PMS: the 6 days before, not while bleeding.
  // With no cycle estimate yet, the question stays (it is how the log learns).
  // The same estimate the cycle card shows (it also reads health-app periods), then the log's own.
  const posNow = (pc?.cycleDay && pc?.avgLength ? { cycleDay: pc.cycleDay, daysToNext: pc.avgLength - pc.cycleDay + 1 } : null) || cyclePosition(log, today);
  const bleedingNow = ['light', 'medium', 'heavy', 'spotting'].includes(todays.flow);
  // Dec 28 (Ameera: "every day it asks me about my PMS when I'm on my period"): on a period day the period card
  // has no cycle day, so the old check fell through to "no estimate, ask anyway". Now a period day (logged or
  // estimated) counts as bleeding, and PMS is only asked inside its window, never without an estimate.
  const periodNow = bleedingNow || onPeriod || pc?.explain?.state === 'on';
  const inWindow = (n) => {
    if (n === 'period_pain') return periodNow || !posNow || posNow.cycleDay <= 4 || posNow.daysToNext <= 2;
    if (n === 'pms') return !periodNow && Boolean(posNow) && posNow.cycleDay > 5 && posNow.daysToNext <= 6;
    return true;
  };
  const checkNeed = needs.find((n) => CHECKIN_BY_NEED[n] && todays[CHECKIN_BY_NEED[n].field] == null && inWindow(n));
  // Her own question first (Dec 28: "it should ask you specific questions"): the symptom she logs most on these
  // cycle days, worded for her. PMS is still never asked on a period day.
  const mine = pb?.personal.find((m) => todays[m.field] == null && FIELD_OPTIONS[m.field] && !(m.field === 'pms' && periodNow));
  // Jan 1 (Ameera: "when you log something the page shouldn't go away ... it should just have the answer you clicked
  // and you can click change answer"): what she already answered today stays in the rundown as an answered page
  // (her answer on it, changeable), ahead of the next question. Two at most, so it never becomes a form.
  const answeredFields = new Set();
  const addAnswered = (field, extra) => {
    if (answeredFields.size >= 2 || answeredFields.has(field) || todays[field] == null || !FIELD_OPTIONS[field] || !FIELD_OPTIONS[field].values.includes(todays[field])) return;
    answeredFields.add(field);
    add({ key: `checkin:${field}:${today}`, category: 'symptom', topic: field, kind: 'checkin', kicker: 'Check-in', field, options: FIELD_OPTIONS[field], value: todays[field], ...extra });
  };
  if (input.hasProfile) {
    (pb?.personal || []).forEach((m) => { if (!(m.field === 'pms' && periodNow)) addAnswered(m.field, { title: m.ask, symptom: m.id }); });
    needs.forEach((n) => { const c = CHECKIN_BY_NEED[n]; if (c && inWindow(n)) addAnswered(c.field, { title: c.title }); });
    ROTATE_CHECKINS.forEach((f) => addAnswered(f, { title: CHECKIN_TITLES[f] }));
  }
  if (mine) {
    add({ key: `checkin:${mine.field}:${today}`, category: 'symptom', topic: mine.field, kind: 'checkin', kicker: 'Check-in', title: mine.ask, field: mine.field, options: FIELD_OPTIONS[mine.field], symptom: mine.id, body: `You logged ${mine.label.toLowerCase()} around day ${pb.cycleDay} in ${mine.hits} of your last ${pb.logged} cycles.` });
  } else if (checkNeed) {
    const c = CHECKIN_BY_NEED[checkNeed];
    add({ key: `checkin:${c.field}:${today}`, category: 'symptom', kind: 'checkin', kicker: 'Check-in', title: c.title, field: c.field, options: FIELD_OPTIONS[c.field] });
  } else if (input.hasProfile) {
    // Nothing from her goals fits today: one everyday question, rotating sleep, mood and energy by day so it isn't
    // the same one every morning (Dec 28: "it's the same every day"). Skips anything she already logged today.
    const k0 = Math.floor(Date.parse(`${today}T12:00:00Z`) / 864e5) % ROTATE_CHECKINS.length;
    const pick = [...ROTATE_CHECKINS.slice(k0), ...ROTATE_CHECKINS.slice(0, k0)].find((f) => todays[f] == null);
    if (pick) add({ key: `checkin:${pick}:${today}`, category: 'symptom', topic: pick, kind: 'checkin', kicker: 'Check-in', title: CHECKIN_TITLES[pick], field: pick, options: FIELD_OPTIONS[pick] });
  }

  // 4b. Last night without a watch (Dec 29, Ameera: "what happened to log your sleep and logging in the beginning"):
  //     when no device or typed entry covers last night, the sleep log is always one of the first pages, next to
  //     her symptom check-in. Once she types it, the Last night card takes over.
  //     Dec 31 huddle (Puloma: "once you complete it, you can't go back to it ... I would want to go back to this
  //     page"): when last night is one she typed herself, the page stays, with her times in it, so she can change it.
  if ((!sl || input.sleepTyped) && input.hasProfile && !cards.some((c) => c.kind === 'checkin' && c.field === 'sleep')) {
    add({ key: `checkin:sleep:${today}`, category: 'symptom', topic: 'sleep', kind: 'checkin', kicker: 'Check-in', title: 'How\u2019d you sleep?', field: 'sleep', options: FIELD_OPTIONS.sleep, sleepLog: true });
  }

  // 5. Patterns: cycle context when she is about to enter a window where a
  //    pattern usually shows; otherwise the pattern insights decide() chose.
  const pos = cyclePosition(log, today);
  const usedPatterns = new Set();
  for (const p of patterns) {
    if (!p?.id || p.direction !== 'harder') continue;
    const m = PATTERN_METRICS[p.metric];
    if (!m || !pos) continue;
    const soon = p.window === 'premenstrual' ? pos.daysToNext >= 1 && pos.daysToNext <= 4 : p.window === 'menstrual' ? pos.daysToNext <= 1 || pos.cycleDay <= 2 : false;
    if (!soon) continue;
    usedPatterns.add(p.id);
    const when = p.window === 'premenstrual' ? 'the days before your period' : 'the first days of your period';
    add({
      key: `pattern:${p.id}`, category: 'pattern', kind: 'text', kicker: 'Your cycle',
      title: `You may be coming up to ${when}, when your ${m.label.toLowerCase()} has usually been ${m.words.harder}.`,
      body: p.text,
      basisLine: `Based on your cycle tracking and check-ins, in ${p.basis.cycles} of your last ${p.basis.of} cycles. A pattern, not a prediction.`,
      ask: `Why might my ${m.label.toLowerCase()} change before my period?`,
      followUps: [`Why might my ${m.label.toLowerCase()} change before my period?`],
      signature: `${p.basis.cycles}/${p.basis.of}`,
    });
  }
  for (const it of decision.items || []) {
    if (it.type !== 'insight' || usedPatterns.has(it.basis?.patternId)) continue;
    add({ key: it.id, category: 'pattern', kind: 'text', kicker: 'A pattern in your logs', title: it.title, body: it.body, basisLine: it.reason, ask: 'What could explain this pattern?', signature: it.signature });
  }

  // 6. Education: one Library read for her most pressing need.
  const eduNeed = needs.find((n) => EDUCATION_BY_NEED[n]);
  if (reads && eduNeed && READ_SUMMARIES[EDUCATION_BY_NEED[eduNeed]]) {
    const id = EDUCATION_BY_NEED[eduNeed];
    add({ key: `education:${id}`, category: 'education', kind: 'read', kicker: 'Something to know', title: READ_SUMMARIES[id].title, body: READ_SUMMARIES[id].teaser, readId: id });
  }

  // 7. Today's pick (founder, Nov 9: "every day it should recommend you at least one new product and
  //    it HAS to be based on your health data"). One product a day, after any care card:
  //    a) what her data says today (pain, period, sleep, mood, PMS, the days before her period) picks
  //       the need; b) then the needs ayna is tracking; c) then the goals she picked. Within that, a
  //       product she hasn't been shown in 30 days, strongest match first. Only products the one
  //       engine scored for her (safety holds, medicines, her ecosystem and "not for me" are already
  //       out, src/components/rundown/Rundown.jsx). Never filler: no match, no card.
  {
    const signals = todaySignals({ log, healthRows, today, answer, quiet, pos: cyclePosition(log, today) });
    const wanted = new Set(needs.flatMap((n) => WEDGE_TO_INTAKE_NEED[n] || []));
    const goals = input.needLabels || {};
    const seenDays = (m) => shownOn(memory, `match:${m.product?.id}`, today, 30);
    // Nov 16: the rundown only puts forward real recommendations (50%+, the same bar as the shelves).
    const usable = matches.filter((m) => m?.product?.id && m.percent >= RUNDOWN_RULES.matchMinPercent);
    const order = (list) => [...list].sort((a, b) => (seenDays(a) > 0) - (seenDays(b) > 0) || (b.percent >= RUNDOWN_RULES.matchMinPercent) - (a.percent >= RUNDOWN_RULES.matchMinPercent) || (a.needSignal === 'weak') - (b.needSignal === 'weak') || b.percent - a.percent || seenDays(a) - seenDays(b));
    // Nov 11 audit (a hot-flash wristband came up "For your sleep" for someone with no hot flashes):
    // menopause-symptom products (vasomotor.*) come up only when she has that need or goal.
    const fitsHer = (m) => !/^vasomotor\./.test(m.needId || '') || wanted.has(m.needId) || Boolean(goals[m.needId]);
    let pick = null;
    let because = null;
    for (const sig of signals) {
      const hit = order(usable.filter((m) => sig.needs.includes(m.needId) && fitsHer(m) && m.needSignal !== 'weak'))[0];
      if (hit) { pick = hit; because = sig; break; }
    }
    if (!pick) pick = order(usable.filter((m) => wanted.has(m.needId)))[0] || order(usable.filter((m) => goals[m.needId] && m.needSignal !== 'weak'))[0] || order(usable.filter((m) => m.percent >= RUNDOWN_RULES.matchMinPercent && fitsHer(m)))[0] || null;
    if (pick) {
      const title = because ? `For ${because.words}` : matchTitle(pick, decision?.debug?.needs || {}, goals);
      // Nov 16 (founder): "Show another" swaps in the next best for the same need (then any strong match), never a removed card.
      const others = order(usable.filter((m) => m.product.id !== pick.product.id && fitsHer(m) && m.needSignal !== 'weak'));
      const alternates = [...others.filter((m) => m.needId === pick.needId), ...others.filter((m) => m.needId !== pick.needId && m.percent >= RUNDOWN_RULES.matchMinPercent)].slice(0, 4);
      add({ key: `match:${pick.product.id}`, category: 'match', kind: 'match', kicker: seenDays(pick) > 0 ? 'Today\u2019s pick' : 'New for you today', title, because: because?.reason || null, match: pick, alternates, followUps: [`Why is ${pick.product.name} my match?`] });
    }
  }

  // 7b. Goes with what she owns (src/matching/complements.js): one a day, never next to care.
  if (!hasCare) {
    const cp = (input.complements || []).find((c) => c?.product?.id && shownOn(memory, `complement:${c.product.id}`, today, 1) === 0) || (input.complements || [])[0];
    if (cp?.product?.id) add({ key: `complement:${cp.product.id}`, category: 'complement', kind: 'complement', kicker: 'New for your ecosystem', title: `Goes with your ${cp.parent.name}`, product: cp.product, parent: cp.parent, line: cp.line, note: cp.note, sources: cp.sources || [], followUps: [`Do I need the ${cp.product.name}?`] });
  }

  // 8. Saved: something she saved at least a few days ago.
  const oldSaved = saved.filter((p) => p?.id && (!p.savedAt || daysBetweenDays(String(p.savedAt).slice(0, 10), today) >= RUNDOWN_RULES.savedMinDays));
  const savedPick = oldSaved.find((p) => shownOn(memory, `saved:${p.id}`, today, 7) === 0);
  if (savedPick) add({ key: `saved:${savedPick.id}`, category: 'saved', kind: 'saved', kicker: 'You saved this', title: 'Still thinking about this?', product: savedPick });

  // 9. Community: only real items handed in (the app passes real public posts
  //    for her topics and the people she follows; nothing when there are none).
  // Focus group, Nov 16 (Alyssa: sleep, movement, an eye mask, then "how did we get to periods?"): the community
  // card follows what this rundown is about. When her data cards are about sleep, a sleep post; when nothing in
  // Community matches what she's seeing today, no community card (it read as a jump).
  const fresh = community.filter((c) => c?.id && c?.title && shownOn(memory, `community:${c.id}`, today, 30) === 0);
  const focus = cards.filter((c) => ['data', 'change'].includes(c.category)).map((c) => String(c.topic || c.field || c.title || '')).join(' ').toLowerCase();
  const TOPIC_WORDS = [
    [/sleep|rest|tired|insomnia/, /sleep|insomnia|tired|rest|night|nap|melatonin|eye mask/],
    [/step|activity|move|exercise|walk/, /walk|move|exercise|steps|workout|activity|gym|yoga/],
    [/heart|hrv|stress|recovery/, /stress|anxiety|heart|calm|recovery|burnout/],
    [/cycle|period|flow|cramp|luteal|pms/, /period|cycle|cramp|pms|flow|luteal/],
    [/mood|anx/, /mood|anxiety|stress|calm/],
    [/skin|acne/, /skin|acne|breakout/],
  ];
  const relevant = (c) => { const t = `${c.topic || ''} ${c.title || ''}`.toLowerCase(); return TOPIC_WORDS.some(([want, has]) => want.test(focus) && has.test(t)); };
  const cm = focus.trim() ? fresh.find(relevant) || null : fresh[0] || null;
  if (cm) {
    const title = cm.isNew ? (cm.topic ? `New in ${cm.topic}` : 'New in Community') : cm.count ? `${cm.count} people are talking about this` : 'People are talking about this';
    add({ key: `community:${cm.id}`, category: 'community', kind: 'community', kicker: cm.isNew ? 'New in Community' : 'Community', title, body: cm.title, communityItem: cm, footnote: 'Experiences differ. The same symptom can have different causes.' });
  }

  // 9b. Free product (Update #2, Dec 27; app design research Dec 16: "free-product progress as a Rundown card").
  //     Only from the campaign's real status (utils/freeProductSteps.js), handed in by Rundown.jsx. Ready to pick:
  //     every day until she picks it. In progress: at most once every 3 days, every day in the last 3 days.
  //     Never when the campaign is off, she isn't signed in, or she already claimed. "Not useful" hides it.
  if (reward?.state === 'ready') {
    const readyEnds = reward.endsAt ? daysBetweenDays(today, endDayOf(reward.endsAt)) : null;
    add({ key: 'reward:ready', category: 'reward', kind: 'reward', kicker: 'Free product', title: 'Your free product is ready', body: 'You earned every badge. Pick yours in a few taps.', cta: 'Pick it', reward, endsIn: readyEnds });
  } else if (reward?.state === 'progress' && reward.total > 0) {
    const endsIn = reward.endsAt ? daysBetweenDays(today, endDayOf(reward.endsAt)) : null;
    const ending = endsIn != null && endsIn >= 0 && endsIn <= RUNDOWN_RULES.rewardEndingDays;
    if (ending || shownOn(memory, 'reward:progress', today, RUNDOWN_RULES.rewardEveryDays - 1) === 0) {
      const left = reward.total - reward.done;
      add({
        key: 'reward:progress', category: 'reward', kind: 'reward', kicker: 'Free product',
        title: left === 1 ? 'One badge left for your free product' : 'Your free product is getting closer',
        body: [nextStepLine(reward.next), ending ? (endsIn === 0 ? 'It ends today.' : `It ends in ${endsIn} ${endsIn === 1 ? 'day' : 'days'}.`) : ''].filter(Boolean).join(' '),
        cta: 'Keep going', reward, endsIn,
      });
    }
  }

  // 10. Extra: a plain count of her own check-ins this week.
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, -i)).filter((d) => log?.[d] && Object.keys(FIELD_OPTIONS).concat('flow', 'skin').some((f) => log[d][f] != null));
  if (days.length >= RUNDOWN_RULES.winMinDays) add({ key: `win:checkins:${today}`, category: 'win', kind: 'stat', kicker: 'Your week', title: `You checked in ${days.length} ${days.length === 1 ? 'day' : 'days'} this week.`, body: 'Each one makes your patterns clearer.' });

  // Relevance memory: Not useful, rotation, repeat limits. Never for safety.
  const kept = [];
  for (const c of cards) {
    if (c.protected) { kept.push(c); continue; }
    const s = suppressed(memory, c, today);
    if (s) { skipped.push({ key: c.key, why: s }); continue; }
    if (RUNDOWN_RULES.rotateCategories.includes(c.category) && categoryShownYesterday(memory, c.category, today)) { skipped.push({ key: c.key, why: 'rotated' }); continue; }
    if (c.key.startsWith('goal:progress:') && shownOn(memory, c.key, today, 2) > 0) { skipped.push({ key: c.key, why: 'rotated' }); continue; }
    if (c.category === 'pattern' && shownOn(memory, c.key, today, RUNDOWN_RULES.patternRepeatDays) >= 2 && memory?.signatures?.[c.key] === c.signature) { skipped.push({ key: c.key, why: 'repeated' }); continue; }
    kept.push(c);
  }
  kept.sort((a, b) => CATEGORY_RANK[a.category] - CATEGORY_RANK[b.category]);
  // The free-product card never makes a rundown on its own (Update #2): with nothing else today, no rundown.
  if (kept.length && kept.every((c) => c.category === 'reward')) { for (const c of kept) skipped.push({ key: c.key, why: 'alone' }); kept.length = 0; }
  // One card per topic among her data and "what changed" cards (no two sleep cards).
  for (let k = kept.length - 1; k >= 0; k -= 1) {
    const c = kept[k];
    if (!['change', 'data'].includes(c.category) || !c.topic) continue;
    if (kept.slice(0, k).some((x) => ['change', 'data'].includes(x.category) && sameTopic(x.topic, c.topic))) { skipped.push({ key: c.key, why: 'same_topic' }); kept.splice(k, 1); }
  }
  // The one-tap check-in (one at most). Nov 9 it went last; Nov 11 it moved to the front (below).
  // Dec 29: up to two, the sleep log first (it's the morning question), then her symptom check-in.
  // Jan 1: plus what she already answered today (two at most), which stay as answered pages.
  const allCheckins = kept.filter((c) => c.kind === 'checkin');
  const checkins = [...allCheckins.filter((c) => c.sleepLog).slice(0, 1), ...allCheckins.filter((c) => !c.sleepLog && c.value != null).slice(0, 2), ...allCheckins.filter((c) => !c.sleepLog && c.value == null).slice(0, 1)];
  const body = kept.filter((c) => c.kind !== 'checkin');
  const protectedCards = body.filter((c) => c.protected);
  // Focus group, Nov 11 (Zoleka, and the founders' follow-up): the one-tap check-in is the first page
  // after the opening, so she never has to look for it. It counts toward the five.
  // Nov 16 (founder: "No daily fact"): the daily fact always shows, after the five, before the end.
  const factSlot = protectedCards.length || body.length || checkins.length ? 1 : 0;
  // The sleep log is extra: it never pushes out her cycle card or anything else (Dec 29: her period page dropped out).
  const room = Math.max(0, RUNDOWN_RULES.maxContentCards - protectedCards.length - Math.min(checkins.length, 1));
  const pool = body.filter((c) => !c.protected);
  const rest = pool.slice(0, room);
  // The daily pick always makes the cut (a shorter rundown still ends on something to try).
  const pick = pool.find((c) => c.category === 'match');
  if (pick && room > 0 && !rest.includes(pick)) rest.splice(rest.length - 1, 1, pick);
  // Dec 27 ayna sync ("the routine is the thing that keeps me coming back"): her day always makes the cut too,
  // in place of the last card that isn't the pick.
  const day = pool.find((c) => c.kind === 'routine' || c.kind === 'routine_empty');
  if (day && room > 1 && !rest.includes(day)) {
    let k = rest.length - 1;
    while (k >= 0 && rest[k] === pick) k -= 1;
    if (k >= 0) rest.splice(k, 1, day); else rest.push(day);
    rest.sort((x, y) => CATEGORY_RANK[x.category] - CATEGORY_RANK[y.category]);
  }
  // Founder, Nov 11: a daily ayna fact, near the end; it never takes a content slot (and always shows).
  const fact = factFor(today, { noCycle: Boolean(input.pregnant || input.postCycle) });
  const factCard = { key: `fact:${fact.id}:${today}`, category: 'frame', kind: 'text', kicker: 'Daily health fact', title: fact.text, sources: [fact.source], basisLine: `From ${fact.source.label}.` };
  // Focus group, Nov 11 (10 pages was too long): the whole rundown is at most opening + 5 + the end.
  const main = [...protectedCards, ...rest];
  // Dec 27 ayna sync ("community needs people to start posting ... in the daily rundown we can encourage people to
  // post more ... have a prompt and have them type it ... and just post it") and iOS Update #2 ("prompts and u can
  // type and post directly"): every day, if she can post, a "Your turn" page near the end. The ideas to start with
  // come from her own day (her cycle day, what she has logged before around now, her routine).
  const cyc = content0Cycle(main);
  const usual = (pb?.personal || [])[0];
  const routineNext = (routine?.blocks || []).flatMap((b) => b.items || []).find((i) => i.state !== 'done' && i.type === 'activity');
  const prompts = [
    cyc ? `Day ${cyc} and I feel` : 'Today I feel',
    usual?.label ? `What helps my ${String(usual.label).toLowerCase()}:` : 'Something that\u2019s helping me:',
    // Dec 31 huddle (Puloma: "here's one of the products that you've been using in your routine, like a suggested prompt").
    input.myProduct ? `A product I\u2019m using: ${String(input.myProduct).split(/\s+/).slice(0, 3).join(' ')}.` : routineNext?.title ? `On my list today: ${String(routineNext.title).toLowerCase()}.` : 'A question for everyone:',
  ];
  const postCard = input.canPost
    ? { key: `post:${today}`, category: 'frame', kind: 'post', kicker: 'Community', title: cyc ? `Your turn: how\u2019s day ${cyc} going?` : 'Your turn: how\u2019s today going?', body: 'This posts to the ayna Community, where other members can read it.', prompts }
    : null;
  // Dec 28: "What you might feel" (personal, and it teaches) takes the daily fact's slot, right after her cycle card.
  const extras = factSlot ? [feel ? null : factCard, postCard].filter(Boolean) : [];
  const ordered = main.filter((c) => c.category !== 'safety');
  if (feel && factSlot) { const k = ordered.findIndex((c) => c === pc); ordered.splice(k >= 0 ? k + 1 : 0, 0, feel); }
  const content = [...protectedCards.filter((c) => c.category === 'safety'), ...checkins, ...ordered, ...extras];
  if (!content.length) return { cards: [], skipped };
  // Dec 27 sync (Eliz: a sleep log that works without a watch) + the Dec 28 mockup: when no device recorded last
  // night, the sleep check-in also takes bedtime and wake-up time.
  for (const c of content) if (c.kind === 'checkin' && c.field === 'sleep' && (!sl || input.sleepTyped)) { c.sleepLog = true; c.title = 'How\u2019d you sleep?'; }
  const opening = { key: `opening:${today}`, category: 'frame', kind: 'opening', kicker: 'Your daily rundown', title: `Your ${weekday(today)} rundown` };
  // End of the rundown: Ask follow-ups about the cards she just saw (max 3).
  const followUps = [];
  for (const c of content) for (const q of c.followUps || []) if (!followUps.some((f) => f.question === q) && followUps.length < 3) followUps.push({ question: q, cardKey: c.key });
  // Dec 27 ayna sync: the end shows how her routine went this week and a reason to come back tomorrow.
  const next = [...content, ...main].find((c) => c.kind === 'cycle' && c.explain?.daysToNext != null)?.explain?.daysToNext;
  const tomorrow = next === 1 ? 'Tomorrow: your period may start.' : next === 2 ? 'Your period may start in about 2 days.' : null;
  const closing = {
    key: `closing:${today}`, category: 'frame', kind: 'closing', kicker: 'Done', title: 'See you tomorrow.',
    // The week's % is the end card's giant number (RundownArt ClosingArt); the body is the reason to come back.
    body: tomorrow || 'Come back tomorrow for a new one.',
    weekPct: routine?.weekPct ?? null, monthPct: routine?.monthPct ?? null, week: routine?.week || null, followUps,
    streak: input.streak || null,
  };
  // Dec 30: each check-in carries her last 7 days of that answer (from her own log), so the page shows her week, not
  // an empty space. Only what she logged; a day with no answer stays empty.
  for (const c of content) {
    if (c.kind !== 'checkin' || !c.field || !c.options) continue;
    const max = Math.max(...c.options.values);
    c.week = Array.from({ length: 7 }, (_, k) => {
      const day = addDaysKey(today, k - 6);
      const v = log?.[day]?.[c.field];
      const at = v == null ? -1 : c.options.values.indexOf(v);
      return { day, level: at < 0 ? null : max > 0 ? v / max : 0, label: at < 0 ? null : c.options.labels[at] };
    });
  }
  return { cards: [opening, ...content, closing], skipped };
}
