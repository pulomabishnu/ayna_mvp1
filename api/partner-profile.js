/* global process */
/**
 * Brand Studio: your name, so the ayna team and your colleagues know who wrote each message.
 *
 *   GET  /api/partner-profile          { name }  ('' until you add it)
 *   POST /api/partner-profile { name } save it (2 to 80 characters, letters required, no email addresses)
 *   GET also returns { emails: { messages, weekly } }; POST { emails: { messages?, weekly? } } saves which emails you get.
 * Email choices need 20261203210000_brand_studio_email_prefs.sql (a missing row means every email is on).
 *
 * Anyone who can open Brand Studio (the ayna team or an invited brand account) has one.
 * Needs the migration 20261203180000_brand_studio_profiles.sql.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { rateLimit } from './_rateLimit.js';

/** Pure: a clean full name, or null. */
export function cleanName(raw) {
  const s = String(raw ?? '').split('').map((c) => (c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127 ? ' ' : c)).join('').replace(/\s+/g, ' ').trim();
  if (s.length < 2 || s.length > 80 || s.includes('@') || /https?:|www\./i.test(s) || !/\p{L}/u.test(s)) return null;
  return s;
}

/** The saved name for an email, or ''. Never throws. */
export async function nameFor(admin, email) {
  try {
    const { data, error } = await admin.from('brand_studio_profiles').select('full_name').eq('email', String(email || '').toLowerCase()).limit(1);
    return error ? '' : data?.[0]?.full_name || '';
  } catch {
    return '';
  }
}

export const EMAIL_KINDS = ['messages', 'weekly'];

/** Your email choices. Every email is on unless you turned it off. Never throws. */
export async function emailPrefs(admin, email) {
  const on = { messages: true, weekly: true };
  try {
    const { data, error } = await admin.from('brand_studio_email_prefs').select('messages, weekly').eq('email', String(email || '').toLowerCase()).limit(1);
    if (error || !data?.[0]) return on;
    return { messages: data[0].messages !== false, weekly: data[0].weekly !== false };
  } catch {
    return on;
  }
}

/** Keep only the addresses that still want this kind of email. If the choices can't be read, keep everyone. */
export async function wantsEmail(admin, emails, kind) {
  const list = [...new Set((emails || []).map((e) => String(e || '').toLowerCase()).filter(Boolean))];
  if (!list.length || !EMAIL_KINDS.includes(kind)) return list;
  try {
    const { data, error } = await admin.from('brand_studio_email_prefs').select(`email, ${kind}`).in('email', list);
    if (error) return list;
    const off = new Set((data || []).filter((r) => r[kind] === false).map((r) => r.email));
    return list.filter((e) => !off.has(e));
  } catch {
    return list;
  }
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET' && req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team && !access.brands.length) return res.status(403).json({ error: 'forbidden' });
  const email = String(user.email || '').toLowerCase();

  if (req.method === 'GET') return res.status(200).json({ name: await nameFor(admin, email), emails: await emailPrefs(admin, email) });

  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {};
  if (body.emails && typeof body.emails === 'object' && body.name === undefined) {
    const limit = await rateLimit(`partner-prefs:${user.id}`, { max: 30, windowSec: 3600 });
    if (!limit.ok) return res.status(429).json({ error: 'rate_limited' });
    const next = { ...(await emailPrefs(admin, email)) };
    for (const k of EMAIL_KINDS) if (typeof body.emails[k] === 'boolean') next[k] = body.emails[k];
    const { error: pe } = await admin.from('brand_studio_email_prefs').upsert({ email, ...next, updated_at: new Date().toISOString() }, { onConflict: 'email' });
    if (pe) return res.status(502).json({ error: 'save_failed' });
    return res.status(200).json({ emails: next });
  }
  const name = cleanName(body.name);
  if (!name) return res.status(400).json({ error: 'bad_name' });
  const limit = await rateLimit(`partner-profile:${user.id}`, { max: 20, windowSec: 3600 });
  if (!limit.ok) return res.status(429).json({ error: 'rate_limited' });
  const { error: e } = await admin.from('brand_studio_profiles').upsert({ email, full_name: name, updated_at: new Date().toISOString() }, { onConflict: 'email' });
  if (e) return res.status(502).json({ error: 'save_failed' });
  return res.status(200).json({ name });
}
