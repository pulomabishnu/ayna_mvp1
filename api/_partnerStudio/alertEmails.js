/**
 * Brand Studio alert email for a new message in a brand's thread (milestones go in the weekly
 * email). Same look as the weekly email.
 * No shopper data and no health details. Pure, so tests and previews show exactly what is sent.
 */
/* global process */
import { simpleEmail, line, box } from '../_simpleEmail.js';
export const STUDIO = 'https://www.aynahealth.co/brand-studio';
/** Where email buttons open Brand Studio. BRAND_STUDIO_URL overrides it (a preview link while testing). */
export function studioUrl(params = {}) {
  let u;
  try { u = new URL(process.env.BRAND_STUDIO_URL || STUDIO); } catch { u = new URL(STUDIO); }
  for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
  return u.toString();
}
const ADDRESS = 'ayna, 312 West 119th St, New York, NY 10026';
const TOPIC = { question: 'question', feedback: 'feedback', product_update: 'product update', other: 'message' };
const A_TOPIC = { question: 'a question', feedback: 'feedback', product_update: 'a product update', other: 'a message' };
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function layout({ title, intro, quote, lines = [], cta, foot, footLink = null }) {
  const blocks = [line(esc(intro))];
  if (quote) blocks.push(box(`<span style="white-space:pre-wrap">${esc(quote)}</span>`));
  if (lines.length) blocks.push(line(lines.map(esc).join('<br>'), { muted: true, size: 14 }));
  const html = simpleEmail({ preheader: intro, tag: 'Brand Studio', title, blocks, cta, foot, footLink });
  const text = `${title}\n\n${intro}${quote ? `\n\n"${quote}"` : ''}${lines.length ? `\n\n${lines.join('\n')}` : ''}\n\n${cta.label}: ${cta.href}\n\n${foot}${footLink ? `\n${footLink.label}: ${footLink.href}` : ''}\n${ADDRESS}`;
  return { html, text };
}

/** A new message in a brand's thread. toSide: 'brand' (the brand's people) or 'ayna' (the ayna team). */
export function messageAlertEmail({ brand, toSide, author, topic, body }) {
  const kind = TOPIC[topic] || 'message';
  const aKind = A_TOPIC[topic] || 'a message';
  const who = cap(String(author || ''));
  const snippet = String(body || '').slice(0, 600) + (String(body || '').length > 600 ? '…' : '');
  const fromBrand = toSide === 'ayna';
  const subject = fromBrand ? `New ${kind} from ${brand} in Brand Studio` : `New ${kind} from the ayna team`;
  const intro = fromBrand ? `${who || 'Someone'} at ${brand} sent ${aKind}:` : `${who ? `${who} from the ayna team` : 'The ayna team'} sent you ${aKind}:`;
  const foot = fromBrand ? 'Reply in Brand Studio.' : 'Reply in Brand Studio so your team sees it.';
  const footLink = { label: 'Turn off these emails', href: studioUrl({ view: 'account', brand: fromBrand ? brand : '' }) };
  return { subject, ...layout({ title: fromBrand ? `New ${kind} from ${brand}` : 'New message', intro, quote: snippet, cta: { label: 'Reply', href: studioUrl({ view: 'messages', brand: fromBrand ? brand : '' }) }, foot, footLink }) };
}

/** Invite to a brand's Brand Studio. inviter: the person's name, or '' when the ayna team invites. */
export function inviteEmail({ brand, email, inviter = '', fromTeam = false }) {
  const who = fromTeam ? 'The ayna team' : inviter || 'A teammate';
  const subject = fromTeam ? `You're invited to ${brand} on ayna Brand Studio` : `${who} invited you to ${brand} on ayna Brand Studio`;
  return {
    subject,
    ...layout({
      title: "You're in.",
      intro: `${who} added you to ${brand} on Brand Studio. See how shoppers find your products and what to fix first.`,
      lines: [`Sign in with ${email}.`],
      cta: { label: 'Open Brand Studio', href: studioUrl({ brand }) },
      foot: 'Not expecting this? Ignore it. Questions? Just reply.',
    }),
  };
}
