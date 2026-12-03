/* global process */
/**
 * /api/partner-members: the ayna team invites brand people to Partner Studio.
 *
 *   GET                      Everyone with access, newest first (add ?all=1 to include removed).
 *   POST  { email, brand, role }  Give an email access to one brand.
 *   PATCH { id }             Remove access (sets revoked_at; the row is kept as a record).
 *
 * Team only: a confirmed @aynahealth.co admin (isAdminUser). Brand members get 403.
 * Off (404) unless PARTNER_STUDIO_ENABLED=1 and PARTNER_STUDIO_BRAND_ACCESS=1.
 * Writes public.partner_brand_members with the service role; the browser never
 * reads that table. Sends no email: the page gives the team a message to send.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor, brandAccessOn } from './_partnerStudio/access.js';
import { brandList } from './partner-studio.js';
import { SEAT_LIMIT } from './_partnerStudio/billing.js';

const ROLES = ['owner', 'member'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function headers(res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

/** Pure validation of an invite. `brands` is the list of brand names ayna knows. Exported for tests. */
export function validateInvite(input, brands) {
  const email = typeof input?.email === 'string' ? input.email.trim().toLowerCase() : '';
  if (!email || email.length > 254 || !EMAIL.test(email)) return { error: 'bad_email' };
  if (email.endsWith('@aynahealth.co')) return { error: 'team_email' };
  const brand = typeof input?.brand === 'string' ? input.brand.trim() : '';
  if (!brand || !brands.includes(brand)) return { error: 'unknown_brand' };
  const role = ROLES.includes(input?.role) ? input.role : 'member';
  return { email, brand, role };
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1' || !brandAccessOn()) return res.status(404).json({ error: 'not_found' });
  headers(res);
  if (!['GET', 'POST', 'PATCH'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST, PATCH');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team) return res.status(403).json({ error: 'forbidden' });
  const me = String(user.email).toLowerCase();

  if (req.method === 'POST') {
    const v = validateInvite(req.body || {}, brandList().map((b) => b.name));
    if (v.error) return res.status(400).json(v);
    const { data: existing, error: exErr } = await admin.from('partner_brand_members').select('id').eq('email', v.email).eq('brand', v.brand).is('revoked_at', null);
    if (exErr) return res.status(502).json({ error: 'load_failed' });
    if (existing?.length) return res.status(409).json({ error: 'already_has_access' });
    // $39 plan: up to SEAT_LIMIT people per brand. Revoke someone to free a spot.
    const { count: seats, error: seatErr } = await admin.from('partner_brand_members').select('id', { count: 'exact', head: true }).eq('brand', v.brand).is('revoked_at', null);
    if (seatErr) return res.status(502).json({ error: 'load_failed' });
    if ((seats || 0) >= SEAT_LIMIT) return res.status(409).json({ error: 'seat_limit', limit: SEAT_LIMIT });
    const row = { email: v.email, brand: v.brand, role: v.role, invited_by: me };
    const { data, error: insErr } = await admin.from('partner_brand_members').insert(row).select('id, email, brand, role, invited_by, created_at, revoked_at');
    if (insErr) return res.status(502).json({ error: 'save_failed' });
    return res.status(201).json({ member: data?.[0] || row });
  }

  if (req.method === 'PATCH') {
    const { id } = req.body || {};
    if (typeof id !== 'string' || !id) return res.status(400).json({ error: 'bad_request' });
    const { error: upErr } = await admin.from('partner_brand_members').update({ revoked_at: new Date().toISOString() }).eq('id', id).is('revoked_at', null);
    if (upErr) return res.status(502).json({ error: 'save_failed' });
    return res.status(200).json({ ok: true });
  }

  // GET
  let q = admin.from('partner_brand_members').select('id, email, brand, role, invited_by, created_at, revoked_at').order('created_at', { ascending: false }).limit(500);
  if (req.query?.all !== '1') q = q.is('revoked_at', null);
  const { data, error: selErr } = await q;
  if (selErr) return res.status(502).json({ error: 'load_failed' });
  return res.status(200).json({ members: data || [] });
}
