/**
 * Brand Studio alert email for a new message in a brand's thread (milestones go in the weekly
 * email). Same look as the weekly email.
 * No shopper data and no health details. Pure, so tests and previews show exactly what is sent.
 */
/* global process */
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
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function layout({ title, intro, quote, lines = [], cta, foot }) {
  const html = `<!doctype html><html><body style="margin:0;background:#ffedac;font:15px/1.55 Arial,sans-serif;color:#3e2723">
<div style="display:none;max-height:0;overflow:hidden">${esc(intro)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff8dc;border-radius:16px">
<tr><td style="padding:26px 28px 6px"><b style="font-size:22px">ayna</b> <span style="color:#8a3b62;font-weight:700">Brand Studio</span></td></tr>
<tr><td style="padding:6px 28px 24px"><h1 style="margin:10px 0 6px;font:800 22px Arial,sans-serif">${esc(title)}</h1>
<p style="margin:0">${esc(intro)}</p>
${quote ? `<blockquote style="margin:16px 0;padding:12px 16px;background:#fff1c1;border-radius:12px;white-space:pre-wrap">${esc(quote)}</blockquote>` : ''}
${lines.length ? `<ul style="margin:14px 0 0;padding-left:20px">${lines.map((l) => `<li style="margin:6px 0">${esc(l)}</li>`).join('')}</ul>` : ''}
<p style="margin:22px 0 8px"><a href="${cta.href}" style="display:inline-block;background:#3e2723;color:#ffedac;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px">${esc(cta.label)}</a></p>
<p style="margin:16px 0 0;font-size:13px;color:#6b5550">${esc(foot)}</p></td></tr></table>
<p style="font-size:12px;color:#6b5550;margin:14px 0 0">${ADDRESS}</p>
</td></tr></table></body></html>`;
  const text = `${title}\n\n${intro}${quote ? `\n\n"${quote}"` : ''}${lines.length ? `\n\n${lines.map((l) => `- ${l}`).join('\n')}` : ''}\n\n${cta.label}: ${cta.href}\n\n${foot}\n\n${ADDRESS}`;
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
  const foot = fromBrand ? 'Reply in Brand Studio so the whole thread stays in one place.' : 'Reply in Brand Studio so your whole team can see the thread. You get this email when the ayna team writes to you; to stop these emails, reply "stop".';
  return { subject, ...layout({ title: fromBrand ? `New ${kind} from ${brand}` : 'You have a new message', intro, quote: snippet, cta: { label: 'Open the conversation', href: studioUrl({ view: 'messages', brand: fromBrand ? brand : '' }) }, foot }) };
}

/** Invite to a brand's Brand Studio. inviter: the person's name, or '' when the ayna team invites. */
export function inviteEmail({ brand, email, inviter = '', fromTeam = false }) {
  const who = fromTeam ? 'The ayna team' : inviter || 'A teammate';
  const subject = fromTeam ? `You're invited to ${brand} on ayna Brand Studio` : `${who} invited you to ${brand} on ayna Brand Studio`;
  return {
    subject,
    ...layout({
      title: `Join ${brand} on ayna Brand Studio`,
      intro: `${who} invited you to ${brand}'s Brand Studio. See how shoppers find your products on ayna and what to fix first.`,
      lines: [`Open Brand Studio and sign in with ${email}.`, 'Use Continue with Google, or create a password with this email.', 'Add your name, and you are in.'],
      cta: { label: 'Open Brand Studio', href: studioUrl({ brand }) },
      foot: 'Not expecting this? You can ignore this email. Questions? Reply to this email.',
    }),
  };
}
