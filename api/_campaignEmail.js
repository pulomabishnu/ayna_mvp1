/* global process */
/**
 * Free product campaign emails: one renderer for the announcement and every
 * transactional message, so they all look the same.
 *
 * Look (Dec 3): the shared ayna email design in api/_emailDesign.js, photo-led,
 * centered and short. Tables + inline styles.
 *
 * Sending goes through Resend (already used by api/contact.js). Nothing is
 * sent unless RESEND_API_KEY is set.
 */

import { renderShell, headline, lead, kicker, button, photo } from './_emailDesign.js';

export const SITE_URL = (process.env.SITE_URL || 'https://www.aynahealth.co').replace(/\/+$/, '');

// Theme v3 (src/styles/theme-v3.css): butter page, espresso ink, sky + rose.
const INK = '#3e2723';
const SOFT = '#6b524d';
const PAGE = '#ffedac';
const ROSE = '#f7badd';
const DISPLAY = "'ayna Display','Bricolage Grotesque','Helvetica Neue',Arial,sans-serif";
const UI = "'Figtree','Helvetica Neue',Arial,sans-serif";

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function campaignUrl(path = '/free-product', source = 'email') {
  const sep = path.includes('?') ? '&' : '?';
  return `${SITE_URL}${path}${sep}utm_source=${encodeURIComponent(source)}&utm_campaign=free-product-2026`;
}

/* Dec 3 (founder): same look as every other ayna email (api/_emailDesign.js): photo-led, centered, short. */
const p = (html, extra = '') =>
  `<p style="margin:0 auto 16px;max-width:420px;font:400 16px/1.55 ${UI};color:${INK};text-align:center;${extra}">${html}</p>`;
const small = (html) => p(html, `font-size:13px;line-height:1.5;color:${SOFT};margin-top:14px`);

/** Numbered steps in one narrow column. */
function steps(items) {
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px auto 4px;max-width:400px;text-align:left">
    ${items.map(([title, body], i) => `
    <tr>
      <td width="40" valign="top" style="padding:0 12px 14px 0">
        <div style="width:28px;height:28px;border-radius:99px;background:${ROSE};text-align:center;font:700 14px/28px ${UI};color:${INK}">${i + 1}</div>
      </td>
      <td valign="top" style="padding:3px 0 14px;font:400 15px/22px ${UI};color:${INK}"><b>${title}</b> ${body}</td>
    </tr>`).join('')}
  </table>`;
}

/** The product, centered: a white tile with the photo, brand and name. */
function productCard(product) {
  if (!product) return '';
  const img = product.image && /^https:\/\//.test(product.image)
    ? `<img src="${escapeHtml(product.image)}" width="150" height="150" alt="${escapeHtml(product.name)}" style="display:block;margin:0 auto;width:150px;height:150px;object-fit:contain;border:0">`
    : '';
  return `
  <table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:4px auto 20px">
    <tr><td align="center" style="text-align:center">
      ${img ? `<div style="display:inline-block;background:#ffffff;border-radius:18px;padding:14px;margin:0 0 12px">${img}</div>` : ''}
      ${product.brand ? `<div style="font:700 12px/16px ${UI};color:${SOFT};letter-spacing:.12em;text-transform:uppercase">${escapeHtml(product.brand)}</div>` : ''}
      <div style="margin-top:4px;font:700 22px/26px ${DISPLAY};color:${INK}">${escapeHtml(product.name)}</div>
    </td></tr>
  </table>`;
}

function footerHtml({ reason, unsubscribeUrl }) {
  const address = process.env.CAMPAIGN_POSTAL_ADDRESS || '{{COMPANY_POSTAL_ADDRESS}}';
  return `${reason}<br>
<a href="${SITE_URL}/privacy-policy" style="color:${INK}">Privacy</a> · <a href="${SITE_URL}/terms-of-use" style="color:${INK}">Terms</a> · <a href="${SITE_URL}/contact" style="color:${INK}">Contact us</a>${unsubscribeUrl ? ` · <a href="${unsubscribeUrl}" style="color:${INK}">Unsubscribe</a>` : ''}
<div>${escapeHtml(address)}</div>`;
}

/**
 * Full HTML document. `body` is trusted HTML built by the templates below (and the gift box emails);
 * every dynamic value inside it is escaped where it is inserted. `hero`: an optional photo URL.
 */
export function renderLayout({ title, preheader, body, reason, unsubscribeUrl = null, hero = null, band = null }) {
  return renderShell({ preheader, title, hero, band, inner: body, footerHtml: footerHtml({ reason, unsubscribeUrl }) });
}

export const h1 = (html) => headline(html);

const ACCOUNT_REASON = 'You are getting this because you have an ayna account and this is about your free product.';

/* --------------------------------- Templates -------------------------------- */

/** The campaign announcement. Sent as a broadcast; {{{RESEND_UNSUBSCRIBE_URL}}} is filled in by Resend Broadcasts. */
export function announcementEmail({ unsubscribeUrl = '{{{RESEND_UNSUBSCRIBE_URL}}}' } = {}) {
  const url = campaignUrl('/free-product', 'campaign_email');
  const body = `
    ${kicker('Free product')}
    ${h1('Give us your thoughts.<br>Get something on us.')}
    ${lead('Answer 3 questions. Bring 3 friends. Pick a free product.')}
    ${button('Start now', url)}
    <div style="height:26px;line-height:26px;font-size:0">&nbsp;</div>
    ${steps([
      ['Verify your account.', 'Most accounts already are.'],
      ['Answer 3 questions.', 'A couple of real sentences each (120+ characters).'],
      ['Share your link.', 'A friend counts once they sign up and verify.'],
      ['Spin and pick.', 'You get 3 spins. Your claim is final.'],
    ])}
  `;
  return {
    subject: 'Give us your thoughts. Get something on us.',
    preheader: '3 answers + 3 friends = a free product you pick.',
    html: renderLayout({
      title: 'Give us your thoughts. Get something on us.',
      preheader: '3 answers + 3 friends = a free product you pick.',
      body,
      hero: photo('free-product'),
      band: { title: 'Good to know', text: 'Products are limited, first come first served. Friends need to be new to ayna. One free product per person.' },
      reason: 'You are getting this because you have an ayna account.',
      unsubscribeUrl,
    }),
    text: [
      'Give us your thoughts. Get something on us.',
      '',
      'Answer 3 questions. Bring 3 friends. Pick a free product.',
      '',
      `Start here: ${url}`,
      '',
      'How it works',
      '1. Verify your account. Most accounts already are.',
      '2. Answer 3 questions. A couple of real sentences each (120+ characters).',
      '3. Share your link. A friend counts once they sign up and verify.',
      '4. Spin and pick. You get 3 spins. Claim the one you want. Your claim is final.',
      '',
      'Good to know',
      '- Products are limited, first come first served.',
      '- Friends need to be new to ayna.',
      '- One free product per person.',
      '',
      `Unsubscribe: ${unsubscribeUrl}`,
    ].join('\n'),
  };
}

export function unlockedEmail() {
  const url = campaignUrl('/free-product/reward', 'unlocked_email');
  const body = `
    ${kicker('You did it')}
    ${h1('Your free product is unlocked.')}
    ${lead('Answers in, friends verified. Thank you. You get 3 spins.')}
    ${button('Pick my free product', url)}
    ${small('Products are limited and go to whoever claims them first.')}
  `;
  return {
    subject: 'Your free product is unlocked',
    html: renderLayout({ title: 'Your free product is unlocked', preheader: 'You get 3 spins to find something you will actually want.', body, hero: photo('unlocked'), reason: ACCOUNT_REASON }),
    text: `Your free product is unlocked.\n\nYour answers are in and three friends are verified. Come spin for something you will actually want:\n${url}\n\nProducts are limited and go to whoever claims them first.`,
  };
}

export function claimedEmail({ product }) {
  const url = campaignUrl('/free-product/reward', 'claimed_email');
  const body = `
    ${kicker("It's yours")}
    ${productCard(product)}
    ${lead('One more step: add your address. We pack and send these ourselves.')}
    ${button('Add my address', url)}
  `;
  return {
    // Inbox previews are seen by others: the product (which can reveal a
    // condition) is only inside the email, never in the subject.
    subject: "It's yours: your free product",
    html: renderLayout({ title: "It's yours", preheader: 'Add your address so we can send it.', body, reason: ACCOUNT_REASON }),
    text: `It's yours: ${product?.name || 'your free product'}${product?.brand ? ` by ${product.brand}` : ''}.\n\nOne more step: add the address you want it shipped to. Our team packs and sends these ourselves.\n${url}`,
  };
}

export function shippedEmail({ product }) {
  const url = campaignUrl('/free-product/reward', 'shipped_email');
  const body = `
    ${kicker('On the way')}
    ${productCard(product)}
    ${lead('Your free product has shipped. Thanks again for helping us make ayna better.')}
    ${button('See my free product', url)}
  `;
  return {
    subject: 'Your free product is on the way',
    html: renderLayout({ title: 'Your free product is on the way', preheader: 'It has shipped.', body, reason: ACCOUNT_REASON }),
    text: `Your free product${product?.name ? ` (${product.name})` : ''} has shipped. Thanks again for helping us make ayna better.\n${url}`,
  };
}

/* ---------------------------------- Sending --------------------------------- */

export function emailsEnabled() {
  return process.env.CAMPAIGN_EMAILS_ENABLED === '1' && Boolean(process.env.RESEND_API_KEY);
}

async function postToResend(to, message, fetchImpl) {
  try {
    const res = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CAMPAIGN_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || 'ayna <puloma@aynahealth.co>',
        to,
        subject: message.subject,
        html: message.html,
        text: message.text,
      }),
      signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
    });
    if (!res.ok) return { ok: false, error: `resend_${res.status}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e?.name === 'TimeoutError' ? 'timeout' : 'network' };
  }
}

/**
 * Email to a person in the campaign. Never sends while the footer still has
 * the postal-address placeholder (CAMPAIGN_POSTAL_ADDRESS unset): marketing
 * email needs a real address.
 * @returns {Promise<{ ok: boolean, skipped?: boolean, error?: string }>}
 */
export async function sendCampaignEmail(to, message, { fetchImpl = fetch } = {}) {
  if (!emailsEnabled()) return { ok: false, skipped: true };
  if (!to) return { ok: false, error: 'no_recipient' };
  if (String(message?.html || '').includes('{{COMPANY_POSTAL_ADDRESS}}')) return { ok: false, error: 'no_postal_address' };
  return postToResend([to], message, fetchImpl);
}

/* ------------------------------- Team alerts -------------------------------- */

/** Who hears about claims and addresses: CAMPAIGN_TEAM_EMAIL, else the ADMIN_EMAILS list. */
export function teamAlertRecipients() {
  const raw = process.env.CAMPAIGN_TEAM_EMAIL || process.env.ADMIN_EMAILS || '';
  return [...new Set(raw.split(',').map((e) => e.trim().toLowerCase()).filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)))];
}

/** Internal mail, so it does not wait for CAMPAIGN_EMAILS_ENABLED; it only needs Resend and a recipient. */
export function teamAlertsEnabled() {
  return Boolean(process.env.RESEND_API_KEY) && teamAlertRecipients().length > 0;
}

const plainRow = (label, value) => (value ? `${label}: ${value}` : '');
const htmlRows = (rows) => rows.filter(([, v]) => v).map(([k, v]) =>
  `<tr><td style="padding:4px 16px 4px 0;color:${SOFT};font:400 14px/20px ${UI};vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0;color:${INK};font:600 14px/20px ${UI}">${escapeHtml(v)}</td></tr>`).join('');
function teamMessage({ subject, intro, rows }) {
  const adminUrl = `${SITE_URL}/admin/campaign`;
  return {
    subject,
    html: `<div style="background:${PAGE};padding:24px"><div style="max-width:560px;margin:0 auto;background:#fff;border:2px solid ${INK};border-radius:16px;padding:24px">
      <p style="margin:0 0 16px;color:${INK};font:400 16px/24px ${UI}">${escapeHtml(intro)}</p>
      <table role="presentation" cellpadding="0" cellspacing="0">${htmlRows(rows)}</table>
      <p style="margin:20px 0 0"><a href="${adminUrl}" style="color:${INK};font:600 15px/22px ${UI}">Open the campaign admin page</a></p>
    </div></div>`,
    text: `${intro}\n\n${rows.map(([k, v]) => plainRow(k, v)).filter(Boolean).join('\n')}\n\n${adminUrl}`,
  };
}
const productLine = (product) => [product?.brand, product?.name, product?.size].filter(Boolean).join(' · ');

/** Someone claimed a product. They still need to add an address. */
export function teamClaimAlert({ accountEmail, product, claimedAt }) {
  const what = productLine(product) || 'a product';
  return teamMessage({
    subject: `Free product claimed: ${what}`,
    intro: 'Someone just claimed a free product. They still need to add their shipping address; you will get another email when they do.',
    rows: [['Product', what], ['Account', accountEmail], ['Claimed', claimedAt ? new Date(claimedAt).toUTCString() : '']],
  });
}

/** Someone added (or changed) their shipping address. Everything needed to ship it. */
export function teamShippingAlert({ accountEmail, product, address = {}, updated = false }) {
  const what = productLine(product) || 'their free product';
  return teamMessage({
    subject: `${updated ? 'Address changed' : 'Ready to ship'}: ${what} to ${address.fullName || 'a winner'}`,
    intro: updated
      ? 'A winner changed their shipping address. Use this one.'
      : 'A winner added their shipping address. It is ready to pack and ship. Mark it shipped on the admin page when it goes out.',
    rows: [
      ['Product', what],
      ['Name', address.fullName],
      ['Address', address.addressLine1],
      ['Apt / suite', address.addressLine2],
      ['City', address.city],
      ['State', address.state],
      ['ZIP', address.postalCode],
      ['Contact email', address.email],
      ['Account', accountEmail],
    ],
  });
}

/** Vinted check: prizes that sold on Vinted (or came back) and were updated in the pool. */
export function teamVintedAlert({ changes = [], available = 0 }) {
  const label = { available: 'available again', reserved: 'reserved on Vinted', sold: 'sold or removed on Vinted' };
  const rows = changes.map((c) => [c.product || `Listing ${c.listingId}`, `${label[c.to] || c.to}${c.wonInCampaign ? ' (already won in the campaign, still ship it)' : ''} · vinted.com/items/${c.listingId}`]);
  rows.push(['Vinted prize units still winnable', String(available)]);
  const gone = changes.filter((c) => c.to !== 'available').length;
  return teamMessage({
    subject: gone ? `Vinted: ${gone} prize${gone === 1 ? '' : 's'} taken out of the free product pool` : 'Vinted: prizes back in the free product pool',
    intro: gone
      ? 'These Vinted listings are no longer for sale, so they can no longer be won.'
      : 'These Vinted listings are for sale again, so they are back in the pool.',
    rows,
  });
}

/** Best effort: never throws, never blocks the person's request. */
export async function sendTeamAlert(message, { fetchImpl = fetch } = {}) {
  if (!teamAlertsEnabled()) return { ok: false, skipped: true };
  return postToResend(teamAlertRecipients(), message, fetchImpl);
}
