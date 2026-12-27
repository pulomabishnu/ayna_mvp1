/**
 * Anonymous journey and retention totals from the database (Dec 27, Ameera: "make everything anonymous,
 * we need to see retention, where people are dropping off at every step").
 *
 * Every member counts here, whether or not she ever answered the analytics question, because nothing about
 * her leaves the database: the server counts members at each stage and sends PostHog only the totals.
 * No account id, email, analytics id, answer text or date of birth is sent. Two event types, one snapshot
 * per run (the run's day), so a chart reads the latest day:
 *
 *  daily_journey_funnel { day, need, stage, count }
 *    need: what she picked in the quiz as what she wants help with (a fixed list of 11 product areas,
 *    mapped to short slugs below), or 'all'. A member who picked three areas counts in each of the three.
 *    Any area with fewer than MIN_GROUP members is folded into 'other', so a total can't point to a person.
 *  daily_signup_cohort { day, signup_week, stage, count }
 *    Same stages for everyone, by the Monday of the week she made her account. Weeks with fewer than
 *    MIN_GROUP accounts are left out.
 *
 * Stages, in order (each member is in every stage she reached):
 *    account, verified, quiz_done, ecosystem_built, asked_ayna, back_week_1 (active again on days 1-7 after
 *    signing up), back_week_2 (days 8-14), back_week_4 (days 22-28), back_after_30 (day 30 or later), pro
 *    (ever had a trial, plan or free pass).
 *  "Active" = something she did that the database records: quiz saved or edited, a product added or changed,
 *  matches built, an Ask ayna chat, a review, feedback, or a sign-in (only the latest sign-in is kept).
 *  back_* only counts members old enough to have had the whole window (e.g. back_week_4 needs 28 days), and
 *  each back_* row also sends `eligible`, the number of members old enough, as the denominator.
 */

export const MIN_GROUP = 5;

export const NEED_SLUGS = {
  'Cramp and pain relief (devices, supplements, heat)': 'cramps_pain',
  'Mental health and cycle mood support': 'mood',
  'Hormone balance (supplements, lifestyle)': 'hormones',
  'Sleep and energy': 'sleep_energy',
  'Period care (pads, tampons, cups, discs, underwear)': 'period_care',
  'Sexual health and comfort (lubricants, pelvic floor)': 'sexual_health',
  'Skin and hair (hormone-related)': 'skin_hair',
  'Gut and vaginal health (probiotics, pH balance)': 'gut_vaginal',
  'Perimenopause and menopause support': 'menopause',
  'Hormonal bloating': 'bloating',
  'Telehealth and provider matching': 'telehealth',
};

export const STAGES = ['account', 'verified', 'quiz_done', 'ecosystem_built', 'asked_ayna', 'back_week_1', 'back_week_2', 'back_week_4', 'back_after_30', 'pro'];
// [first day, last day] after signup; null = open-ended.
export const BACK_WINDOWS = { back_week_1: [1, 7], back_week_2: [8, 14], back_week_4: [22, 28], back_after_30: [30, null] };

const DAY = 864e5;

/** The member's areas as slugs ('other' for anything off the list), or [] if none. */
export function needsOf(profile) {
  const list = Array.isArray(profile?.primaryConcerns) ? profile.primaryConcerns : [];
  return [...new Set(list.map((c) => NEED_SLUGS[String(c)] || 'other'))];
}

/** Monday (UTC) of the week of `iso`, as YYYY-MM-DD. */
export function mondayOf(iso) {
  const d = new Date(iso);
  const back = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back)).toISOString().slice(0, 10);
}

/**
 * One record per member: { signupAt, stages: Set, eligible: Set, needs: [] }.
 * users: [{ id, created_at, email_confirmed_at, phone_confirmed_at, last_sign_in_at, app_metadata }] (team already removed)
 * rows: { intakes: [{user_id, profile, created_at, updated_at}], ecosystems: [{user_id, in_ecosystem, created_at, updated_at}],
 *         builds: [{user_id, created_at}], aiUsage: [{user_id, action, created_at, updated_at}],
 *         reviews: [{user_id, created_at, updated_at}], feedback: [{user_id, created_at}], proIds: Set }
 */
export function memberJourneys(users = [], rows = {}, now = Date.now()) {
  const { intakes = [], ecosystems = [], builds = [], aiUsage = [], reviews = [], feedback = [], proIds = new Set() } = rows;
  const byId = new Map();
  for (const u of users) {
    const signupAt = Date.parse(u?.created_at || '');
    if (!u?.id || !Number.isFinite(signupAt)) continue;
    const verified = Boolean(u.email_confirmed_at || u.phone_confirmed_at) || ['google', 'apple'].includes(u.app_metadata?.provider);
    const m = { signupAt, stages: new Set(['account']), eligible: new Set(), needs: [], active: [] };
    if (verified) m.stages.add('verified');
    if (u.last_sign_in_at) m.active.push(Date.parse(u.last_sign_in_at));
    if (proIds.has(u.id)) m.stages.add('pro');
    byId.set(u.id, m);
  }
  const touch = (id, ...times) => { const m = byId.get(id); if (m) for (const t of times) { const v = Date.parse(t || ''); if (Number.isFinite(v)) m.active.push(v); } return m; };
  for (const r of intakes) { const m = touch(r.user_id, r.created_at, r.updated_at); if (m) { m.stages.add('quiz_done'); m.needs = needsOf(r.profile); } }
  for (const r of ecosystems) { const m = touch(r.user_id, r.created_at, r.updated_at); if (m && r.in_ecosystem) m.stages.add('ecosystem_built'); }
  for (const r of builds) touch(r.user_id, r.created_at);
  for (const r of aiUsage) { const m = touch(r.user_id, r.created_at, r.updated_at); if (m && r.action === 'chat' && Number(r.count ?? 1) > 0) m.stages.add('asked_ayna'); }
  for (const r of reviews) touch(r.user_id, r.created_at, r.updated_at);
  for (const r of feedback) touch(r.user_id, r.created_at);
  for (const m of byId.values()) {
    const ageDays = Math.floor((now - m.signupAt) / DAY);
    for (const [stage, [from, to]] of Object.entries(BACK_WINDOWS)) {
      if (ageDays < (to ?? from)) continue; // not old enough to have had the whole window
      m.eligible.add(stage);
      if (m.active.some((t) => { const d = Math.floor((t - m.signupAt) / DAY); return d >= from && (to == null || d <= to); })) m.stages.add(stage);
    }
    delete m.active;
  }
  return [...byId.values()];
}

function tally(members) {
  const counts = Object.fromEntries(STAGES.map((s) => [s, 0]));
  const eligible = Object.fromEntries(Object.keys(BACK_WINDOWS).map((s) => [s, 0]));
  for (const m of members) {
    for (const s of m.stages) counts[s] += 1;
    for (const s of m.eligible) eligible[s] += 1;
  }
  return { counts, eligible };
}

/** { need -> members[] } with small areas folded into 'other'. 'all' is everyone. */
export function groupByNeed(members, min = MIN_GROUP) {
  const raw = new Map();
  for (const m of members) for (const n of m.needs) { if (!raw.has(n)) raw.set(n, []); raw.get(n).push(m); }
  const out = new Map([['all', members]]);
  const other = new Set(raw.get('other') || []);
  for (const [n, list] of raw) {
    if (n === 'other') continue;
    if (list.length >= min) out.set(n, list); else for (const m of list) other.add(m);
  }
  if (other.size >= min) out.set('other', [...other]);
  return out;
}

/** The PostHog events for one snapshot day. `base`, `common` and `uuid` come from analytics-daily.js. */
export function cohortEvents(day, members, { base, common, uuid, min = MIN_GROUP }) {
  const events = [];
  const push = (event, key, props) => events.push({ ...base(day), event, uuid: uuid(`${event}:${day}:${key}`), properties: { ...common, day, ...props } });
  for (const [need, list] of groupByNeed(members, min)) {
    const { counts, eligible } = tally(list);
    for (const stage of STAGES) push('daily_journey_funnel', `${need}:${stage}`, { need, stage, count: counts[stage], ...(stage in eligible ? { eligible: eligible[stage] } : {}) });
  }
  const weeks = new Map();
  for (const m of members) { const w = mondayOf(m.signupAt); if (!weeks.has(w)) weeks.set(w, []); weeks.get(w).push(m); }
  for (const [week, list] of weeks) {
    if (list.length < min) continue;
    const { counts, eligible } = tally(list);
    for (const stage of STAGES) push('daily_signup_cohort', `${week}:${stage}`, { signup_week: week, stage, count: counts[stage], ...(stage in eligible ? { eligible: eligible[stage] } : {}) });
  }
  return events;
}
