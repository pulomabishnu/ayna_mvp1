/* global process */
/**
 * Tell the ayna team (ADMIN_EMAILS) when a brand does something in Brand Studio: a message, feedback,
 * a product update, photos, a study, a research request. Internal mail only, so it needs just
 * RESEND_API_KEY (not BRAND_STUDIO_ALERTS, which covers emails to brands). Never throws.
 */
import { teamEmail } from '../_simpleEmail.js';
import { FROM } from '../_email.js';
import { studioUrl } from './alertEmails.js';
import { wantsEmail } from '../partner-profile.js';

export const teamRecipients = () => [...new Set(String(process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean))];
export const teamAlertsOn = () => Boolean(process.env.RESEND_API_KEY) && teamRecipients().length > 0;

/** What kind of submission this is, from its action id. */
export function submissionKind(actionId = '', files = []) {
  const id = String(actionId);
  if (id.startsWith('photos-')) return 'New photos';
  if (id.startsWith('research-')) return 'Research request';
  if (id.startsWith('edit-')) return 'Product update';
  if (id.startsWith('evidence') || id.startsWith('study')) return 'New study or evidence';
  if (files.some((f) => /^image\//.test(f.type || ''))) return 'New photos';
  return 'New submission';
}

export function submissionAlert({ brand, actionId, actionTitle, author, body, links = [], files = [] }) {
  const kind = submissionKind(actionId, files);
  const subject = `${kind} from ${brand}`;
  return {
    subject,
    ...teamEmail({
      title: subject,
      intro: `${author || 'Someone'} sent this for review.`,
      rows: [['For', actionTitle], ['Files', files.length ? `${files.length} (${files.map((f) => f.name).join(', ').slice(0, 160)})` : ''], ['Links', links.slice(0, 5).join(' ')]],
      quote: String(body || '').slice(0, 800),
      cta: { label: 'Review it', href: studioUrl({ view: 'inbox', brand }) },
    }),
  };
}

/** Someone opened their brand's Studio for the first time. */
export function joinedAlert({ brand, email, role }) {
  const subject = `${brand} joined Brand Studio`;
  return { subject, ...teamEmail({ title: subject, intro: `${email} just signed in for the first time.`, rows: [['Role', role === 'owner' ? 'Owner' : role ? 'Member' : '']], cta: { label: 'See Brand access', href: studioUrl({ view: 'access' }) } }) };
}

export async function sendTeamAlert(e, { replyTo, admin = null, fetchImpl = fetch } = {}) {
  try {
    if (!teamAlertsOn()) return false;
    const to = admin ? await wantsEmail(admin, teamRecipients(), 'messages') : teamRecipients();
    if (!to.length) return false;
    const r = await fetchImpl('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: FROM(), to, ...(replyTo ? { reply_to: replyTo } : {}), subject: e.subject, html: e.html, text: e.text }) });
    return r.ok;
  } catch {
    return false;
  }
}
