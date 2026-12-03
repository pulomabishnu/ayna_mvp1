/* global process */
/**
 * /api/brand-applications: brands apply for Brand Studio.
 *
 *   POST  { brand, website, name, email, title, categories[], productCount, sellsAt, message }
 *         Anyone (no sign-in). 3 per hour per IP. Saves the application and emails the ayna team
 *         (ADMIN_EMAILS) a short notice. Nothing is emailed to the applicant.
 *   GET   ayna team only: applications, newest first.
 *   PATCH { id, status }  ayna team only: 'invited' or 'declined'.
 *   DELETE { id }         ayna team only: hides an application (deleted_at, row kept).
 *
 * Off (404) unless PARTNER_STUDIO_ENABLED=1. Needs 20261203200000_brand_applications.sql.
 */
import { createClient } from '@supabase/supabase-js';
import { verifyUser } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { rateLimit, getClientIp } from './_rateLimit.js';
import { FROM } from './_email.js';
import { teamEmail } from './_emailDesign.js';

export const CATEGORIES = ['Period care', 'Intimate care', 'Sexual wellness', 'Fertility and pregnancy', 'Postpartum', 'Menopause', 'Pelvic floor and bladder', 'Supplements', 'Skin and hair', 'Devices and tests', 'Services or apps', 'Other'];
export const COUNTS = ['1 to 5', '6 to 20', '21 to 50', 'More than 50'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v, max) => String(v ?? '').split('').map((c) => (c.charCodeAt(0) < 32 && c !== '\n' ? ' ' : c)).join('').trim().slice(0, max);

/** Pure validation. Returns { error } or the cleaned application. */
export function validateApplication(b = {}) {
  if (b.company) return { error: 'spam' }; // hidden field people never see
  const brand = clean(b.brand, 120);
  const name = clean(b.name, 80);
  const email = clean(b.email, 254).toLowerCase();
  let website = clean(b.website, 300);
  if (!brand) return { error: 'brand_required' };
  if (name.length < 2) return { error: 'name_required' };
  if (!EMAIL.test(email)) return { error: 'bad_email' };
  if (website && !/^https?:\/\//i.test(website)) website = `https://${website}`;
  if (website) { try { new URL(website); } catch { return { error: 'bad_website' }; } }
  const categories = (Array.isArray(b.categories) ? b.categories : []).filter((c) => CATEGORIES.includes(c)).slice(0, CATEGORIES.length);
  if (!categories.length) return { error: 'categories_required' };
  const productCount = COUNTS.includes(b.productCount) ? b.productCount : null;
  return { brand, website: website || null, contact_name: name, email, title: clean(b.title, 80) || null, categories, product_count: productCount, sells_at: clean(b.sellsAt, 300) || null, message: clean(b.message, 2000) || null };
}

const adminClient = () => (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }) : null);

async function notifyTeam(app, fetchImpl = fetch) {
  try {
    if (!process.env.RESEND_API_KEY) return false;
    const to = String(process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!to.length) return false;
    const r = await fetchImpl('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM(), to, reply_to: app.email, subject: `Brand Studio application: ${app.brand}`, ...teamEmail({ title: `${app.brand} applied`, intro: `${app.contact_name} wants Brand Studio.`, rows: [['Email', app.email], ['Role', app.title], ['Website', app.website], ['Makes', app.categories.join(', ')], ['Products', app.product_count], ['Sells at', app.sells_at]], quote: app.message || '', cta: { label: 'Review in Brand access', href: 'https://www.aynahealth.co/brand-studio?view=access' } }) }) });
    return r.ok;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(req.method)) { res.setHeader('Allow', 'GET, POST, PATCH, DELETE'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const body = req.method !== 'GET' ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {}) : {};

  if (req.method === 'POST') {
    const v = validateApplication(body);
    if (v.error === 'spam') return res.status(201).json({ ok: true });
    if (v.error) return res.status(400).json(v);
    const gate = await rateLimit(`brand-apply:${getClientIp(req)}`, { max: 3, windowSec: 3600 });
    if (!gate.ok) return res.status(429).json({ error: 'rate_limited' });
    const admin = adminClient();
    if (!admin) return res.status(503).json({ error: 'unavailable' });
    const { error } = await admin.from('brand_studio_applications').insert(v);
    if (error) return res.status(502).json({ error: 'save_failed' });
    await notifyTeam(v);
    return res.status(201).json({ ok: true });
  }

  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team) return res.status(403).json({ error: 'team_only' });

  if (req.method === 'GET') {
    const { data, error: e } = await admin.from('brand_studio_applications').select('id, created_at, brand, website, contact_name, email, title, categories, product_count, sells_at, message, status, reviewed_by, reviewed_at').is('deleted_at', null).order('created_at', { ascending: false }).limit(200);
    if (e) return res.status(502).json({ error: 'load_failed' });
    return res.status(200).json({ applications: data || [] });
  }
  const id = typeof body.id === 'string' ? body.id.slice(0, 64) : '';
  if (!id) return res.status(400).json({ error: 'bad_request' });
  const now = new Date().toISOString();
  const patch = req.method === 'DELETE' ? { deleted_at: now } : ['invited', 'declined', 'new'].includes(body.status) ? { status: body.status, reviewed_by: String(user.email).toLowerCase(), reviewed_at: now } : null;
  if (!patch) return res.status(400).json({ error: 'bad_status' });
  const { error: ue } = await admin.from('brand_studio_applications').update(patch).eq('id', id);
  if (ue) return res.status(502).json({ error: 'save_failed' });
  return res.status(200).json({ ok: true });
}
