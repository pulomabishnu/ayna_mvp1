/**
 * The weekly Brand Studio email: the same summary shown on Reports > Weekly summary, in ayna's
 * email look. No shopper data, no health details: only the brand's own fixes, edits, category
 * changes and aggregate counts. Pure, so tests and the preview use exactly what would be sent.
 */
import { studioUrl } from './alertEmails.js';

export const STUDIO_URL = 'https://www.aynahealth.co/brand-studio';

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); return m ? `${MON[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : ''; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** @param {{ brand: string, subject: string, sections: {title: string, lines: string[]}[], empty?: boolean, text?: string, weekOf?: string }} d */
export function digestEmail(d) {
  const brand = String(d.brand || '').slice(0, 120);
  const subject = String(d.subject || `Brand Studio: your week at ayna`).slice(0, 90);
  const sections = (d.sections || []).slice(0, 8).map((s) => ({ title: String(s.title || '').slice(0, 80), lines: (s.lines || []).slice(0, 8).map((l) => String(l).slice(0, 400)) }));
  const intro = `Here is ${brand}'s week on ayna${day(d.weekOf) ? `, week of ${day(d.weekOf)}` : ''}.`;
  const outro = 'Questions? Reply to this email. To stop these emails, reply "stop".';
  const body = sections.length
    ? sections.map((s) => `<h2 style="margin:22px 0 8px;font:700 16px Arial,sans-serif;color:#3e2723">${esc(s.title)}</h2><ul style="margin:0;padding-left:20px">${s.lines.map((l) => `<li style="margin:6px 0">${esc(l)}</li>`).join('')}</ul>`).join('')
    : `<p style="margin:16px 0">Nothing changed for ${esc(brand)} this week.</p>`;
  const html = `<!doctype html><html><body style="margin:0;background:#ffedac;font:15px/1.55 Arial,sans-serif;color:#3e2723">
<div style="display:none;max-height:0;overflow:hidden">${esc(intro)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff8dc;border-radius:16px">
<tr><td style="padding:26px 28px 6px"><b style="font-size:22px">ayna</b> <span style="color:#8a3b62;font-weight:700">Brand Studio</span></td></tr>
<tr><td style="padding:6px 28px 24px"><h1 style="margin:10px 0 6px;font:800 24px Arial,sans-serif">${esc(subject.replace(/^Brand Studio: /, '').replace(/^./, (c) => c.toUpperCase()))}</h1>
<p style="margin:0">${esc(intro)}</p>${body}
<p style="margin:26px 0 8px"><a href="${studioUrl({ brand })}" style="display:inline-block;background:#3e2723;color:#ffedac;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px">Open Brand Studio</a></p>
<p style="margin:16px 0 0;font-size:13px;color:#6b5550">${esc(outro)}</p></td></tr></table>
<p style="font-size:12px;color:#6b5550;margin:14px 0 0">ayna, 312 West 119th St, New York, NY 10026</p>
</td></tr></table></body></html>`;
  const text = `${intro}\n\n${sections.length ? sections.map((s) => `${s.title}\n${s.lines.map((l) => `- ${l}`).join('\n')}`).join('\n\n') : `Nothing changed for ${brand} this week.`}\n\nOpen Brand Studio: ${studioUrl({ brand })}\n\n${outro}\n\nayna, 312 West 119th St, New York, NY 10026`;
  return { subject, html, text };
}
