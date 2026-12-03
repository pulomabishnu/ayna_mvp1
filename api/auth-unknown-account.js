import { verifyUser } from './_usageLimit.js';

/**
 * "Sign in with Google/Apple" must not make an account (founder, Dec 2).
 *
 * Supabase creates an account for any Google or Apple address it has not seen,
 * even from the Sign in form. Accounts are made only in the save step after the
 * quiz. When the website's Sign in form comes back with an account that was
 * created by that very sign-in, it calls this to remove it again, then signs out
 * and says "We couldn't find your ayna account".
 *
 * Deletes only an account that is unmistakably brand new and empty:
 *  - created in the last 10 minutes, and this is its first sign-in;
 *  - its only sign-in methods are Google or Apple (no email or phone login);
 *  - nothing saved yet (no matches, health answers, reviews, feedback, Pro).
 * Anything else is left alone and the person stays signed in.
 */
const NEW_MS = 10 * 60 * 1000;
const FIRST_SIGNIN_MS = 2 * 60 * 1000;
const OAUTH = new Set(['google', 'apple']);
const OWNED_TABLES = ['user_ecosystems', 'health_intakes', 'user_reviews', 'feedback', 'pro_subscriptions', 'pro_purchases', 'pro_trials'];

function missingTable(error) {
  return error?.code === '42P01' || error?.code === 'PGRST205' || /does not exist|schema cache/i.test(error?.message || '');
}

export function isUnusedOAuthAccount(user, now = Date.now()) {
  if (!user?.id) return { ok: false, reason: 'no_user' };
  const created = Date.parse(user.created_at || '');
  if (!Number.isFinite(created) || now - created > NEW_MS || now - created < -60 * 1000) return { ok: false, reason: 'not_new' };
  const lastIn = Date.parse(user.last_sign_in_at || user.created_at || '');
  if (Number.isFinite(lastIn) && lastIn - created > FIRST_SIGNIN_MS) return { ok: false, reason: 'signed_in_before' };
  const identities = Array.isArray(user.identities) ? user.identities : [];
  if (!identities.length || identities.some((i) => !OAUTH.has(i?.provider))) return { ok: false, reason: 'has_other_login' };
  const providers = Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers : [];
  if (providers.some((p) => !OAUTH.has(p))) return { ok: false, reason: 'has_other_login' };
  return { ok: true };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const { user: tokenUser, error, admin } = await verifyUser(req);
  if (error || !tokenUser || !admin) return res.status(error === 'server_misconfigured' ? 503 : 401).json({ error: error || 'auth_required' });

  try {
    // The stored record, not the token's copy: identities and sign-in times as they are now.
    const { data: fresh, error: getError } = await admin.auth.admin.getUserById(tokenUser.id);
    if (getError || !fresh?.user) return res.status(200).json({ deleted: false, reason: 'lookup_failed' });
    const check = isUnusedOAuthAccount(fresh.user);
    if (!check.ok) return res.status(200).json({ deleted: false, reason: check.reason });

    for (const table of OWNED_TABLES) {
      const { data, error: tErr } = await admin.from(table).select('user_id').eq('user_id', fresh.user.id).limit(1);
      if (tErr && !missingTable(tErr)) return res.status(200).json({ deleted: false, reason: 'check_failed' });
      if (data?.length) return res.status(200).json({ deleted: false, reason: 'has_data' });
    }

    // Hard delete (same as account-delete.js). Rows that reference the account cascade.
    const { error: delError } = await admin.auth.admin.deleteUser(fresh.user.id, false);
    if (delError) return res.status(200).json({ deleted: false, reason: 'delete_failed' });
    return res.status(200).json({ deleted: true });
  } catch (e) {
    console.error('[auth-unknown-account] failed:', e?.message);
    return res.status(200).json({ deleted: false, reason: 'error' });
  }
}
