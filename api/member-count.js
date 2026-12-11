/* global process */
/**
 * GET /api/member-count: how many people have an ayna account, for the website hero
 * ("Join 140+ members on ayna", Website Update #1, Dec 10).
 *
 * Counts confirmed accounts only (email confirmed, or signed in with Apple, Google or a phone),
 * never anonymous ones, and leaves out team and test accounts (isTeamEmail, the same rule as the
 * daily totals). Rounded DOWN to the nearest 10 so the line never overstates. Returns only the
 * number: no ids, emails or dates leave the server. Cached at the edge for 6 hours.
 */
import { getServiceClient } from './_usageLimit.js';
import { isTeamEmail } from './analytics-daily.js';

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

/** Round down to the nearest 10 (147 -> 140). */
export const roundDown10 = (n) => Math.max(0, Math.floor((Number(n) || 0) / 10) * 10);

export default async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'GET only' }); }
  try {
    const admin = getServiceClient();
    if (!admin) return res.status(503).json({ members: null });
    let total = 0;
    for (let page = 1; page <= 50; page += 1) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw new Error(error.message);
      const users = data?.users || [];
      total += countMembers(users);
      if (users.length < 1000) break;
    }
    res.setHeader('Cache-Control', 'public, s-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json({ members: roundDown10(total) });
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(500).json({ members: null });
  }
}
