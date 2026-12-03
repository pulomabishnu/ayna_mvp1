/* global process */
/**
 * /api/partner-members: who can open each brand's Brand Studio.
 *
 *   GET   ?brand=X                 People on that brand (the ayna team can omit brand to see everyone;
 *                                  add ?all=1 to include removed). Returns canManage and the seat limit.
 *   POST  { email, brand, role }   Give an email access to a brand and email them an invite.
 *   PATCH { id, action }           action 'remove' (default): remove access (revoked_at, row kept).
 *                                  action 'resend': email the invite again (3 a day per person).
 *
 * Who may manage: the ayna team (any brand, any role) and a brand's owners (their own brand,
 * members only, never themselves). Everyone on a brand can see its list. Up to SEAT_LIMIT
 * people per brand. Off (404) unless PARTNER_STUDIO_ENABLED=1 and PARTNER_STUDIO_BRAND_ACCESS=1.
 * Invite emails only go out when BRAND_STUDIO_INVITES=1 and RESEND_API_KEY are set (off until the
 * text is approved); otherwise the page gives a message to copy and send.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor, brandAccessOn } from './_partnerStudio/access.js';
import { brandList } from './partner-studio.js';
import { SEAT_LIMIT } from './_partnerStudio/billing.js';
import { rateLimit } from './_rateLimit.js';
import { inviteEmail } from './_partnerStudio/alertEmails.js';
import { FROM, REPLY_TO } from './_email.js';
import { nameFor } from './partner-profile.js';

const ROLES = ['owner', 'member'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COLS = 'id, email, brand, role, invited_by, created_at, revoked_at, joined_at, last_invited_at';
export const invitesOn = () => process.env.BRAND_STUDIO_INVITES === '1' && Boolean(process.env.RESEND_API_KEY);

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

/** Email one invite. Never throws; true when it was sent. */
export async function sendInvite({ row, inviter, fromTeam, fetchImpl = fetch }) {
  if (!invitesOn()) return false;
  try {
    const e = inviteEmail({ brand: row.brand, email: row.email, inviter, fromTeam });
    const r = await fetchImpl('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM(), reply_to: REPLY_TO(), to: [row.email], subject: e.subject, html: e.html, text: e.text }) });
    return r.ok;
  } catch {
    return false;
  }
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
  const team = Boolean(access.team);
  if (!team && !access.brands.length) return res.status(403).json({ error: 'forbidden' });
  const me = String(user.email).toLowerCase();
  const body = req.method !== 'GET' ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {}) : {};

  /** Can this person manage people on `brand`? The team always; a brand's owners for their own brand. */
  const manages = async (brand) => {
    if (team) return true;
    if (!access.brands.includes(brand)) return false;
    const { data } = await admin.from('partner_brand_members').select('role, email').eq('email', me).eq('brand', brand).is('revoked_at', null);
    return (data || []).some((r) => r.role === 'owner' && String(r.email).toLowerCase() === me);
  };
  const inviterName = async () => (team ? '' : (await nameFor(admin, me)) || me.split('@')[0]);

  if (req.method === 'POST') {
    const v = validateInvite(body, brandList().map((b) => b.name));
    if (v.error) return res.status(400).json(v);
    if (!(await manages(v.brand))) return res.status(403).json({ error: 'owner_only' });
    if (!team) v.role = 'member';
    const { data: existing, error: exErr } = await admin.from('partner_brand_members').select('id').eq('email', v.email).eq('brand', v.brand).is('revoked_at', null);
    if (exErr) return res.status(502).json({ error: 'load_failed' });
    if (existing?.length) return res.status(409).json({ error: 'already_has_access' });
    // $39 plan: up to SEAT_LIMIT people per brand. Remove someone to free a spot.
    const { count: seats, error: seatErr } = await admin.from('partner_brand_members').select('id', { count: 'exact', head: true }).eq('brand', v.brand).is('revoked_at', null);
    if (seatErr) return res.status(502).json({ error: 'load_failed' });
    if ((seats || 0) >= SEAT_LIMIT) return res.status(409).json({ error: 'seat_limit', limit: SEAT_LIMIT });
    const row = { email: v.email, brand: v.brand, role: v.role, invited_by: me };
    const { data, error: insErr } = await admin.from('partner_brand_members').insert(row).select(COLS);
    if (insErr) return res.status(502).json({ error: 'save_failed' });
    const member = data?.[0] || row;
    const emailed = await sendInvite({ row: member, inviter: await inviterName(), fromTeam: team });
    if (emailed && member.id) { member.last_invited_at = new Date().toISOString(); await admin.from('partner_brand_members').update({ last_invited_at: member.last_invited_at }).eq('id', member.id); }
    return res.status(201).json({ member, emailed });
  }

  if (req.method === 'PATCH') {
    const id = typeof body.id === 'string' ? body.id : '';
    const action = body.action === 'resend' ? 'resend' : 'remove';
    if (!id) return res.status(400).json({ error: 'bad_request' });
    const { data: found, error: fErr } = await admin.from('partner_brand_members').select(COLS).eq('id', id).is('revoked_at', null).limit(1);
    if (fErr) return res.status(502).json({ error: 'load_failed' });
    const row = (found || []).find((r) => r.id === id);
    if (!row) return res.status(404).json({ error: 'not_found' });
    if (!(await manages(row.brand))) return res.status(403).json({ error: 'owner_only' });
    if (action === 'resend') {
      if (!invitesOn()) return res.status(409).json({ error: 'sending_off' });
      const gate = await rateLimit(`partner-invite:${id}`, { max: 3, windowSec: 86400 });
      if (!gate.ok) return res.status(429).json({ error: 'rate_limited' });
      if (!(await sendInvite({ row, inviter: await inviterName(), fromTeam: team }))) return res.status(502).json({ error: 'send_failed' });
      const at = new Date().toISOString();
      await admin.from('partner_brand_members').update({ last_invited_at: at }).eq('id', id);
      return res.status(200).json({ ok: true, last_invited_at: at });
    }
    if (!team && String(row.email).toLowerCase() === me) return res.status(409).json({ error: 'self' });
    const { error: upErr } = await admin.from('partner_brand_members').update({ revoked_at: new Date().toISOString() }).eq('id', id).is('revoked_at', null);
    if (upErr) return res.status(502).json({ error: 'save_failed' });
    return res.status(200).json({ ok: true });
  }

  // GET
  const brand = typeof req.query?.brand === 'string' ? req.query.brand : '';
  if (!team && (!brand || !access.brands.includes(brand))) return res.status(403).json({ error: 'forbidden' });
  let q = admin.from('partner_brand_members').select(COLS).order('created_at', { ascending: false }).limit(500);
  if (brand) q = q.eq('brand', brand);
  if (req.query?.all !== '1' || !team) q = q.is('revoked_at', null);
  const { data, error: selErr } = await q;
  if (selErr) return res.status(502).json({ error: 'load_failed' });
  const members = (data || []).map((r) => (team ? r : { id: r.id, email: r.email, role: r.role, created_at: r.created_at, joined_at: r.joined_at || null, last_invited_at: r.last_invited_at || null, invited_by: r.invited_by }));
  return res.status(200).json({ members, canManage: brand ? await manages(brand) : team, limit: SEAT_LIMIT, emailOn: invitesOn(), me });
}
