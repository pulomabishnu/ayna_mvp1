/* global process */
/**
 * A short, centered email (Dec 3, founder: "like Rhode, but way shorter and simple"): the ayna wordmark,
 * one headline, one or two lines, one pill button, a pink band with the address. Used by Brand Studio
 * emails and the internal team emails. Self-contained tables and inline styles; no white surfaces.
 */
const INK = '#3e2723';
const BUTTER = '#ffedac';
const PINK = '#f7badd';
const SKY_SOFT = '#e3eef8';
const CARD = '#fff8dc';
const SITE = 'https://www.aynahealth.co';
const DISPLAY = "'ayna Display','Helvetica Neue',Arial,sans-serif";
const TEXT = "'Figtree','Helvetica Neue',Arial,sans-serif";
export const ADDRESS = () => process.env.MAIL_POSTAL_ADDRESS || 'ayna, 312 West 119th St, New York, NY 10026';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const line = (text, { muted = false, size = 16 } = {}) => `<p style="margin:0 auto 12px;max-width:360px;font:400 ${size}px/1.55 ${TEXT};color:${INK};${muted ? 'opacity:.75;' : ''}">${text}</p>`;
export const box = (html) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 14px"><tr><td style="background:${BUTTER};border-radius:14px;padding:14px 16px;font:400 14px/1.5 ${TEXT};color:${INK};text-align:left">${html}</td></tr></table>`;
export function rowsTable(list) {
  const rows = list.map(([k, v], i) => `<tr><td valign="top" style="padding:${i ? 8 : 0}px 12px 0 0;font:400 14px/1.4 ${TEXT};color:${INK};opacity:.7;white-space:nowrap">${esc(k)}</td><td align="right" style="padding:${i ? 8 : 0}px 0 0;font:700 14px/1.4 ${TEXT};color:${INK};word-break:break-word">${esc(v)}</td></tr>`).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 16px;text-align:left;border-top:1px solid rgba(62,39,35,.15);border-bottom:1px solid rgba(62,39,35,.15)"><tr><td style="padding:14px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr></table>`;
}

/** blocks: trusted HTML strings (build them with line/box/rowsTable, which escape). foot: plain text. */
export function simpleEmail({ preheader, tag, title, blocks = [], cta, foot = '', footLink = null }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(title)}</title>
<style>@font-face{font-family:'ayna Display';font-weight:700;src:url('${SITE}/fonts/ayna-display-700.woff2') format('woff2')}@font-face{font-family:'Figtree';font-weight:300 900;src:url('${SITE}/fonts/figtree-latin-var.woff2') format('woff2')}a{color:${INK}}@media (max-width:520px){.se-body{padding:22px 22px 32px !important}.se-h1{font-size:28px !important}}</style></head>
<body style="margin:0;padding:0;background:${BUTTER};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BUTTER}">${esc(preheader || title)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BUTTER}"><tr><td align="center" style="padding:32px 12px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:${CARD};border-radius:28px;overflow:hidden">
<tr><td align="center" style="padding:40px 32px 0"><a href="${SITE}" style="text-decoration:none;font:700 46px/1 ${DISPLAY};color:${INK};letter-spacing:-.04em">ayna</a></td></tr>
<tr><td class="se-body" align="center" style="padding:26px 34px 38px;text-align:center">
${tag ? `<span style="display:inline-block;margin:0 0 14px;padding:6px 14px;border-radius:999px;background:${SKY_SOFT};font:700 11px/1 ${TEXT};color:${INK};letter-spacing:.08em;text-transform:uppercase">${esc(tag)}</span><br>` : ''}
<h1 class="se-h1" style="margin:0 0 14px;font:700 34px/1.08 ${DISPLAY};color:${INK};letter-spacing:-.02em">${esc(title)}</h1>
${blocks.join('\n')}
${cta ? `<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:24px auto 0"><tr><td align="center" style="border-radius:999px;background:${INK}"><a href="${esc(cta.href)}" style="display:inline-block;padding:16px 38px;font:700 15px/1 ${TEXT};color:${BUTTER};text-decoration:none;border-radius:999px">${esc(cta.label)}</a></td></tr></table>` : ''}
</td></tr>
<tr><td align="center" style="background:${PINK};padding:22px 30px;font:400 12px/1.6 ${TEXT};color:${INK};text-align:center"><span style="font:700 18px/1 ${DISPLAY};letter-spacing:-.03em">ayna</span><br><span style="display:inline-block;margin-top:8px">${foot ? `${esc(foot)}<br>` : ''}${footLink ? `<a href="${esc(footLink.href)}" style="color:${INK}">${esc(footLink.label)}</a><br>` : ''}${esc(ADDRESS())}</span></td></tr>
</table></td></tr></table></body></html>`;
}

/**
 * Internal mail to the ayna team (new application, contact form, brand message, submission to review).
 * rows: [label, value][] (plain text). quote: a longer plain-text message shown in a box.
 */
export function teamEmail({ title, intro = '', rows = [], quote = '', cta, extraText = '' }) {
  const shown = rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([k, v]) => [k, String(v)]);
  const blocks = [];
  if (intro) blocks.push(line(esc(intro)));
  if (shown.length) blocks.push(rowsTable(shown));
  if (quote) blocks.push(box(`<span style="white-space:pre-wrap">${esc(quote)}</span>`));
  const html = simpleEmail({ preheader: intro || title, tag: 'For the team', title, blocks, cta, foot: 'Sent to the ayna team only.' });
  const text = [title, '', intro, extraText, '', ...shown.map(([k, v]) => `${k}: ${v}`), quote ? `\n${quote}` : '', '', cta ? `${cta.label}: ${cta.href}` : ''].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n').trim();
  return { html, text };
}
