/* global process */
/**
 * GET /api/member-count: how many people have an ayna account, for the website hero
 * ("Join 140+ members on ayna", Website Update #1, Dec 10).
 *
 * Counts confirmed accounts only (email confirmed, or signed in with Apple, Google or a phone),
 * never anonymous ones, and leaves out team and test accounts (isTeamEmail, the same rule as the
 * daily totals). Rounded DOWN to the nearest 10 so the line never overstates. Returns only the
 * number: no ids, emails or dates leave the server. Cached at the edge for 6 hours.
 *
 * Dec 14 (founder: "how many ayna Pro members"): also `pro`, people with Pro right now, paid or on
 * a free trial (gifted passes left out), team left out. Rounded down to 5 below 100, to 10 above.
 */
import { getServiceClient } from './_usageLimit.js';
import { isTeamEmail, proMemberships } from './analytics-daily.js';

/** Users that count as members. Exported for tests. */
export function countMembers(users = [], env = process.env) {
  let n = 0;
  for (const u of users) {
    if (!u || u.is_anonymous) continue;
    if (!(u.email_confirmed_at || u.phone_confirmed_at || u.confirmed_at)) continue;
    if (isTeamEmail(u.email, env)) continue;
    n += 1;
  }
  return n;
}

/** Pro members (paid or trial, not gifted) from memberships, skipping team ids. Exported for tests. */
export function countPro(memberships, teamIds = new Set()) {
  let n = 0;
  for (const [id, m] of memberships) if (!teamIds.has(id) && m.status !== 'free_pass') n += 1;
  return n;
}
/** Round down: to 5 below 100 (23 -> 20), to 10 from 100 (147 -> 140). */
export const roundDownPro = (n) => { const v = Math.max(0, Number(n) || 0); return v < 100 ? Math.floor(v / 5) * 5 : Math.floor(v / 10) * 10; };

/** Round down to the nearest 10 (147 -> 140). */
export const roundDown10 = (n) => Math.max(0, Math.floor((Number(n) || 0) / 10) * 10);

export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'GET only' }); }
  try {
    const admin = getServiceClient();
    if (!admin) return res.status(503).json({ members: null });
    let total = 0;
    const teamIds = new Set();
    for (let page = 1; page <= 50; page += 1) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw new Error(error.message);
      const users = data?.users || [];
      total += countMembers(users);
      for (const u of users) if (u?.id && isTeamEmail(u.email)) teamIds.add(u.id);
      if (users.length < 1000) break;
    }
    let pro = null;
    try {
      const read = async (table, cols) => { const { data, error } = await admin.from(table).select(cols); if (error) throw error; return data || []; };
      const [apple, stripe, purchases, revocations] = await Promise.all([
        read('pro_apple_subscriptions', 'user_id, plan, expires_at, revoked_at, auto_renew, environment'),
        read('pro_subscriptions', 'user_id, plan, status, cancel_at_period_end'),
        read('pro_purchases', 'user_id, plan, payment_intent_id, term_ends_at'),
        read('pro_payment_revocations', 'payment_intent_id'),
      ]);
      // TestFlight sandbox subscriptions are not real members.
      const real = apple.filter((a) => a.environment === 'Production');
      pro = roundDownPro(countPro(proMemberships({ apple: real, stripe, purchases, revocations }), teamIds));
    } catch { pro = null; }
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json({ members: roundDown10(total), pro });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).json({ members: null });
  }
}
