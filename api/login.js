/* global process */
/**
 * POST /api/login  { identifier, password }
 *
 * Sign in with a username or a verified phone number plus password (founder, Dec 14: "can we change the log in
 * to username, phone number and password"). Emails sign in directly in the browser; this route is only for the
 * other two.
 *
 * How: find the account (community_profiles.username, or phone_numbers where is_verified), read its email with
 * the service role, and sign in with Supabase's own password check. The browser gets the session tokens and
 * calls supabase.auth.setSession. The email is never sent back.
 *
 * Safety:
 *  - One error for every failure ("invalid_login"), so the route can't be used to learn which usernames or
 *    numbers have accounts.
 *  - Rate limited per IP and per identifier (password guessing).
 *  - Only accounts that have a password work. Google/Apple-only accounts keep using those buttons.
 */
import { createClient } from '@supabase/supabase-js';
import { rateLimit, getClientIp } from './_rateLimit.js';
import { normalizeE164 } from './_otp.js';

let _admin = null;
function admin() {
  if (_admin) return _admin;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  _admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return _admin;
}
function anonClient() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** 'phone' | 'username' | null. Emails are not handled here. */
export function identifierKind(raw) {
  const s = String(raw || '').trim().replace(/^@/, ''); // "@maya" is a username
  if (!s || s.includes('@')) return null;
  const digits = s.replace(/[^\d]/g, '');
  if (/^[+\d\s().-]+$/.test(s) && digits.length >= 10) return 'phone';
  if (/^[a-z0-9._]{2,30}$/i.test(s.replace(/^@/, ''))) return 'username';
  return null;
}

export async function findUserId(db, raw) {
  const kind = identifierKind(raw);
  if (kind === 'phone') {
    const e164 = normalizeE164(String(raw));
    if (!e164) return null;
    const { data } = await db.from('phone_numbers').select('user_id').eq('phone_number', e164).eq('is_verified', true).maybeSingle();
    return data?.user_id || null;
  }
  if (kind === 'username') {
    const name = String(raw).trim().replace(/^@/, '').toLowerCase();
    // ilike for case-insensitive match; escape _ and % so they match themselves, not any character.
    const { data } = await db.from('community_profiles').select('user_id').ilike('username', name.replace(/[\\%_]/g, (c) => `\\${c}`)).limit(2);
    return Array.isArray(data) && data.length === 1 ? data[0].user_id : null;
  }
  return null;
}

const FAIL = { error: 'invalid_login' };

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const identifier = String(body.identifier || '').trim().slice(0, 80);
  const password = String(body.password || '');
  if (!identifier || !password || password.length > 200) return res.status(400).json(FAIL);

  const ipRl = await rateLimit(`login:ip:${getClientIp(req)}`, { max: 20, windowSec: 600, failClosed: false });
  // Dec 16 review: one bucket per account, however it's typed ("+1 (555) 010-0000" and "5550100000", "@Maya" and
  // "maya"); and if the limiter is down, refuse password guesses rather than allow unlimited tries.
  const kind = identifierKind(identifier);
  const idKey = kind === 'phone' ? (normalizeE164(identifier) || identifier) : identifier.replace(/^@/, '').toLowerCase();
  const idRl = await rateLimit(`login:id:${idKey}`, { max: 8, windowSec: 600, failClosed: true });
  if (!ipRl.ok || !idRl.ok) {
    res.setHeader('Retry-After', String(Math.max(ipRl.retryAfterSec || 0, idRl.retryAfterSec || 0, 60)));
    return res.status(429).json({ error: 'too_many_attempts' });
  }

  const db = admin();
  const anon = anonClient();
  if (!db || !anon) return res.status(503).json({ error: 'not_configured' });
  try {
    const userId = await findUserId(db, identifier);
    if (!userId) return res.status(401).json(FAIL);
    const { data: u } = await db.auth.admin.getUserById(userId);
    const email = u?.user?.email;
    if (!email) return res.status(401).json(FAIL);
    const { data, error } = await anon.auth.signInWithPassword({ email, password });
    if (error) {
      if (/not confirmed/i.test(error.message || '')) return res.status(403).json({ error: 'email_not_confirmed' });
      return res.status(401).json(FAIL);
    }
    const s = data?.session;
    if (!s?.access_token || !s?.refresh_token) return res.status(401).json(FAIL);
    return res.status(200).json({ access_token: s.access_token, refresh_token: s.refresh_token });
  } catch {
    return res.status(401).json(FAIL);
  }
}
