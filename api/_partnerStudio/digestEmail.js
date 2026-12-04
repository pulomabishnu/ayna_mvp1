/**
 * The weekly Brand Studio email: the same summary shown on Reports > Weekly summary, in ayna's
 * email look. No shopper data, no health details: only the brand's own fixes, edits, category
 * changes and aggregate counts. Pure, so tests and the preview use exactly what would be sent.
 */
import { studioUrl } from './alertEmails.js';
import { simpleEmail, line, box } from '../_simpleEmail.js';

export const STUDIO_URL = 'https://www.aynahealth.co/brand-studio';

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || '')); return m ? `${MON[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : ''; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** @param {{ brand: string, subject: string, sections: {title: string, lines: string[]}[], empty?: boolean, text?: string, weekOf?: string }} d */
export function digestEmail(d) {
  const brand = String(d.brand || '').slice(0, 120);
  const subject = String(d.subject || `Brand Studio: your week at ayna`).slice(0, 90);
  const sections = (d.sections || []).slice(0, 8).map((s) => ({ title: String(s.title || '').slice(0, 80), lines: (s.lines || []).slice(0, 8).map((l) => String(l).slice(0, 400)) }));
  const intro = `${brand}'s week on ayna${day(d.weekOf) ? `, from ${day(d.weekOf)}` : ''}.`;
  // One line per item, with a short label like "Fix first:" in bold, so each fix reads on its own.
  const item = (l, i) => { const m = /^([^:]{2,18}):\s+(.*)$/s.exec(l); return `<p style="margin:${i ? 12 : 0}px 0 0">${m ? `<b>${esc(m[1])}:</b> ${esc(m[2])}` : esc(l)}</p>`; };
  const outro = 'Questions? Just reply.';
  const off = { label: 'Turn off the weekly email', href: studioUrl({ view: 'account', brand }) };
  const html = simpleEmail({
    preheader: intro, tag: 'Brand Studio',
    title: subject.replace(/^Brand Studio: /, '').replace(/^./, (c) => c.toUpperCase()),
    blocks: [line(esc(intro)), sections.length ? sections.map((s) => box(`<b style="display:block;margin:0 0 8px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;opacity:.7">${esc(s.title)}</b>${s.lines.map(item).join('')}`)).join('') : line(`Nothing changed for ${esc(brand)} this week.`, { muted: true })],
    cta: { label: 'Open Brand Studio', href: studioUrl({ brand }) },
    foot: outro,
    footLink: off,
  });
  const text = `${intro}\n\n${sections.length ? sections.map((s) => `${s.title}\n${s.lines.map((l) => `- ${l}`).join('\n')}`).join('\n\n') : `Nothing changed for ${brand} this week.`}\n\nOpen Brand Studio: ${studioUrl({ brand })}\n\n${outro}\n${off.label}: ${off.href}\n\nayna, 312 West 119th St, New York, NY 10026`;
  return { subject, html, text };
}
