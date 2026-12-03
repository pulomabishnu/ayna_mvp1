/* global process */
/**
 * Weekly Brand Studio email, ayna team only.
 *
 *   POST /api/partner-digest { brand, digest: { subject, sections, empty, weekOf }, send?: false }
 *     send false (default): returns the exact email (subject, html, text) and who would get it.
 *     send true: sends it to the brand's people, only when BRAND_STUDIO_DIGEST_SEND=1 and
 *     RESEND_API_KEY are set. Off by default: Ameera approves the email text before anything is sent.
 *
 * The digest is built in the browser by the same engine as Reports > Weekly summary, so the
 * preview, the page and the email always match. Recipients come from partner_brand_members.
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { rateLimit } from './_rateLimit.js';
import { digestEmail } from './_partnerStudio/digestEmail.js';
import { FROM, REPLY_TO } from './_email.js';

export const digestSendOn = () => process.env.BRAND_STUDIO_DIGEST_SEND === '1' && Boolean(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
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
  const to = [...new Set((members || []).map((m) => String(m.email || '').toLowerCase()).filter(Boolean))];
  const email = digestEmail({ ...body.digest, brand });
  if (!body.send) return res.status(200).json({ ...email, to, sendEnabled: digestSendOn() });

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
  return res.status(200).json({ sent: to.length });
}
