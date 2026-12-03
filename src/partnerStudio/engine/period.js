/**
 * Date periods for Performance. Pure: every function takes "today" so tests
 * and the server agree. Dates are calendar days (YYYY-MM-DD), inclusive.
 */

export const PRESETS = [
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' },
  { id: 'month', label: 'This month' },
  { id: 'last_month', label: 'Last month' },
  { id: 'custom', label: 'Custom' },
];

/** The global date filter (Shopify, Amazon Brand Analytics, GA4 style presets). */
export const DATE_PRESETS = [
  { id: 'all', label: 'All time' },
  { id: 'week', label: 'This week' },
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' },
  { id: 'month', label: 'This month' },
  { id: 'last_month', label: 'Last month' },
  { id: '90d', label: 'Last 90 days' },
  { id: 'year', label: 'This year' },
  { id: 'last_year', label: 'Last year' },
  { id: 'custom', label: 'Custom dates' },
];
/** The first day ayna has shopper activity for. Dates before it can't be picked. */
export const DATA_FROM = '2026-08-29';

/** Smallest number of shoppers behind a rate or trend. Below it Brand Studio shows counts only. */
export const MIN_FOR_RATE = 30;
/** Smallest group ever split by need, condition or other sensitive attribute. */
export const MIN_COHORT = 10;

const pad = (n) => String(n).padStart(2, '0');
export const iso = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
export const parse = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
export const isIsoDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !Number.isNaN(parse(s).getTime()) && iso(parse(s)) === s;
const addDays = (s, n) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const daysBetween = (from, to) => Math.round((parse(to) - parse(from)) / 86400000) + 1;

/** { from, to, days } for a preset, ending today. Custom uses the given dates, clamped to today. */
export function rangeFor(preset, today, custom = {}) {
  const t = typeof today === 'string' ? today : iso(today);
  if (preset === 'custom') {
    if (!isIsoDate(custom.from) || !isIsoDate(custom.to)) return null;
    let from = custom.from; let to = custom.to > t ? t : custom.to;
    if (from > to) [from, to] = [to, from];
    return { from, to, days: daysBetween(from, to) };
  }
  if (preset === 'month') { const from = `${t.slice(0, 7)}-01`; return { from, to: t, days: daysBetween(from, t) }; }
  if (preset === 'last_month') {
    const first = parse(`${t.slice(0, 7)}-01`); first.setUTCDate(0);
    const to = iso(first); const from = `${to.slice(0, 7)}-01`;
    return { from, to, days: daysBetween(from, to) };
  }
  if (preset === 'all') return { from: DATA_FROM, to: t, days: daysBetween(DATA_FROM, t) };
  if (preset === 'week') { const d = parse(t); const back = (d.getUTCDay() + 6) % 7; const from = addDays(t, -back); return { from, to: t, days: back + 1 }; }
  if (preset === 'year') { const from = `${t.slice(0, 4)}-01-01`; return { from, to: t, days: daysBetween(from, t) }; }
  if (preset === 'last_year') { const y = Number(t.slice(0, 4)) - 1; return { from: `${y}-01-01`, to: `${y}-12-31`, days: daysBetween(`${y}-01-01`, `${y}-12-31`) }; }
  const n = { '7d': 7, '30d': 30, '90d': 90 }[preset] || 90;
  return { from: addDays(t, -(n - 1)), to: t, days: n };
}

/** The period of the same length that ends the day before `range` starts. */
export function previousRange(range) {
  if (!range) return null;
  const to = addDays(range.from, -1);
  return { from: addDays(to, -(range.days - 1)), to, days: range.days };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const nice = (s) => { const d = parse(s); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`; };
export const niceYear = (s) => `${nice(s)}, ${String(s).slice(0, 4)}`;
export const rangeLabel = (r) => (r ? `${nice(r.from)} to ${nice(r.to)}` : '');

/**
 * A rate only when the denominator is big enough to mean something.
 * Returns { value, ok, reason } and never a misleading number.
 */
export function safeRate(num, den, min = MIN_FOR_RATE) {
  if (den == null || num == null) return { value: null, ok: false, reason: 'unavailable' };
  if (den < min) return { value: null, ok: false, reason: 'too_few' };
  return { value: Math.round((num / den) * 1000) / 10, ok: true };
}

/** Change against the previous period, only when both periods clear the floor. */
export function safeChange(now, before, min = MIN_FOR_RATE) {
  if (now == null || before == null) return { ok: false, reason: 'unavailable' };
  if (now < min || before < min) return { ok: false, reason: 'too_few' };
  const pct = before ? Math.round(((now - before) / before) * 1000) / 10 : null;
  return { ok: pct != null, pct, diff: now - before };
}
