/**
 * Google / Apple sign-in auto-creates an account for any address Supabase has
 * not seen, even from the "Sign in" form. Accounts are meant to be made only
 * in the save step after the quiz, so this is the client-side mitigation:
 *
 *  - right before the OAuth redirect, remember where it started:
 *      'save'   = the post-quiz save flow (expected to create an account)
 *      'free-product' = the free product page's sign-in (Dec 2: sign-in only,
 *                       like any other form; new people start with the quiz)
 *      'signin' = any other sign-in form
 *  - after the return trip, once her saved data has loaded, a 'signin' that
 *    produced a brand-new, empty account gets a friendly
 *    "Let's build your ecosystem first" step that starts the quiz.
 */
const KEY = 'ayna_oauth_source_v1';
const MAX_AGE_MS = 30 * 60 * 1000;
const NEW_ACCOUNT_MS = 15 * 60 * 1000;

export function markOAuthSource(source) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ source: source === 'save' || source === 'free-product' ? source : 'signin', at: Date.now() }));
  } catch { /* storage unavailable: the step just won't show */ }
}

/** Read once and clear. null when nothing (fresh) was stashed. */
export function takeOAuthSource(now = Date.now()) {
  let raw = null;
  try {
    raw = window.localStorage.getItem(KEY);
    window.localStorage.removeItem(KEY);
  } catch { return null; }
  try {
    const parsed = JSON.parse(raw || 'null');
    if (!parsed?.source || !(now - parsed.at < MAX_AGE_MS)) return null;
    return parsed.source;
  } catch { return null; }
}

/** Read without clearing (the auth callback checks it; App takes it later). */
export function peekOAuthSource(now = Date.now()) {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || 'null');
    if (!parsed?.source || !(now - parsed.at < MAX_AGE_MS)) return null;
    return parsed.source;
  } catch { return null; }
}

/**
 * Dec 2 (founder): "Sign in with Google" must not make an account. A sign-in form
 * (not the post-quiz save) that comes back with an account created by this very
 * sign-in is an unknown account: the callback removes it and says so.
 */
export function isUnknownOAuthSignIn({ user, source, now = Date.now() } = {}) {
  if (source !== 'signin' && source !== 'free-product') return false;
  if (!user?.id || !isBrandNewAccount(user, now)) return false;
  const created = Date.parse(user.created_at || '');
  const lastIn = Date.parse(user.last_sign_in_at || user.created_at || '');
  if (Number.isFinite(lastIn) && lastIn - created > 2 * 60 * 1000) return false;
  const ids = Array.isArray(user.identities) ? user.identities : [];
  return ids.length > 0 && ids.every((i) => i?.provider === 'google' || i?.provider === 'apple');
}

export function isBrandNewAccount(user, now = Date.now()) {
  const created = Date.parse(user?.created_at || '');
  return Number.isFinite(created) && now - created >= -60 * 1000 && now - created < NEW_ACCOUNT_MS;
}

export function shouldOfferEcosystemStart({ user, source, hasIntake = false, productCount = 0, now = Date.now() } = {}) {
  if (source !== 'signin' || !user?.id) return false;
  if (hasIntake || productCount > 0) return false;
  return isBrandNewAccount(user, now);
}
