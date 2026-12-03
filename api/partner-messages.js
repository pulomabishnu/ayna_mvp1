/* global process */
/**
 * Brand Studio messages: one shared thread per brand between the ayna team and
 * that brand's people. Everyone on the ayna team (ADMIN_EMAILS) and everyone
 * invited to the brand can read and post. Nobody sees another brand's thread.
 *
 *   GET  /api/partner-messages?brand=X        the latest 200 messages, oldest first
 *   POST /api/partner-messages { brand, body, topic } post a message (1 to 2000 characters);
 *        needs your name saved first (/api/partner-profile), else 409 name_required
 *        topic: 'question' (general question), 'feedback', 'product_update' or 'other'
 *   PATCH  { brand, id, body, topic? }  edit your own message (marked "edited")
 *   DELETE { brand, id }               delete your own message; the ayna team can delete any message
 *        Deleting hides the message (deleted_at); it is never shown again.
 *
 * Off (404) unless PARTNER_STUDIO_ENABLED=1 and PARTNER_STUDIO_MESSAGES=1, and
 * the migration 20261203130000_brand_studio_messages.sql has been applied.
 * Alert emails: when BRAND_STUDIO_ALERTS=1 and RESEND_API_KEY are set, a new message emails the
 * other side (the brand's people, or the ayna team in ADMIN_EMAILS), at most once per thread per
 * 10 minutes. Off by default until the email text is approved. A failed email never blocks a message.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor, canOpen } from './_partnerStudio/access.js';
import { rateLimit } from './_rateLimit.js';
import { messageAlertEmail } from './_partnerStudio/alertEmails.js';
import { FROM, REPLY_TO } from './_email.js';
import { nameFor, wantsEmail } from './partner-profile.js';

export const messagesOn = () => process.env.PARTNER_STUDIO_ENABLED === '1' && process.env.PARTNER_STUDIO_MESSAGES === '1';
export const MAX_BODY = 2000;
export const TOPICS = ['question', 'feedback', 'product_update', 'other'];
export const alertsOn = () => process.env.BRAND_STUDIO_ALERTS === '1' && Boolean(process.env.RESEND_API_KEY);

/** Email the other side about a new message. Never throws. */
export async function notifyThread({ admin, brand, side, author, topic, body, fetchImpl = fetch }) {
  try {
    const toSide = side === 'ayna' ? 'brand' : 'ayna';
    // Emails to the ayna team are internal, so they only need Resend. Emails to brands wait for BRAND_STUDIO_ALERTS.
    if (toSide === 'brand' ? !alertsOn() : !process.env.RESEND_API_KEY) return { sent: 0, reason: 'off' };
    let to = [];
    if (toSide === 'brand') {
      const { data } = await admin.from('partner_brand_members').select('email').eq('brand', brand).is('revoked_at', null);
      to = (data || []).map((m) => String(m.email || '').toLowerCase());
    } else {
      to = String(process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim().toLowerCase());
    }
    to = await wantsEmail(admin, [...new Set(to.filter(Boolean))], 'messages');
    if (!to.length) return { sent: 0, reason: 'no_recipients' };
    // Brands get at most one email per thread per 10 minutes; the team hears about every message.
    const gate = await rateLimit(`msg-alert:${brand}:${toSide}`, toSide === 'brand' ? { max: 1, windowSec: 600 } : { max: 60, windowSec: 3600 });
    if (!gate.ok) return { sent: 0, reason: 'recent' };
    const e = messageAlertEmail({ brand, toSide, author, topic, body });
    const r = await fetchImpl('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM(), reply_to: REPLY_TO(), to, subject: e.subject, html: e.html, text: e.text }) });
    return { sent: r.ok ? to.length : 0, reason: r.ok ? 'ok' : 'send_failed' };
  } catch {
    return { sent: 0, reason: 'error' };
  }
}

/** Pure: a clean message body, or null when it is empty or too long. */
export function cleanBody(raw) {
  const s = String(raw ?? '').replace(/\r\n/g, '\n').split('').filter((c) => c === '\n' || c === '\t' || c.charCodeAt(0) >= 32).join('').trim();
  return s && s.length <= MAX_BODY ? s : null;
}

/** Pure: what the browser receives. The name shown is the part before @; the full email only to the ayna team. */
export function publicMessage(row, { team, viewer = '' }) {
  const email = String(row.author_email || '');
  return { id: row.id, side: row.author_side, author: row.author_name || email.split('@')[0], email: team ? email : undefined, topic: TOPICS.includes(row.topic) ? row.topic : 'question', body: row.body, at: row.created_at, edited: row.edited_at || null, mine: Boolean(viewer) && email.toLowerCase() === String(viewer).toLowerCase() };
}

const COLS = 'id, author_email, author_side, author_name, topic, body, created_at, edited_at';

export default async function handler(req, res) {
  if (!messagesOn()) return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (!['GET', 'POST', 'PATCH', 'DELETE'].includes(req.method)) { res.setHeader('Allow', 'GET, POST, PATCH, DELETE'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  const body = req.method !== 'GET' ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {}) : {};
  const brand = String((req.method !== 'GET' ? body.brand : req.query?.brand) || '').slice(0, 120);
  if (!brand || !canOpen(access, brand)) return res.status(403).json({ error: 'forbidden' });
  const team = Boolean(access.team);
  const viewer = String(user.email || '').toLowerCase();

  if (req.method === 'GET') {
    const { data, error: e } = await admin.from('brand_studio_messages').select(COLS).eq('brand', brand).is('deleted_at', null).order('created_at', { ascending: false }).limit(200);
    if (e) return res.status(502).json({ error: 'load_failed' });
    return res.status(200).json({ messages: (data || []).reverse().map((r) => publicMessage(r, { team, viewer })) });
  }

  if (req.method === 'PATCH' || req.method === 'DELETE') {
    const id = String(body.id || '').slice(0, 64);
    if (!id) return res.status(400).json({ error: 'bad_id' });
    const { data: found, error: fe } = await admin.from('brand_studio_messages').select(COLS).eq('id', id).eq('brand', brand).is('deleted_at', null).limit(1);
    if (fe) return res.status(502).json({ error: 'load_failed' });
    const row = found?.[0];
    if (!row) return res.status(404).json({ error: 'not_found' });
    const own = String(row.author_email).toLowerCase() === viewer;
    // Only the author edits; the author or the ayna team deletes.
    if (req.method === 'PATCH' ? !own : !(own || team)) return res.status(403).json({ error: 'not_yours' });
    const now = new Date().toISOString();
    if (req.method === 'DELETE') {
      const { error: de } = await admin.from('brand_studio_messages').update({ deleted_at: now }).eq('id', id).eq('brand', brand);
      if (de) return res.status(502).json({ error: 'save_failed' });
      return res.status(200).json({ deleted: id });
    }
    const text = cleanBody(body.body);
    if (!text) return res.status(400).json({ error: 'bad_body', max: MAX_BODY });
    const patch = { body: text, edited_at: now, ...(TOPICS.includes(body.topic) ? { topic: body.topic } : {}) };
    const { error: ue } = await admin.from('brand_studio_messages').update(patch).eq('id', id).eq('brand', brand);
    if (ue) return res.status(502).json({ error: 'save_failed' });
    return res.status(200).json({ message: publicMessage({ ...row, ...patch }, { team, viewer }) });
  }

  const text = cleanBody(body.body);
  if (!text) return res.status(400).json({ error: 'bad_body', max: MAX_BODY });
  const limit = await rateLimit(`partner-messages:${user.id}`, { max: 30, windowSec: 3600 });
  if (!limit.ok) return res.status(429).json({ error: 'rate_limited' });
  const topic = TOPICS.includes(body.topic) ? body.topic : 'question';
  // Every message carries the writer's name, asked for at sign-in.
  const authorName = await nameFor(admin, viewer);
  if (!authorName) return res.status(409).json({ error: 'name_required' });
  const row = { brand, author_email: viewer, author_side: team ? 'ayna' : 'brand', author_name: authorName, topic, body: text };
  const { data, error: e } = await admin.from('brand_studio_messages').insert(row).select(COLS);
  if (e) return res.status(502).json({ error: 'save_failed' });
  await notifyThread({ admin, brand, side: row.author_side, author: authorName, topic, body: text });
  return res.status(201).json({ message: publicMessage(data?.[0] || { ...row, created_at: new Date().toISOString() }, { team, viewer }) });
}
