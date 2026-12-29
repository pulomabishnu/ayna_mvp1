/**
 * "Your free product is ready" as a phone notification (Update #2, Dec 27; app design research Dec 16:
 * "opt-in rewards nudges"). Sent once, from the hourly unlock job (api/campaign-notify.js), right after
 * her unlock email goes out.
 *
 * Only to people who turned on Offers & rewards (notifyCategories.js: 'offers' is opt-in, App Review 4.5.4),
 * with notifications on and outside quiet hours. Claimed once in email_sends (kind 'reward_ready_push'),
 * so it is never pushed twice. The lock screen never says anything about her health.
 */
import { pushToUser } from './_apns.js';
import { allowedType, apsFor } from '../src/utils/notifyCategories.js';

export const REWARD_PUSH_KIND = 'reward_ready_push';

/** Pure (tested): the push itself. Opens the free product in the app. */
export function rewardReadyPush() {
  return { title: 'ayna', body: 'You earned every badge. Your free product is ready to pick.', data: { route: 'free-product', stage: 'reward' } };
}

/** Push once to one person, if she opted in. Returns 'sent' | 'off' | 'quiet' | 'already' | 'failed'. */
export async function pushRewardReady(admin, { userId, campaignId, prefsFor, inQuiet, now = Date.now(), push = pushToUser }) {
  const prefs = (prefsFor ? await prefsFor(admin, [userId]) : new Map()).get(userId) || {};
  if (!allowedType('offer', prefs)) return 'off';
  if (inQuiet && inQuiet(prefs, now)) return 'quiet';
  const { data: claimed } = await admin.from('email_sends')
    .upsert({ user_id: userId, kind: REWARD_PUSH_KIND, ref: String(campaignId) }, { onConflict: 'user_id,kind,ref', ignoreDuplicates: true })
    .select('user_id');
  if (!claimed?.length) return 'already';
  try {
    const r = await push(admin, userId, { ...rewardReadyPush(), aps: apsFor('offer', prefs) });
    return r?.sent > 0 ? 'sent' : 'failed';
  } catch { return 'failed'; }
}
