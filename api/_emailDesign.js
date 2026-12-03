/* global process */
/**
 * One look for every ayna email (Nov 28, founder: "do a lot of email things like regular notifs but for email,
 * designed nicely"). Built from tables and inline styles, so it holds up in Gmail, Outlook and Apple Mail.
 *
 * Brand: butter #ffedac page, espresso #3e2723 ink and frame, pink #f7badd, sky #769ebe, the ayna Display face
 * for headings and Figtree for text (Apple Mail loads them; Gmail falls back to Arial).
 * Rules: no health details in subjects or preview text; marketing emails carry one-click unsubscribe;
 * account emails (billing, trial) say why they are sent; every footer has the mailing address (CAN-SPAM).
 */
import { renamePcos } from '../src/utils/conditionRename.js';

export const SITE = 'https://www.aynahealth.co';
export const INK = '#3e2723';
export const BUTTER = '#ffedac';
export const PINK = '#f7badd';
export const PINK_SOFT = '#fde3ef';
export const SKY = '#769ebe';
export const SKY_SOFT = '#e3eef8';
export const CREAM = '#fffdf8';

const ADDRESS = () => process.env.MAIL_POSTAL_ADDRESS || 'ayna, 312 West 119th St, New York, NY 10026';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DISPLAY = "'ayna Display','Bricolage Grotesque','Helvetica Neue',Arial,sans-serif";
const TEXT = "'Figtree','Helvetica Neue',Arial,sans-serif";

const FONTS = `<style>
@font-face{font-family:'ayna Display';font-weight:700;src:url('${SITE}/fonts/ayna-display-700.woff2') format('woff2')}
@font-face{font-family:'Figtree';font-weight:300 900;src:url('${SITE}/fonts/figtree-latin-var.woff2') format('woff2')}
a{color:${INK}}
@media (max-width:520px){.ay-card{padding:26px 20px !important}.ay-h1{font-size:28px !important}.ay-step-when{width:74px !important}}
</style>`;

/* ---------- blocks: each returns an HTML string for the card body ---------- */

export const para = (text, { muted = false, size = 16 } = {}) =>
  `<p style="margin:0 0 14px;font:400 ${size}px/1.55 ${TEXT};color:${INK};${muted ? 'opacity:.78;' : ''}">${text}</p>`;

/** A dated timeline (Today / Day 12 / Day 14). */
export function steps(list) {
  const rows = list.map((s, i) => `<tr>
<td class="ay-step-when" valign="top" style="width:96px;padding:${i ? 12 : 0}px 12px 0 0;font:700 13px/1.3 ${TEXT};color:${INK};text-transform:uppercase;letter-spacing:.04em">
<span style="display:inline-block;width:10px;height:10px;border-radius:99px;background:${s.on ? INK : PINK};border:2px solid ${INK};vertical-align:-1px;margin-right:6px"></span>${esc(s.when)}</td>
<td valign="top" style="padding:${i ? 12 : 0}px 0 0;font:400 15px/1.45 ${TEXT};color:${INK}">${s.html || esc(s.what)}</td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;background:${PINK_SOFT};border-radius:16px"><tr><td style="padding:16px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr></table>`;
}

/** People and posts: a round photo (or initial), what happened, and a link to the exact place. */
export function items(list) {
  const rows = list.map((it, i) => {
    const face = it.avatar
      ? `<img src="${esc(it.avatar)}" width="40" height="40" alt="" style="display:block;width:40px;height:40px;border-radius:99px;border:2px solid ${INK};object-fit:cover">`
      : `<div style="width:40px;height:40px;border-radius:99px;border:2px solid ${INK};background:${it.tint || PINK};text-align:center;font:700 17px/40px ${DISPLAY};color:${INK}">${esc(String(it.initial || '?').slice(0, 1).toUpperCase())}</div>`;
    const thumb = it.thumb ? `<td width="56" valign="middle" style="padding-left:10px"><a href="${esc(it.href)}"><img src="${esc(it.thumb)}" width="52" height="52" alt="" style="display:block;width:52px;height:52px;border-radius:10px;object-fit:cover;border:1px solid rgba(62,39,35,.2)"></a></td>` : '';
    return `<tr><td style="padding:${i ? 10 : 0}px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};border:1px solid rgba(62,39,35,.14);border-radius:14px"><tr>
<td width="52" valign="middle" style="padding:12px 0 12px 12px">${face}</td>
<td valign="middle" style="padding:12px;font:400 15px/1.4 ${TEXT};color:${INK}">${it.html || esc(it.text)}${it.when ? `<br><span style="font-size:12px;opacity:.65">${esc(it.when)}</span>` : ''}</td>
${thumb}
${it.href ? `<td width="70" valign="middle" align="right" style="padding:12px 14px 12px 0"><a href="${esc(it.href)}" style="font:700 13px/1 ${TEXT};color:${INK};text-decoration:underline">${esc(it.linkLabel || 'Open')}</a></td>` : ''}
</tr></table></td></tr>`;
  }).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px">${rows}</table>`;
}

/** Small cards side by side (what Pro adds, what to try first). */
export function tiles(list) {
  const cells = list.map((t, i) => `<td valign="top" width="${Math.floor(100 / list.length)}%" style="padding:0 ${i < list.length - 1 ? 8 : 0}px 0 0">
<div style="background:${t.tint || BUTTER};border:2px solid ${INK};border-radius:14px;padding:14px 12px;min-height:72px">
<div style="font:700 15px/1.2 ${DISPLAY};color:${INK};margin:0 0 6px">${esc(t.title)}</div>
<div style="font:400 13px/1.4 ${TEXT};color:${INK}">${esc(t.text)}</div></div></td>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px"><tr>${cells}</tr></table>`;
}

/** A calm boxed note (billing facts, privacy reassurance). */
export const note = (html, { tint = SKY_SOFT } = {}) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px"><tr><td style="background:${tint};border-radius:14px;padding:14px 16px;font:400 14px/1.5 ${TEXT};color:${INK}">${html}</td></tr></table>`;

/** Label / value rows (plan, price, next charge). */
export function facts(list) {
  const rows = list.map(([k, v], i) => `<tr><td style="padding:${i ? 8 : 0}px 0 0;font:400 14px/1.4 ${TEXT};color:${INK};opacity:.75">${esc(k)}</td><td align="right" style="padding:${i ? 8 : 0}px 0 0;font:700 14px/1.4 ${TEXT};color:${INK}">${esc(v)}</td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px;border-top:1px solid rgba(62,39,35,.15);border-bottom:1px solid rgba(62,39,35,.15)"><tr><td style="padding:14px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr></table>`;
}

/* ---------- the page ---------- */

/**
 * footer: { kind: 'group', unsub, unsubAll, groupLabel } for marketing/notification emails, or
 *         { kind: 'account', reason } for account emails (billing, trial), which can't be turned off.
 */
export function renderEmail({ preheader, sticker, stickerTint = PINK, title, blocks = [], cta, secondary, signoff = true, footer }) {
  const button = cta ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 4px"><tr><td style="border-radius:999px;background:${INK};box-shadow:3px 3px 0 ${PINK}">
<a href="${esc(cta.href)}" style="display:inline-block;padding:15px 26px;font:700 16px/1 ${TEXT};color:${BUTTER};text-decoration:none;border-radius:999px">${esc(cta.label)}</a></td></tr></table>` : '';
  const second = secondary ? `<p style="margin:14px 0 0;font:400 14px/1.4 ${TEXT}"><a href="${esc(secondary.href)}" style="color:${INK};font-weight:700">${esc(secondary.label)}</a></p>` : '';
  const sign = signoff ? `<p style="margin:22px 0 0;font:400 15px/1.5 ${TEXT};color:${INK}">With you,<br><span style="font:700 17px/1.4 ${DISPLAY}">the ayna team</span></p>` : '';
  const why = footer?.kind === 'account'
    ? `${esc(footer.reason || 'This is an account email about your ayna account.')}<br><a href="${SITE}/pro" style="color:${INK}">Manage ayna Pro</a> · <a href="${SITE}/terms-of-use" style="color:${INK}">Terms</a> · <a href="${SITE}/privacy-policy" style="color:${INK}">Privacy</a>`
    : `You're getting this because ${esc(footer?.groupLabel || 'ayna')} emails are on in your ayna settings.<br>
<a href="${esc(footer?.unsub || `${SITE}/you#wyou-email`)}" style="color:${INK}">Unsubscribe from these</a> · <a href="${esc(footer?.unsubAll || `${SITE}/you#wyou-email`)}" style="color:${INK}">Unsubscribe from all</a> · <a href="${SITE}/you#wyou-email" style="color:${INK}">Email settings</a>`;
  return renamePcos(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(title)}</title>${FONTS}</head>
<body style="margin:0;padding:0;background:${BUTTER};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BUTTER}">${esc(preheader || title)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BUTTER}"><tr><td align="center" style="padding:28px 14px 36px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 4px 16px"><a href="${SITE}" style="text-decoration:none;font:700 30px/1 ${DISPLAY};color:${INK};letter-spacing:-.03em">ayna</a></td></tr>
<tr><td style="height:10px;line-height:10px;font-size:0;border:2px solid ${INK};border-bottom:0;border-radius:22px 22px 0 0;background:repeating-linear-gradient(90deg,${INK} 0 10px,${PINK} 10px 20px);background-color:${PINK}">&nbsp;</td></tr>
<tr><td class="ay-card" style="background:#ffffff;border:2px solid ${INK};border-top:0;border-radius:0 0 22px 22px;padding:30px 30px 28px;box-shadow:6px 6px 0 ${INK}">
${sticker ? `<span style="display:inline-block;margin:0 0 14px;padding:6px 12px;border:2px solid ${INK};border-radius:999px;background:${stickerTint};font:700 12px/1 ${TEXT};color:${INK};letter-spacing:.02em">${esc(sticker)}</span><br>` : ''}
<h1 class="ay-h1" style="margin:0 0 14px;font:700 32px/1.08 ${DISPLAY};color:${INK};letter-spacing:-.02em">${esc(title)}</h1>
${blocks.join('\n')}
${button}${second}${sign}
</td></tr>
<tr><td style="padding:22px 6px 0;font:400 12px/1.6 ${TEXT};color:${INK}">${why}<br>${esc(ADDRESS())}</td></tr>
</table></td></tr></table></body></html>`);
}

/** Plain-text twin (every email sends both). */
export function renderText({ title, lines = [], cta, secondary, footerLines = [] }) {
  return renamePcos([title, '', ...lines, '', cta ? `${cta.label}: ${cta.href}` : '', secondary ? `${secondary.label}: ${secondary.href}` : '', '', 'With you,', 'the ayna team', '', '--', ...footerLines, ADDRESS()].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'));
}
