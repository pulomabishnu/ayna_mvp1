/**
 * healthTotalsConsent.js
 *
 * Quiz answers are only ever counted in group totals (api/_healthTotals.js), and
 * Keep analytics off leaves them out. That choice lives in this browser, so the
 * server can't see it: this copies it to the account, as { choice, at }. Runs at
 * each sign-in or signed-in visit, so choices made before this shipped are copied
 * the next time she opens ayna. If she never chose, 'undecided' is saved instead:
 * that tells the server this device has been checked. An account with nothing saved
 * isn't counted, because it may have said no before this shipped.
 * No health information is written here.
 *
 * The newest choice wins across devices, so a yes made on an old phone never
 * overrides a later no. Global Privacy Control always counts as a no.
 */
import { getHealthTotalsChoice, ANALYTICS_CHOICE_EVENT } from './analyticsConsent.js';

export const HEALTH_TOTALS_META_KEY = 'health_totals_choice';

/** Whether this device's choice should replace the one saved on the account. */
export function shouldSaveChoice(local, saved) {
  if (!local) return false;
  // Undecided only fills an empty record; any real choice replaces it, whenever it was made.
  if (local.choice === 'undecided') return !saved?.choice;
  if (saved?.choice === 'undecided') return true;
  const localAt = Date.parse(local.at);
  const savedAt = Date.parse(saved?.at || '');
  if (local.source === 'gpc') return saved?.choice !== 'denied';
  if (!Number.isFinite(localAt)) return false;
  // A no with nothing saved is still recorded, so it is on the account if she signs in elsewhere.
  if (!Number.isFinite(savedAt)) return true;
  return localAt > savedAt;
}

export async function syncHealthTotalsChoice(supabase, user) {
  if (!supabase?.auth?.updateUser || !user?.id) return false;
  const local = getHealthTotalsChoice() || { choice: 'undecided', at: new Date().toISOString() };
  if (!shouldSaveChoice(local, user.user_metadata?.[HEALTH_TOTALS_META_KEY])) return false;
  try {
    const { error } = await supabase.auth.updateUser({
      data: { [HEALTH_TOTALS_META_KEY]: { choice: local.choice, at: local.at } },
    });
    return !error;
  } catch { return false; } // saved on this device; tried again next visit
}

let current = null;
let listening = false;
/** Save now, and again whenever she changes the choice while signed in. Safe to call repeatedly. */
export function watchHealthTotalsChoice(supabase, user) {
  if (!user?.id) { current = null; return Promise.resolve(false); }
  current = { supabase, user };
  if (!listening && typeof window !== 'undefined' && window.addEventListener) {
    listening = true;
    window.addEventListener(ANALYTICS_CHOICE_EVENT, () => {
      if (current) syncHealthTotalsChoice(current.supabase, current.user);
    });
  }
  return syncHealthTotalsChoice(supabase, user);
}
