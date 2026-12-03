/**
 * Weekly Brand Studio summary. Built only from things that actually happened
 * or are true now; an empty week says so in one line instead of padding.
 * The same text powers the in-app preview and, once approved, the email.
 */
import { SEVERITY_LABEL, shortName } from './intel.js';

/**
 * @param {object} p
 * @param {object} p.intel      brandIntel() result
 * @param {object[]} [p.alerts] history alerts (competitor price, new or removed products)
 * @param {object[]} [p.edits]  this brand's submissions [{ title, status, createdAt }]
 * @param {object} [p.perf]     performance totals for the last 7 days, or null when unavailable
 * @param {object[]} [p.recalls] active recalls found this week
 * @param {string} p.weekOf     YYYY-MM-DD
 */
export function buildDigest({ intel, alerts = [], edits = [], perf = null, recalls = [], weekOf }) {
  const brand = intel.brand;
  const sections = [];
  if (recalls.length) sections.push({ title: 'Safety', lines: recalls.map((r) => `FDA recall on file: ${shortName(r.name, brand)}. ${r.reason || ''}`.trim()) });
  const top = intel.opportunities.slice(0, 3);
  if (top.length) sections.push({ title: 'Top fixes', lines: top.map((o) => `${SEVERITY_LABEL[o.severity]}: ${o.title}. ${o.todo}`) });
  const live = edits.filter((e) => e.status === 'done');
  const review = edits.filter((e) => e.status !== 'done');
  if (edits.length) sections.push({ title: 'Your edits', lines: [...live.map((e) => `Live on ayna: ${e.title}`), ...review.map((e) => `In review: ${e.title}`)] });
  if (alerts.length) sections.push({ title: 'In your categories', lines: alerts.slice(0, 6).map((a) => a.text) });
  if (perf && perf.available) {
    const t = perf.totals || {};
    sections.push({ title: 'Shopper activity, last 7 days', lines: [`${t.saw ?? 0} shoppers saw your products, ${t.opened ?? 0} opened one, ${t.store ?? 0} went to your store.`] });
  }
  const subject = top[0] ? `Brand Studio: ${top[0].title.charAt(0).toLowerCase()}${top[0].title.slice(1)}` : `Brand Studio: your week at ayna`;
  const empty = !sections.length;
  return {
    weekOf,
    subject: subject.length > 90 ? `${subject.slice(0, 87)}...` : subject,
    sections,
    empty,
    text: empty ? `Nothing changed for ${brand} this week.` : sections.map((s) => `${s.title}\n${s.lines.map((l) => `- ${l}`).join('\n')}`).join('\n\n'),
  };
}
