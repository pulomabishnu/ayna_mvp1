import { allowedType } from '../src/utils/notifyCategories.js';
/**
 * ayna announcements as phone notifications (Dec 8, founder: "shouldn't it put a notif on the app too").
 * Runs in the 15-minute cron (api/today-reminders.js), next to the community push.
 *
 * An announcement goes out once it is 5 minutes old (the same room for a quick edit or delete as the email),
 * to everyone with the iPhone app and notifications on. Each person is claimed once in email_sends
 * (kind 'announcement_push'), so it is never pushed twice. Quiet hours: not sent then; it goes out when
 * they end, as long as the announcement is under 12 hours old. Notifications off: never sent.
 * The lock screen shows the announcement's title (team news, never anything about her).
 */
import { pushToUser } from './_apns.js';

export const ANNOUNCEMENT_PUSH_KIND = 'announcement_push';
const MIN_AGE = 5 * 60 * 1000;
const MAX_AGE = 12 * 3600 * 1000;

/** Pure (tested): the push for one announcement. */
export function announcementPushFor(ann) {
  const title = String(ann?.title || '').replace(/\s+/g, ' ').trim();
  return { title: 'ayna', body: title ? title.slice(0, 140) : 'News from the ayna team', data: { route: 'community', tab: 'announcements' } };
}

export async function announcementSweep(admin, { now = Date.now(), push = pushToUser, prefsFor, inQuiet } = {}) {
  const stats = { announcements: 0, sent: 0, quiet: 0, off: 0, failed: 0 };
  const { data: anns, error } = await admin.from('community_announcements').select('id, title, created_at')
    .gte('created_at', new Date(now - MAX_AGE).toISOString()).lte('created_at', new Date(now - MIN_AGE).toISOString())
    .order('created_at', { ascending: true }).limit(3);
  if (error || !anns?.length) return stats;
  stats.announcements = anns.length;
  const { data: tokens } = await admin.from('device_tokens').select('user_id').eq('platform', 'ios');
  const users = [...new Set((tokens || []).map((t) => t.user_id).filter(Boolean))];
  if (!users.length) return stats;
  const prefs = prefsFor ? await prefsFor(admin, users) : new Map();
  for (const ann of anns) {
    const ref = String(ann.id);
    const { data: done } = await admin.from('email_sends').select('user_id').eq('kind', ANNOUNCEMENT_PUSH_KIND).eq('ref', ref).in('user_id', users);
    const already = new Set((done || []).map((r) => r.user_id));
    const msg = announcementPushFor(ann);
    for (const userId of users) {
      if (already.has(userId)) continue;
      const p = prefs.get(userId) || {};
      // Dec 16 review: respect the 'ayna news' category too, not just the master switch.
      if (!allowedType('announcement', p)) {
        await admin.from('email_sends').upsert({ user_id: userId, kind: ANNOUNCEMENT_PUSH_KIND, ref }, { onConflict: 'user_id,kind,ref', ignoreDuplicates: true });
        stats.off += 1;
        continue;
      }
      if (inQuiet && inQuiet(p, now)) { stats.quiet += 1; continue; }
      // Claim first so two overlapping runs never push the same person twice.
      const { data: claimed } = await admin.from('email_sends').upsert({ user_id: userId, kind: ANNOUNCEMENT_PUSH_KIND, ref }, { onConflict: 'user_id,kind,ref', ignoreDuplicates: true }).select('user_id');
      if (!claimed?.length) continue;
      let ok = false;
      try { ok = (await push(admin, userId, msg))?.sent > 0; } catch { ok = false; }
      if (ok) stats.sent += 1; else stats.failed += 1;
    }
  }
  return stats;
}
