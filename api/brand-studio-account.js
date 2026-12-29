/* global process */
/**
 * /api/brand-studio-account: clear sign-in messages for Brand Studio (founder, Dec 3).
 *
 *   POST { email } -> { status: 'not_invited' | 'no_account' | 'has_account' }
 *   GET (signed in) -> { member: boolean }: is this account on a brand's Brand Studio? The website
 *   and the app use it to show "Open Brand Studio" to brand people who signed in on the shopper
 *   side (founder, Dec 28: an invited brand founder logged in on the app and couldn't find it).
 *
 * Only answers about emails that were invited to Brand Studio (or the ayna team). For any other
 * email it says not_invited and never says whether an ayna account exists, because an ayna account
 * is private. 20 checks an hour per IP. No sign-in needed (it runs before sign-in).
 */
import { createClient } from '@supabase/supabase-js';
import { rateLimit, getClientIp } from './_rateLimit.js';
import { isAdminEmail } from './_admin.js';
import { verifyUser } from './_usageLimit.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const adminClient = () => (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }) : null);

/** Is there a login for this email? Pages through users (ayna has thousands, not millions). */
export async function hasAccount(admin, email) {
  for (let page = 1; page <= 30; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    const users = data?.users || [];
    if (users.some((u) => String(u.email || '').toLowerCase() === email)) return true;
    if (users.length < 1000) return false;
  }
  return false;
}

/** GET: only says whether the signed-in account itself is a brand member (never about other emails).
 *  The ayna team is left out: they already know where Brand Studio is. */
async function memberCheck(req, res) {
  const { user } = await verifyUser(req);
  const email = String(user?.email || '').trim().toLowerCase();
  if (!user || !email) return res.status(401).json({ error: 'sign_in_required' });
  if (isAdminEmail(email)) return res.status(200).json({ member: false });
  const gate = await rateLimit(`bs-member:${user.id}`, { max: 30, windowSec: 3600 });
  if (!gate.ok) return res.status(429).json({ error: 'rate_limited' });
  const admin = adminClient();
  if (!admin) return res.status(503).json({ error: 'unavailable' });
  const { data, error } = await admin.from('partner_brand_members').select('brand').eq('email', email).is('revoked_at', null).limit(1);
  if (error) return res.status(503).json({ error: 'unavailable' });
  return res.status(200).json({ member: Boolean(data?.length) });
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  // The app (capacitor://localhost) asks too: answer its preflight.
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(204).end();
  }
  if (req.method === 'GET') return memberCheck(req, res);
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {};
  const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'bad_email' });
  const gate = await rateLimit(`bs-account:${getClientIp(req)}`, { max: 20, windowSec: 3600 });
  if (!gate.ok) return res.status(429).json({ error: 'rate_limited' });
  const admin = adminClient();
  if (!admin) return res.status(503).json({ error: 'unavailable' });
  try {
    let invited = isAdminEmail(email);
    if (!invited) {
      const { data, error } = await admin.from('partner_brand_members').select('brand').eq('email', email).is('revoked_at', null).limit(1);
      if (error) return res.status(503).json({ error: 'unavailable' });
      invited = Boolean(data?.length);
    }
    if (!invited) return res.status(200).json({ status: 'not_invited' });
    return res.status(200).json({ status: (await hasAccount(admin, email)) ? 'has_account' : 'no_account' });
  } catch {
    return res.status(503).json({ error: 'unavailable' });
  }
}
