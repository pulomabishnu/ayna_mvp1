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

/** Team accounts: any @aynahealth.co address, plus ANALYTICS_TEAM_EMAILS (comma list of the team's personal test accounts). */
export function isTeamEmail(email, env = process.env) {
  const e = String(email || '').trim().toLowerCase();
  if (!e) return false;
  if (e.endsWith('@aynahealth.co')) return true;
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
  if (events.length) await sendToPosthog(events, fetchImpl);
  return { from, to, steps: (rows || []).length, sent: events.length };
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
