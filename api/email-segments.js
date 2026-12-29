/* global process */
/**
 * GET /api/email-segments (Website Update #1, Dec 10 sync: personalized Resend emails from Dec 14,
 * "segmented by quiz completion and account verification status"). Counts only: no emails, ids or
 * names ever leave the server, and nothing is sent. Puloma owns the outreach; the email text needs
 * founder approval before any send.
 *
 * Segments: verified (email confirmed) x quiz done (a health_intakes row). People who unsubscribed
 * from everything or turned off ayna announcements (marketing emails, including anyone who left the
 * sign-up opt-in unticked, Dec 29), anonymous accounts and team/test accounts are left out. Auth: CRON_SECRET Bearer.
 */
import { createClient } from '@supabase/supabase-js';
import { isTeamEmail } from './analytics-daily.js';

/** Split users into the four segments. Exported for tests. */
export function segmentCounts(users = [], { quizDone = new Set(), unsubscribed = new Set(), env = process.env } = {}) {
  const out = { verified_quiz_done: 0, verified_no_quiz: 0, unverified_quiz_done: 0, unverified_no_quiz: 0, left_out: 0 };
  for (const u of users) {
    if (!u?.email || u.is_anonymous || isTeamEmail(u.email, env) || unsubscribed.has(u.id)) { out.left_out += 1; continue; }
    const verified = Boolean(u.email_confirmed_at);
    const quiz = quizDone.has(u.id);
    out[`${verified ? 'verified' : 'unverified'}_${quiz ? 'quiz_done' : 'no_quiz'}`] += 1;
  }
  return out;
}

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || (req.headers.authorization || '') !== `Bearer ${secret}`) return res.status(401).json({ error: 'unauthorized' });
  const url = process.env.SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(503).json({ error: 'not_configured' });
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const users = [];
    for (let page = 1; page <= 50; page += 1) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) throw error;
      users.push(...(data?.users || []));
      if ((data?.users || []).length < 1000) break;
    }
    const ids = users.map((u) => u.id);
    const quizDone = new Set(); const unsubscribed = new Set();
    for (let i = 0; i < ids.length; i += 500) {
      const chunk = ids.slice(i, i + 500);
      const [q, p] = await Promise.all([
        admin.from('health_intakes').select('user_id').in('user_id', chunk),
        admin.from('email_preferences').select('user_id, unsubscribed_all, prefs').in('user_id', chunk),
      ]);
      if (q.error) throw q.error; if (p.error) throw p.error;
      for (const r of q.data || []) quizDone.add(r.user_id);
      for (const r of p.data || []) if (r.unsubscribed_all || r.prefs?.announcements === false) unsubscribed.add(r.user_id);
    }
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ counts: segmentCounts(users, { quizDone, unsubscribed }), sent: 0 });
  } catch {
    return res.status(500).json({ error: 'failed' });
  }
}
