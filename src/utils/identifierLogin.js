// Sign in with email, username or phone number + password (founder, Dec 14).
// Emails go straight to Supabase. Usernames and phone numbers go through /api/login, which finds the account
// and returns a session; the email behind it never comes back to the browser.
import { apiUrl } from './apiUrl.js';

export function isEmail(identifier) {
  return String(identifier || '').trim().replace(/^@/, '').includes('@'); // "@maya" is a username
}

/** Throws an Error with .code ('invalid_login' | 'too_many_attempts' | 'email_not_confirmed' | 'network'). */
export async function signInWithIdentifier(supabase, identifier, password) {
  const id = String(identifier || '').trim();
  if (isEmail(id)) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: id, password });
    if (error) throw error;
    return data;
  }
  let res;
  try {
    res = await fetch(apiUrl('/api/login'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier: id, password }) });
  } catch {
    const e = new Error('We couldn’t reach ayna. Check your connection and try again.'); e.code = 'network'; throw e;
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) {
    const code = body.error || 'invalid_login';
    const msg = code === 'too_many_attempts' ? 'Too many tries. Wait a few minutes and try again.'
      : code === 'email_not_confirmed' ? 'Confirm your email first. We sent you a code when you signed up.'
        : 'That username, phone number or password doesn’t match an ayna account.';
    const e = new Error(msg); e.code = code; throw e;
  }
  const { data, error } = await supabase.auth.setSession({ access_token: body.access_token, refresh_token: body.refresh_token });
  if (error) throw error;
  return data;
}
