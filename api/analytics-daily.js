/* global process */
/**
 * Daily totals into PostHog, so no metric depends on the analytics banner (Dec 4, founder: "once the app
 * releases we cannot lose any metrics").
 *
 * Most people never turn optional analytics on, so PostHog only sees their visits, errors and sign-ups.
 * Two numbers exist for everyone anyway, and this copies them into PostHog once a day:
 *
 *  1. journey_step_daily (api/step.js): an anonymous per-day count of each step (app opened, quiz started,
 *     quiz finished, health app connected, account created, landing buttons) per platform.
 *     Event: daily_step_total { day, step, platform, count }.
 *  2. New accounts per day from the accounts table itself (the source of truth), by sign-in method,
 *     team accounts left out. Event: daily_accounts_total { day, method, count }.
 *  3. Pro members right now (Dec 5, founder: "how many pro members, how many yearly, how many monthly,
 *     who started their free trial"), from the Pro tables (the source of truth, not the banner):
 *     daily_pro_members { day, source, plan, status, count }, one row per kind, team left out.
 *       source: app_store (Apple Production) | testflight (Apple Sandbox: TestFlight, App Review, Xcode)
 *               | website (Stripe, or an early-access purchase) | given_free (a team-given pass)
 *       plan: month | year | none;  status: paying | canceling (paid, renewal off) | free_trial | free_pass
 *     Each member is counted once (a paid plan wins over a trial). A free trial (website card trial, the app's
 *     $0 trial, or an App Store free-trial offer) counts until it ends or she cancels it, then drops out.
 *  4. Free trials started per day (pro_trials, one per account ever), by where: daily_trials_started
 *     { day, source, count }.
 *  5. Deleted accounts per day (Dec 25, PR #209), from account_deletions (filled by a trigger on auth.users,
 *     however the account was deleted). No email or id is kept there. Event: daily_accounts_deleted
 *     { day, method, count }. The Dec 23 backfill row (deletions found before the log existed) has method 'backfill'.
 *  6. Journey and retention totals by health area and by signup week (Dec 27, api/_cohortTotals.js):
 *     daily_journey_funnel { day, need, stage, count, eligible? } and daily_signup_cohort { day, signup_week,
 *     stage, count, eligible? }. Counted in the database for every member; only totals leave it, and any
 *     group under 5 members is folded or left out.
 *
 * Only finished UTC days are sent; the daily run sends yesterday only, so each day is sent once. Each
 * (day, step, platform) or (day, method) also has a fixed event uuid, so a day sent twice by hand is merged
 * back to one copy by PostHog. Don't backfill days that are already there. No person, account, email or analytics id is sent: one shared
 * distinct id, no person profile. Same facts the privacy policy already describes as anonymous counts.
 *
 * Runs every day inside the /api/status cron (12:23 UTC). Backfill: GET /api/analytics-daily?days=N with the cron secret.
 */
import { createHash } from 'node:crypto';
import { getServiceClient } from './_usageLimit.js';
import { isFounderEmail } from '../src/utils/founderAnalytics.js';
import { memberJourneys, cohortEvents } from './_cohortTotals.js';

const DISTINCT_ID = 'ayna_daily_totals';
const HOST = 'server.aynahealth.co';

/** A stable UUID from a key, so PostHog keeps one copy of each daily total. */
export function stableUuid(key) {
  const h = createHash('sha256').update(String(key)).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-${((parseInt(h[16], 16) & 0x3) | 0x8).toString(16)}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const isoDay = (d) => d.toISOString().slice(0, 10);
/** Finished UTC days, oldest first: [today - days, yesterday]. */
export function dayRange(days, now = new Date()) {
  const n = Math.min(Math.max(Number(days) || 1, 1), 120);
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  return { from: isoDay(new Date(today.getTime() - n * 864e5)), to: isoDay(new Date(today.getTime() - 864e5)) };
}

const base = (day) => ({ timestamp: `${day}T12:00:00Z`, distinct_id: DISTINCT_ID });
const common = { source: 'daily_totals', $host: HOST, $process_person_profile: false };

export function stepEvents(rows = []) {
  return rows.filter((r) => r && r.day && r.step && r.platform && Number(r.count) > 0).map((r) => ({
    ...base(r.day), event: 'daily_step_total', uuid: stableUuid(`step:${r.day}:${r.step}:${r.platform}`),
    properties: { ...common, day: r.day, step: r.step, platform: r.platform, count: Number(r.count) },
  }));
}

/** Team accounts: any @aynahealth.co address, the founders' personal accounts (founderAnalytics.js), plus
 *  ANALYTICS_TEAM_EMAILS (comma list of any other test accounts). */
export function isTeamEmail(email, env = process.env) {
  const e = String(email || '').trim().toLowerCase();
  if (!e) return false;
  if (e.endsWith('@aynahealth.co') || isFounderEmail(e)) return true;
  return String(env.ANALYTICS_TEAM_EMAILS || '').toLowerCase().split(',').map((x) => x.trim()).filter(Boolean).includes(e);
}

/** users: [{ created_at, email, app_metadata }] already limited to the day range. */
export function accountEvents(users = []) {
  const counts = new Map();
  for (const u of users) {
    if (!u?.created_at || u.is_anonymous) continue;
    if (isTeamEmail(u.email)) continue;
    const day = String(u.created_at).slice(0, 10);
    const method = ['email', 'google', 'apple', 'phone'].includes(u.app_metadata?.provider) ? u.app_metadata.provider : 'other';
    const key = `${day}|${method}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [day, method] = key.split('|');
    return { ...base(day), event: 'daily_accounts_total', uuid: stableUuid(`accounts:${day}:${method}`), properties: { ...common, day, method, count } };
  });
}

/** daily_accounts_deleted events from account_deletions rows ({ deleted_at, auth_provider, is_team }). */
export function deletionEvents(rows = []) {
  const counts = new Map();
  for (const r of rows) {
    if (!r?.deleted_at || r.is_team) continue;
    const day = String(r.deleted_at).slice(0, 10);
    const method = ['email', 'google', 'apple', 'phone', 'backfill'].includes(r.auth_provider) ? r.auth_provider : 'other';
    const key = `${day}|${method}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [day, method] = key.split('|');
    return { ...base(day), event: 'daily_accounts_deleted', uuid: stableUuid(`deleted:${day}:${method}`), properties: { ...common, day, method, count } };
  });
}

async function deletedAccounts(admin, from, to) {
  const { data, error } = await admin.from('account_deletions').select('deleted_at, auth_provider, is_team')
    .gte('deleted_at', `${from}T00:00:00Z`).lte('deleted_at', `${to}T23:59:59.999Z`);
  if (error) throw new Error(`account_deletions: ${error.message}`);
  return data || [];
}

async function newAccounts(admin, from, to) {
  const out = [];
  const start = Date.parse(`${from}T00:00:00Z`); const end = Date.parse(`${to}T23:59:59.999Z`);
  // Newest first; stop once a page reaches accounts older than the range.
  for (let page = 1; page <= 50; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`listUsers: ${error.message}`);
    const users = data?.users || [];
    for (const u of users) {
      const t = Date.parse(u.created_at || '');
      if (t >= start && t <= end) out.push(u);
    }
    if (users.length < 1000) break;
  }
  return out;
}

const ACTIVE_STRIPE = ['trialing', 'active', 'past_due'];
const appleSource = (env) => (env === 'Production' ? 'app_store' : 'testflight');

/**
 * An App Store free-trial offer on a paid plan (not the $0 "14-Day Trial" product): still on its first
 * transaction, and that period is far shorter than a paid month. pro_apple_subscriptions has no offer
 * column, so this is read from the row's dates. Exported for tests.
 */
export function isAppleIntroTrial(a, maxDays = 25) {
  if (!a || a.plan === 'trial' || !a.original_transaction_id || !a.last_transaction_id) return false;
  if (String(a.last_transaction_id) !== String(a.original_transaction_id)) return false;
  const days = (Date.parse(a.expires_at) - Date.parse(a.purchased_at)) / 864e5;
  return Number.isFinite(days) && days > 0 && days < maxDays;
}

/**
 * One membership per account from the Pro tables, as of `now`. Exported for tests.
 * rows: { apple, stripe, purchases, revocations, grants } as read from Supabase.
 */
export function proMemberships({ apple = [], stripe = [], purchases = [], revocations = [], grants = [] } = {}, now = Date.now()) {
  const byUser = new Map();
  const rank = { paying: 3, canceling: 3, free_trial: 2, free_pass: 1 };
  const offer = (userId, m) => {
    if (!userId) return;
    const had = byUser.get(userId);
    if (!had || rank[m.status] > rank[had.status]) byUser.set(userId, m);
  };
  // Dec 8 (founder: "include them in the Pro counts until their trial expires/discontinues subscription"):
  // a free trial counts as Pro (status free_trial) until it ends, she pays (then paying), or she cancels
  // (renewal off during a trial = discontinued, so she's no longer counted).
  const revoked = new Set(revocations.map((r) => r.payment_intent_id));
  const livePurchases = purchases.filter((p) => !revoked.has(p.payment_intent_id) && !(p.term_ends_at && !(Date.parse(p.term_ends_at) > now)));
  // The website trial's $0 first invoice is saved as a grant with no payment (payment_intent_id `invoice_…`):
  // that's the trial, not a payment, so the Stripe subscription (trialing) decides it.
  const isTrialGrant = (p) => String(p.payment_intent_id || '').startsWith('invoice_');
  const paidUsers = new Set(livePurchases.filter((p) => !isTrialGrant(p)).map((p) => p.user_id));
  for (const a of apple) {
    if (a.revoked_at || !(Date.parse(a.expires_at) > now)) continue;
    const trial = a.plan === 'trial';
    if (isAppleIntroTrial(a)) {
      if (a.auto_renew === false) continue; // canceled during the free trial
      offer(a.user_id, { source: appleSource(a.environment), plan: a.plan, status: 'free_trial' });
      continue;
    }
    offer(a.user_id, { source: appleSource(a.environment), plan: trial ? 'none' : a.plan, status: trial ? 'free_trial' : (a.auto_renew === false ? 'canceling' : 'paying') });
  }
  for (const s of stripe) {
    if (!ACTIVE_STRIPE.includes(s.status)) continue;
    if (s.status === 'trialing') {
      // Early Access buyers are "trialing" in Stripe until their prepaid term starts: their purchase counts them.
      if (paidUsers.has(s.user_id)) continue;
      if (s.cancel_at_period_end) continue; // canceled during the free trial
      offer(s.user_id, { source: 'website', plan: s.plan, status: 'free_trial' });
      continue;
    }
    offer(s.user_id, { source: 'website', plan: s.plan, status: s.cancel_at_period_end ? 'canceling' : 'paying' });
  }
  for (const p of livePurchases) {
    if (isTrialGrant(p)) continue;
    offer(p.user_id, { source: 'website', plan: p.plan, status: 'paying' });
  }
  for (const g of grants) if (Date.parse(g.expires_at) > now) offer(g.user_id, { source: 'given_free', plan: 'none', status: 'free_pass' });
  return byUser;
}

/** daily_pro_members events for `day` from memberships (Map userId -> membership), skipping team ids. */
export function proMemberEvents(day, memberships, teamIds = new Set()) {
  const counts = new Map();
  for (const [userId, m] of memberships) {
    if (teamIds.has(userId)) continue;
    const key = `${m.source}|${m.plan}|${m.status}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [source, plan, status] = key.split('|');
    return { ...base(day), event: 'daily_pro_members', uuid: stableUuid(`pro:${day}:${key}`), properties: { ...common, day, source, plan, status, count } };
  });
}

/** daily_trials_started events: trials (pro_trials) started per day, by where (the app's $0 trial row says app_store/testflight). */
export function trialEvents(trials = [], appleTrials = [], teamIds = new Set()) {
  const where = new Map(appleTrials.map((a) => [a.user_id, appleSource(a.environment)]));
  const counts = new Map();
  for (const t of trials) {
    if (!t?.started_at || teamIds.has(t.user_id)) continue;
    const key = `${String(t.started_at).slice(0, 10)}|${where.get(t.user_id) || 'website'}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts].map(([key, count]) => {
    const [day, source] = key.split('|');
    return { ...base(day), event: 'daily_trials_started', uuid: stableUuid(`trial:${day}:${source}`), properties: { ...common, day, source, count } };
  });
}

async function read(admin, table, columns) {
  const { data, error } = await admin.from(table).select(columns);
  if (error) throw new Error(`${table}: ${error.message}`);
  return data || [];
}

/** Ids of team accounts among `ids` (looked up one by one; Pro members are few). */
async function teamIdsOf(admin, ids) {
  const team = new Set();
  for (const id of ids) {
    const { data } = await admin.auth.admin.getUserById(id);
    if (isTeamEmail(data?.user?.email)) team.add(id);
  }
  return team;
}

/** Pro members today, plus trials started in [from, to]. Errors here never stop the other totals. */
async function proTotals(admin, from, to, now = new Date()) {
  const [apple, stripe, purchases, revocations, grants, trials] = await Promise.all([
    read(admin, 'pro_apple_subscriptions', 'user_id, plan, expires_at, revoked_at, auto_renew, environment, original_transaction_id, last_transaction_id, purchased_at'),
    read(admin, 'pro_subscriptions', 'user_id, plan, status, cancel_at_period_end'),
    read(admin, 'pro_purchases', 'user_id, plan, payment_intent_id, term_ends_at'),
    read(admin, 'pro_payment_revocations', 'payment_intent_id'),
    read(admin, 'pro_focus_grants', 'user_id, expires_at'),
    read(admin, 'pro_trials', 'user_id, started_at'),
  ]);
  const memberships = proMemberships({ apple, stripe, purchases, revocations, grants }, now.getTime());
  const inRange = trials.filter((t) => { const d = String(t.started_at || '').slice(0, 10); return d >= from && d <= to; });
  const teamIds = await teamIdsOf(admin, new Set([...memberships.keys(), ...inRange.map((t) => t.user_id)]));
  return [
    ...proMemberEvents(isoDay(now), memberships, teamIds),
    ...trialEvents(inRange, apple.filter((a) => a.plan === 'trial'), teamIds),
  ];
}

/** Every row of `table` (Supabase returns at most 1000 per request). */
async function readAll(admin, table, columns) {
  const out = [];
  for (let from = 0; from < 200000; from += 1000) {
    const { data, error } = await admin.from(table).select(columns).range(from, from + 999);
    if (error) throw new Error(`${table}: ${error.message}`);
    out.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return out;
}

async function allUsers(admin) {
  const out = [];
  for (let page = 1; page <= 50; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`listUsers: ${error.message}`);
    const users = data?.users || [];
    out.push(...users);
    if (users.length < 1000) break;
  }
  return out;
}

/** Journey and retention totals (item 6). Team and anonymous accounts are left out. */
async function cohortTotals(admin, now = new Date()) {
  const users = (await allUsers(admin)).filter((u) => !u.is_anonymous && !u.deleted_at && !isTeamEmail(u.email));
  const optional = (p) => p.catch((e) => { console.error('[analytics-daily] cohort:', String(e?.message || e).slice(0, 120)); return []; });
  const [intakes, ecosystems, builds, aiUsage, reviews, feedback, ...pro] = await Promise.all([
    readAll(admin, 'health_intakes', 'user_id, profile, created_at, updated_at'),
    readAll(admin, 'user_ecosystems', 'user_id, in_ecosystem, created_at, updated_at'),
    optional(readAll(admin, 'user_ecosystem_builds', 'user_id, created_at')),
    optional(readAll(admin, 'user_ai_usage', 'user_id, action, count, created_at, updated_at')),
    optional(readAll(admin, 'user_reviews', 'user_id, created_at, updated_at')),
    optional(readAll(admin, 'feedback', 'user_id, created_at')),
    ...['pro_trials', 'pro_subscriptions', 'pro_purchases', 'pro_apple_subscriptions', 'pro_focus_grants'].map((t) => optional(readAll(admin, t, 'user_id'))),
  ]);
  const proIds = new Set(pro.flat().map((r) => r.user_id).filter(Boolean));
  const members = memberJourneys(users, { intakes, ecosystems, builds, aiUsage, reviews, feedback, proIds }, now.getTime());
  return cohortEvents(isoDay(now), members, { base, common, uuid: stableUuid });
}

async function sendToPosthog(batch, fetchImpl) {
  const key = process.env.POSTHOG_PROJECT_KEY || process.env.VITE_PUBLIC_POSTHOG_KEY;
  const host = (process.env.POSTHOG_HOST || 'https://us.i.posthog.com').replace(/\/$/, '');
  if (!key) throw new Error('POSTHOG key is not set');
  for (let i = 0; i < batch.length; i += 500) {
    const r = await fetchImpl(`${host}/batch/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ api_key: key, historical_migration: false, batch: batch.slice(i, i + 500) }) });
    if (!r.ok) throw new Error(`posthog_${r.status}`);
  }
}

/** Sends the totals for the finished days in range. Used by the daily /api/status cron and by this route. */
export async function runDailyTotals({ days, admin = getServiceClient(), fetchImpl = fetch } = {}) {
  if (!admin) throw new Error('supabase unavailable');
  const { from, to } = dayRange(days);
  const { data: rows, error } = await admin.from('journey_step_daily').select('day, step, platform, count').gte('day', from).lte('day', to);
  if (error) throw new Error(`journey_step_daily: ${error.message}`);
  const events = [...stepEvents(rows || []), ...accountEvents(await newAccounts(admin, from, to))];
  let pro = [];
  let proError = null;
  try { pro = await proTotals(admin, from, to); } catch (e) { proError = String(e?.message || e).slice(0, 120); console.error('[analytics-daily] pro:', proError); }
  events.push(...pro);
  // Deleted accounts (PR #209). A missing table (migration not run yet) never stops the other totals.
  let deleted = [];
  let deletedError = null;
  try { deleted = deletionEvents(await deletedAccounts(admin, from, to)); } catch (e) { deletedError = String(e?.message || e).slice(0, 120); console.error('[analytics-daily] deleted:', deletedError); }
  events.push(...deleted);
  // Journey and retention totals (item 6). Never stops the other totals.
  let cohort = [];
  let cohortError = null;
  try { cohort = await cohortTotals(admin); } catch (e) { cohortError = String(e?.message || e).slice(0, 120); console.error('[analytics-daily] cohort:', cohortError); }
  events.push(...cohort);
  if (events.length) await sendToPosthog(events, fetchImpl);
  return { from, to, steps: (rows || []).length, pro: pro.length, deleted: deleted.length, cohort: cohort.length, ...(cohortError ? { cohortError } : {}), ...(proError ? { proError } : {}), ...(deletedError ? { deletedError } : {}), sent: events.length };
}

/** Manual run or backfill: GET /api/analytics-daily?days=N with the cron secret. */
export default async function handler(req, res, { fetchImpl = fetch } = {}) {
  res.setHeader('Cache-Control', 'no-store');
  const secret = process.env.CRON_SECRET;
  if (!secret || (req.headers?.authorization || '') !== `Bearer ${secret}`) return res.status(401).json({ error: 'unauthorized' });
  const admin = getServiceClient();
  if (!admin) return res.status(503).json({ error: 'unavailable' });
  try {
    return res.status(200).json({ ok: true, ...(await runDailyTotals({ days: req.query?.days, admin, fetchImpl })) });
  } catch (e) {
    console.error('[analytics-daily]', e?.message);
    return res.status(500).json({ error: 'failed' });
  }
}
