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
export const CREAM = '#fffaf0';

const ADDRESS = () => process.env.MAIL_POSTAL_ADDRESS || 'ayna, 312 West 119th St, New York, NY 10026';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DISPLAY = "'ayna Display','Bricolage Grotesque','Helvetica Neue',Arial,sans-serif";
const TEXT = "'Figtree','Helvetica Neue',Arial,sans-serif";

const FONTS = `<style>
@font-face{font-family:'ayna Display';font-weight:700;src:url('${SITE}/fonts/ayna-display-700.woff2') format('woff2')}
@font-face{font-family:'Figtree';font-weight:300 900;src:url('${SITE}/fonts/figtree-latin-var.woff2') format('woff2')}
a{color:${INK}}
@media (max-width:520px){.ay-pad{padding-left:22px !important;padding-right:22px !important}.ay-h1{font-size:30px !important;line-height:1.08 !important}}
</style>`;

/* Dec 3 (founder, with Rhode / emma welcome flows as the reference): photo-led and short. A centered wordmark,
   one full-width photo, a big centered headline, one or two lines, one pill button. Extras (a fact list, a
   pink band, a 3-up grid) only when the email needs them. No outlines or hard shadows. */

/** Email photos are JPGs in public/email (WebP doesn't show in Outlook). Dec 3: kept small (founder: "make the pictures even smaller"). */
export const photo = (name) => `${SITE}/email/${name}.jpg`;

/* ---------- blocks: each returns an HTML string; everything is centered ---------- */

export const para = (text, { muted = false, size = 16 } = {}) =>
  `<p style="margin:0 auto 14px;max-width:420px;font:400 ${size}px/1.55 ${TEXT};color:${INK};text-align:center;${muted ? 'opacity:.7;' : ''}">${text}</p>`;

/** The headline and its lead, for templates that build their own body (free product, gift box). */
export const headline = (html) => `<h1 class="ay-h1" style="margin:0 0 12px;font:700 36px/1.05 ${DISPLAY};color:${INK};letter-spacing:-.02em;text-align:center">${html}</h1>`;
export const lead = (html) => `<p style="margin:0 auto 22px;max-width:400px;font:400 17px/1.5 ${TEXT};color:${INK};text-align:center">${html}</p>`;
export const kicker = (text) => `<p style="margin:0 0 10px;font:700 12px/1 ${TEXT};color:${INK};letter-spacing:.14em;text-transform:uppercase;text-align:center">${esc(text)}</p>`;

export function button(label, href, { tone = 'ink' } = {}) {
  const bg = tone === 'pink' ? PINK : INK;
  const fg = tone === 'pink' ? INK : BUTTER;
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:4px auto 6px"><tr><td align="center" style="border-radius:999px;background:${bg}">
<a href="${esc(href)}" style="display:inline-block;padding:16px 34px;font:700 15px/1 ${TEXT};color:${fg};text-decoration:none;border-radius:999px;letter-spacing:.02em">${esc(label)}</a></td></tr></table>`;
}

/** A dated timeline (Today / Dec 14 / Dec 17), as short centered rows. */
export function steps(list) {
  const rows = list.map((s, i) => `<tr><td style="padding:${i ? 10 : 0}px 0 0;text-align:center;font:400 15px/1.45 ${TEXT};color:${INK}"><b style="display:inline-block;min-width:64px;padding:4px 10px;margin-right:8px;border-radius:99px;background:${s.on ? INK : PINK_SOFT};color:${s.on ? BUTTER : INK};font:700 12px/1.2 ${TEXT}">${esc(s.when)}</b>${s.html || esc(s.what)}</td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px">${rows}</table>`;
}

/** People and posts: a round photo (or initial), what happened, and a link to the exact place. */
export function items(list) {
  const rows = list.map((it, i) => {
    const face = it.avatar
      ? `<img src="${esc(it.avatar)}" width="40" height="40" alt="" style="display:block;width:40px;height:40px;border-radius:99px;object-fit:cover">`
      : `<div style="width:40px;height:40px;border-radius:99px;background:${it.tint || PINK};text-align:center;font:700 17px/40px ${DISPLAY};color:${INK}">${esc(String(it.initial || '?').slice(0, 1).toUpperCase())}</div>`;
    const thumb = it.thumb ? `<td width="56" valign="middle" style="padding-left:10px"><a href="${esc(it.href)}"><img src="${esc(it.thumb)}" width="52" height="52" alt="" style="display:block;width:52px;height:52px;border-radius:10px;object-fit:cover"></a></td>` : '';
    return `<tr><td style="padding:${i ? 8 : 0}px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PINK_SOFT};border-radius:16px"><tr>
<td width="52" valign="middle" style="padding:12px 0 12px 12px">${face}</td>
<td valign="middle" style="padding:12px;font:400 15px/1.4 ${TEXT};color:${INK}">${it.html || esc(it.text)}${it.when ? `<br><span style="font-size:12px;opacity:.65">${esc(it.when)}</span>` : ''}</td>
${thumb}
${it.href ? `<td width="70" valign="middle" align="right" style="padding:12px 14px 12px 0"><a href="${esc(it.href)}" style="font:700 13px/1 ${TEXT};color:${INK};text-decoration:underline">${esc(it.linkLabel || 'Open')}</a></td>` : ''}
</tr></table></td></tr>`;
  }).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 18px;text-align:left">${rows}</table>`;
}

/** Up to three side by side: a photo (or a colour block), a short title and a line. Stacks on phones. */
export function tiles(list) {
  const w = Math.floor(100 / list.length);
  const cells = list.map((t, i) => `<td valign="top" width="${w}%" style="padding:0 ${i < list.length - 1 ? 8 : 0}px 0 0;text-align:center">
${t.img ? `<img src="${esc(t.img)}" width="96" height="96" alt="" style="display:block;width:96px;max-width:100%;height:auto;border-radius:99px;margin:0 auto 10px">` : `<div style="height:8px;border-radius:99px;background:${t.tint || PINK};margin:0 0 12px"></div>`}
<div style="font:700 15px/1.2 ${DISPLAY};color:${INK};margin:0 0 4px">${esc(t.title)}</div>
<div style="font:400 13px/1.4 ${TEXT};color:${INK};opacity:.8">${esc(t.text)}</div></td>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 22px;table-layout:fixed"><tr>${cells}</tr></table>`;
}

/** A small soft-pink note (cancel terms, what the FDA says). */
export const note = (html, { tint = PINK_SOFT } = {}) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px"><tr><td style="background:${tint};border-radius:16px;padding:14px 18px;font:400 14px/1.5 ${TEXT};color:${INK};text-align:center">${html}</td></tr></table>`;

/** Label / value rows (plan, price, next charge), in a narrow centered list. */
export function facts(list) {
  const rows = list.map(([k, v], i) => `<tr><td style="padding:10px 0;${i ? 'border-top:1px solid rgba(62,39,35,.12);' : ''}font:400 14px/1.4 ${TEXT};color:${INK};opacity:.75">${esc(k)}</td><td align="right" style="padding:10px 0;${i ? 'border-top:1px solid rgba(62,39,35,.12);' : ''}font:700 14px/1.4 ${TEXT};color:${INK}">${esc(v)}</td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px auto 20px;max-width:380px">${rows}</table>`;
}

/* ---------- the page ---------- */

/**
 * The shell every email uses. `inner` is the centered body (trusted HTML); `band` is an optional pink strip
 * under it (Rhode's "a note from our founder"); `footerHtml` is the small print under the card.
 */
export function renderShell({ preheader, title, hero, inner, band, footerHtml }) {
  const heroHtml = hero ? `<tr><td class="ay-pad" style="padding:0 40px;font-size:0;line-height:0"><img src="${esc(hero.src || hero)}" width="440" alt="${esc(hero.alt || '')}" style="display:block;width:100%;max-width:440px;height:auto;border:0;border-radius:16px"></td></tr>` : '';
  const bandHtml = band ? `<tr><td class="ay-pad" style="background:${PINK};padding:30px 40px;text-align:center">
${band.title ? `<p style="margin:0 0 8px;font:700 22px/1.15 ${DISPLAY};color:${INK}">${esc(band.title)}</p>` : ''}
<p style="margin:0 auto;max-width:380px;font:400 15px/1.5 ${TEXT};color:${INK}">${band.html || esc(band.text)}</p>
${band.cta ? `<p style="margin:14px 0 0"><a href="${esc(band.cta.href)}" style="font:700 14px/1 ${TEXT};color:${INK}">${esc(band.cta.label)}</a></p>` : ''}</td></tr>` : '';
  return renamePcos(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(title)}</title>${FONTS}</head>
<body style="margin:0;padding:0;background:${BUTTER};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BUTTER}">${esc(preheader || title)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BUTTER}"><tr><td align="center" style="padding:20px 10px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:${CREAM};border-radius:20px;overflow:hidden">
<tr><td align="center" style="padding:22px 0 20px"><a href="${SITE}" style="text-decoration:none;font:700 30px/1 ${DISPLAY};color:${INK};letter-spacing:-.03em">ayna</a></td></tr>
${heroHtml}
<tr><td class="ay-pad" style="padding:34px 40px 34px;text-align:center">
${inner}
</td></tr>
${bandHtml}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px"><tr><td style="padding:22px 18px 0;text-align:center;font:400 12px/1.6 ${TEXT};color:${INK}">${footerHtml}</td></tr></table>
</td></tr></table></body></html>`);
}

/**
 * footer: { kind: 'group', unsub, unsubAll, groupLabel } for marketing/notification emails, or
 *         { kind: 'account', reason } for account emails (billing, trial), which can't be turned off.
 * hero: a photo(name) URL or { src, alt }. intro: one or two lines under the headline. band: { title, text|html }.
 */
export function renderEmail({ preheader, sticker, title, intro, hero, blocks = [], cta, secondary, band, footer }) {
  const second = secondary ? `<p style="margin:14px 0 0;font:400 14px/1.4 ${TEXT};text-align:center"><a href="${esc(secondary.href)}" style="color:${INK};font-weight:700">${esc(secondary.label)}</a></p>` : '';
  const why = footer?.kind === 'account'
    ? `${esc(footer.reason || 'This is an account email about your ayna account.')}<br><a href="${SITE}/pro" style="color:${INK}">Manage ayna Pro</a> · <a href="${SITE}/terms-of-use" style="color:${INK}">Terms</a> · <a href="${SITE}/privacy-policy" style="color:${INK}">Privacy</a>`
    : `You're getting this because ${esc(footer?.groupLabel || 'ayna')} emails are on in your ayna settings.<br>
<a href="${esc(footer?.unsub || `${SITE}/you#wyou-email`)}" style="color:${INK}">Unsubscribe from these</a> · <a href="${esc(footer?.unsubAll || `${SITE}/you#wyou-email`)}" style="color:${INK}">Unsubscribe from all</a> · <a href="${SITE}/you#wyou-email" style="color:${INK}">Email settings</a>`;
  const inner = [
    sticker ? kicker(sticker) : '',
    headline(esc(title)),
    intro ? lead(intro) : '',
    // The button comes right after the lead when the email is short; extras follow it.
    cta ? button(cta.label, cta.href) : '',
    second,
    blocks.length ? `<div style="height:22px;line-height:22px;font-size:0">&nbsp;</div>${blocks.join('\n')}` : '',
  ].join('\n');
  return renderShell({ preheader, title, hero, inner, band, footerHtml: `${why}<br>${esc(ADDRESS())}` });
}

/** Plain-text twin (every email sends both). */
export function renderText({ title, lines = [], cta, secondary, footerLines = [] }) {
  return renamePcos([title, '', ...lines, '', cta ? `${cta.label}: ${cta.href}` : '', secondary ? `${secondary.label}: ${secondary.href}` : '', '', 'With you,', 'the ayna team', '', '--', ...footerLines, ADDRESS()].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'));
}
