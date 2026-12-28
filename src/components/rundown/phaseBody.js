/**
 * Her body in this part of her cycle, from her own logs (Dec 28, Ameera: "what symptoms you could experience, based
 * on your answers ... really personalized ... it's the same every day"). Pure.
 *
 * For each of her last 6 earlier cycles, it looks at the same cycle days as today (2 days either side) and counts
 * which symptoms she logged there. Something she logged in 2 or more of those cycles is "hers". Then it adds what is
 * common in her phase from .gov pages, so even without much history the card teaches something real.
 */
import { addDays, daysBetweenDays } from '../../health/dailyLog.js';

export const PHASE_BODY_RULES = { window: 2, maxCycles: 6, minHits: 2, minLogged: 2 };

// What a logged day can show. `ask` is the check-in headline when it's hers (short: the reason goes under it).
export const SYMPTOMS = [
  // Pain is only "cramps" when she said so (Dec 27 sync: pain was being treated as cramps by default).
  { id: 'cramps', label: 'Cramps', ask: 'Cramps again today?', field: 'pain', test: (e) => e.pain >= 1 && e.pain_where === 'cramps' },
  { id: 'pain', label: 'Pain', ask: 'Any pain today?', field: 'pain', test: (e) => e.pain >= 1 && !e.pain_where },
  { id: 'back', label: 'Lower back pain', ask: 'Lower back pain again today?', field: 'pain', test: (e) => e.pain >= 1 && e.pain_where === 'back' },
  { id: 'head', label: 'Headaches', ask: 'Headache again today?', field: 'pain', test: (e) => e.pain >= 1 && e.pain_where === 'head' },
  { id: 'pelvic', label: 'Pelvic pain', ask: 'Pelvic pain again today?', field: 'pain', test: (e) => e.pain >= 1 && e.pain_where === 'pelvic' },
  { id: 'breast', label: 'Sore breasts', ask: 'Sore breasts again today?', field: 'pain', test: (e) => e.pain >= 1 && e.pain_where === 'breast' },
  { id: 'pms', label: 'PMS', ask: 'PMS again today?', field: 'pms', test: (e) => e.pms >= 1 },
  { id: 'sleep', label: 'Rough sleep', ask: 'How did you sleep?', field: 'sleep', test: (e) => e.sleep === 1 },
  { id: 'mood', label: 'Low mood', ask: 'How’s your mood?', field: 'mood', test: (e) => e.mood === 1 },
  { id: 'energy', label: 'Low energy', ask: 'How’s your energy?', field: 'energy', test: (e) => e.energy === 1 },
  { id: 'skin', label: 'Skin flare-ups', ask: 'How’s your skin?', field: 'skin', test: (e) => e.skin === 1 },
  { id: 'hair', label: 'Hair shedding', ask: 'How’s your hair?', field: 'hair', test: (e) => e.hair === 1 },
];

const WH_CYCLE = { label: 'womenshealth.gov: Your menstrual cycle', url: 'https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle' };
const CC_CYCLE = { label: 'Cleveland Clinic: Menstrual cycle', url: 'https://my.clevelandclinic.org/health/articles/10132-menstrual-cycle' };
const WH_PMS = { label: 'womenshealth.gov: Premenstrual syndrome (PMS)', url: 'https://womenshealth.gov/menstrual-cycle/premenstrual-syndrome' };

/**
 * Common in each phase, only what the pages say (read Dec 28): Cleveland Clinic, of a period: "The most common
 * symptom is cramps." womenshealth.gov lists PMS symptoms to track (cramping, headaches, moodiness, bloating, breast
 * tenderness), and PMS shows up "a week or two before" a period. Around ovulation: discharge "becomes more slippery
 * and clear", and "Some women feel minor cramping on one side". The follicular phase has none stated, so none here.
 */
export function commonFor(phaseId, daysToNext) {
  if (phaseId === 'period') return { items: ['Cramps'], sources: [CC_CYCLE] };
  if (phaseId === 'ovulation') return { items: ['Slippery, clear discharge', 'Mild cramping on one side'], sources: [WH_CYCLE] };
  if (phaseId === 'luteal' && daysToNext != null && daysToNext <= 14) return { items: ['Bloating', 'Sore breasts', 'Moodiness', 'Headaches', 'Cramping'], sources: [WH_PMS, WH_CYCLE] };
  return { items: [], sources: [] };
}

/** @returns {{ cycleDay, logged, personal: Array<{ id, label, ask, field, hits }> } | null} */
export function phaseBody({ log = {}, periods = [], today }) {
  if (!today || periods.length < 2) return null;
  const cur = periods.at(-1);
  const cycleDay = daysBetweenDays(cur.start, today) + 1;
  if (!(cycleDay >= 1)) return null;
  const past = periods.slice(0, -1).slice(-PHASE_BODY_RULES.maxCycles);
  const hits = Object.fromEntries(SYMPTOMS.map((s) => [s.id, 0]));
  let logged = 0;
  past.forEach((p, k) => {
    const next = (past[k + 1] || cur).start;
    const center = addDays(p.start, cycleDay - 1);
    const days = [];
    for (let d = -PHASE_BODY_RULES.window; d <= PHASE_BODY_RULES.window; d += 1) {
      const day = addDays(center, d);
      if (day >= p.start && day < next) days.push(day);
    }
    const entries = days.map((d) => log?.[d]).filter((e) => e && typeof e === 'object');
    if (!entries.length) return;
    logged += 1;
    for (const s of SYMPTOMS) if (entries.some((e) => s.test(e))) hits[s.id] += 1;
  });
  const personal = logged >= PHASE_BODY_RULES.minLogged
    ? SYMPTOMS.filter((s) => hits[s.id] >= PHASE_BODY_RULES.minHits).map((s) => ({ id: s.id, label: s.label, ask: s.ask, field: s.field, hits: hits[s.id] })).sort((a, b) => b.hits - a.hits)
    : [];
  return { cycleDay, logged, personal };
}
