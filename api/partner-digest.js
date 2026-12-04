/* global process */
/**
 * Weekly Brand Studio email, ayna team only.
 *
 *   POST /api/partner-digest { brand, digest: { subject, sections, empty, weekOf }, send?: false }
 *     send false (default): returns the exact email (subject, html, text) and who would get it.
 *     send true: sends it to the brand's people, only when BRAND_STUDIO_DIGEST_SEND=1 and
 *     RESEND_API_KEY are set. Off by default: Ameera approves the email text before anything is sent.
 *
 * Milestones: the browser sends the brand's reached milestones; only ones not emailed before
 * (brand_studio_notices) go in, as "New milestones", and are recorded once the email is sent.
 *
 * The digest is built in the browser by the same engine as Reports > Weekly summary, so the
 * preview, the page and the email always match. Recipients come from partner_brand_members.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { rateLimit } from './_rateLimit.js';
import { digestEmail } from './_partnerStudio/digestEmail.js';
import { FROM, REPLY_TO } from './_email.js';
import { wantsEmail } from './partner-profile.js';
import { createClient } from '@supabase/supabase-js';
import { brandViewData } from './partner-studio.js';
import { brandIntel } from '../src/partnerStudio/engine/intel.js';
import { buildDigest } from '../src/partnerStudio/engine/digest.js';
import { alertsFor } from '../src/partnerStudio/engine/history.js';

export const digestSendOn = () => process.env.BRAND_STUDIO_DIGEST_SEND === '1' && Boolean(process.env.RESEND_API_KEY);

/** Monday of this week (UTC), YYYY-MM-DD: one weekly email per brand per week. */
export const weekKey = (now = new Date()) => { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };

/**
 * Weekly send on a schedule (Vercel cron, Mondays). Every brand with at least one person who has
 * signed in gets its summary, built by the same engine as Reports > Weekly summary. Sent at most
 * once per brand per week (recorded in brand_studio_notices as weekly:<monday>), and only to people
 * who haven't turned the weekly email off.
 */
export async function runWeekly({ admin, now = new Date(), send }) {
  const week = weekKey(now);
  const { data: rows, error } = await admin.from('partner_brand_members').select('brand, email, joined_at').is('revoked_at', null);
  if (error) return { error: 'load_failed' };
  const byBrand = new Map();
  for (const r of rows || []) { if (!byBrand.has(r.brand)) byBrand.set(r.brand, { all: [], joined: false }); const b = byBrand.get(r.brand); b.all.push(r.email); if (r.joined_at) b.joined = true; }
  const out = [];
  for (const [brand, b] of byBrand) {
    if (!b.joined) { out.push({ brand, skipped: 'nobody_joined' }); continue; }
    const key = `weekly:${week}`;
    const { data: done } = await admin.from('brand_studio_notices').select('key').eq('brand', brand).eq('key', key).limit(1);
    if (done?.length) { out.push({ brand, skipped: 'already_sent' }); continue; }
    const to = await wantsEmail(admin, b.all, 'weekly');
    if (!to.length) { out.push({ brand, skipped: 'all_opted_out' }); continue; }
    try {
      const data = await brandViewData(brand, admin);
      const intel = brandIntel(data, brand);
      if (!intel?.own?.length) { out.push({ brand, skipped: 'no_products' }); continue; }
      const cats = [...new Set(intel.own.map((p) => p.category))];
      const since = new Date(now.getTime() - 7 * 86400000).toISOString();
      const { data: subs } = await admin.from('partner_submissions').select('action_title, status, created_at').eq('brand', brand).is('deleted_at', null).gte('created_at', since).limit(20);
      const edits = (subs || []).map((x) => ({ title: String(x.action_title || '').replace(/^(Product information update|Research summary request|Photos): /, ''), status: x.status }));
      const digest = buildDigest({ intel, alerts: alertsFor(data.history || [], brand, { categories: cats }), edits, weekOf: week });
      const email = digestEmail({ ...digest, brand });
      const ok = await send({ to, email });
      if (ok) await admin.from('brand_studio_notices').upsert([{ brand, key }], { onConflict: 'brand,key' });
      out.push({ brand, sent: ok ? to.length : 0 });
    } catch (e) {
      out.push({ brand, error: String(e?.message || e).slice(0, 120) });
    }
  }
  return { week, brands: out };
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'GET' && (req.query?.cron === '1' || /[?&]cron=1/.test(req.url || ''))) {
    const secret = process.env.CRON_SECRET;
    if (!secret || req.headers?.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'unauthorized' });
    if (!digestSendOn()) return res.status(200).json({ skipped: 'sending_off' });
    const admin = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }) : null;
    if (!admin) return res.status(503).json({ error: 'unavailable' });
    const send = async ({ to, email }) => {
      const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM(), reply_to: REPLY_TO(), to, subject: email.subject, html: email.html, text: email.text }) });
      return r.ok;
    };
    return res.status(200).json(await runWeekly({ admin, send }));
  }
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team) return res.status(403).json({ error: 'team_only' });
  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {};
  const brand = String(body.brand || '').slice(0, 120);
  if (!brand || !body.digest) return res.status(400).json({ error: 'bad_request' });

  const { data: members, error: me } = await admin.from('partner_brand_members').select('email').eq('brand', brand).is('revoked_at', null);
  if (me) return res.status(502).json({ error: 'load_failed' });
  const to = await wantsEmail(admin, (members || []).map((m) => m.email), 'weekly');
  // Milestones not emailed before. If the notices table can't be read, leave them out rather than repeat them.
  const offered = (Array.isArray(body.milestones) ? body.milestones : []).slice(0, 12).map((m) => ({ key: String(m.key || '').slice(0, 60), title: String(m.title || '').slice(0, 120), detail: String(m.detail || '').slice(0, 200) })).filter((m) => m.key && m.title);
  let fresh = [];
  if (offered.length) {
    const { data: seen, error: ne } = await admin.from('brand_studio_notices').select('key').eq('brand', brand);
    if (!ne) { const done = new Set((seen || []).map((r) => r.key)); fresh = offered.filter((m) => !done.has(m.key)); }
  }
  const sections = [...(fresh.length ? [{ title: 'New milestones', lines: fresh.map((m) => (m.detail ? `${m.title}. ${m.detail}` : m.title)) }] : []), ...(body.digest.sections || [])];
  const subject = fresh.length && body.digest.empty ? `Brand Studio: ${fresh[0].title.charAt(0).toLowerCase()}${fresh[0].title.slice(1)}` : body.digest.subject;
  const email = digestEmail({ ...body.digest, subject, sections, brand });
  if (!body.send) return res.status(200).json({ ...email, to, sendEnabled: digestSendOn(), milestones: fresh.map((m) => m.key) });

  if (!digestSendOn()) return res.status(409).json({ error: 'sending_off' });
  if (!to.length) return res.status(409).json({ error: 'no_recipients' });
  const limit = await rateLimit(`partner-digest:${brand}`, { max: 2, windowSec: 86400 });
  if (!limit.ok) return res.status(429).json({ error: 'rate_limited' });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM(), reply_to: REPLY_TO(), to, subject: email.subject, html: email.html, text: email.text }),
  });
  if (!r.ok) return res.status(502).json({ error: 'send_failed' });
  if (fresh.length) await admin.from('brand_studio_notices').upsert(fresh.map((m) => ({ brand, key: m.key })), { onConflict: 'brand,key' });
  return res.status(200).json({ sent: to.length });
}
