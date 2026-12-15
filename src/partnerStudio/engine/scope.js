/**
 * Dashboard filters and chart insights for Brand Studio v2. Pure.
 *
 * scopeData: the same payload with the brand's own products narrowed to one product or one
 * category. Competitors in that category stay, so comparisons still have peers. Every page,
 * export and Ask ayna run on the scoped payload, so the numbers always agree.
 */
import { ENG_FROM, ENG_TO } from './engagement.js';
import { niceYear } from './period.js';

export const EMPTY_SCOPE = { product: '', category: '' };

export const catLabel = (c) => String(c || '').replace(/-/g, ' ').replace(/^./, (x) => x.toUpperCase());

/** Category choices for the brand: the categories its products sell in, busiest first. */
export function brandCategories(catalog, brand) {
  const n = {};
  for (const p of catalog || []) if (p.brand === brand) n[p.category] = (n[p.category] || 0) + 1;
  return Object.entries(n).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([id, count]) => ({ id, label: catLabel(id), count }));
}

/** Narrow the brand's own products. An unknown product or category is ignored, never an empty page. */
export function scopeData(data, brand, scope = EMPTY_SCOPE) {
  const catalog = data?.catalog || [];
  const own = catalog.filter((p) => p.brand === brand);
  const product = own.find((p) => p.id === scope.product) || null;
  const category = product ? product.category : own.some((p) => p.category === scope.category) ? scope.category : '';
  if (!product && !category) return { data, scope: EMPTY_SCOPE, active: false };
  const keep = (p) => (p.brand === brand ? (product ? p.id === product.id : p.category === category) : !category || p.category === category);
  return { data: { ...data, catalog: catalog.filter(keep) }, scope: { product: product?.id || '', category: product ? '' : category }, active: true };
}

// Months are keyed by number. Activity starts Aug 29, 2026, so 8 to 12 are 2026 and 1 to 7 are 2027.
const MONTH_ORDER = ['8', '9', '10', '11', '12', '1', '2', '3', '4', '5', '6', '7'];
const SHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const yearOf = (k) => (Number(k) >= 8 ? 2026 : 2027);
const pad = (n) => String(n).padStart(2, '0');
/** The month key that holds ENG_TO (the last day with activity). */
export const lastMonthKey = () => String(Number(ENG_TO.slice(5, 7)));
/** [first day, last day] of a month key, clipped to Aug 29 and to ENG_TO. */
function monthSpan(k) {
  const y = yearOf(k); const m = Number(k);
  const first = m === 8 && y === 2026 ? ENG_FROM : `${y}-${pad(m)}-01`;
  const end = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  return [first, end > ENG_TO ? ENG_TO : end];
}
function monthLabel(k) {
  const [a, b] = monthSpan(k);
  const full = a.endsWith('-01') && b === new Date(Date.UTC(yearOf(k), Number(k), 0)).toISOString().slice(0, 10);
  return full ? SHORT[Number(k)] : `${SHORT[Number(k)]} ${Number(a.slice(8))} to ${Number(b.slice(8))}`;
}
/** Month keys from Aug 2026 through the month of ENG_TO. */
const activeMonths = () => MONTH_ORDER.slice(0, MONTH_ORDER.indexOf(lastMonthKey()) + 1);

/** Monthly activity from the export, summed over products (each product counted on its own). */
export function monthlyTrend(own) {
  const out = {};
  for (const p of own || []) for (const [m, v] of Object.entries(p.months || {})) {
    const r = out[m] || { seen: 0, opened: 0, store: 0 };
    r.seen += v.seen || 0; r.opened += v.opened || 0; r.store += v.buy || 0;
    out[m] = r;
  }
  // Months with no activity still show (as zero) between the first and last month that has any, so a gap reads as a gap.
  const have = MONTH_ORDER.filter((m) => out[m]);
  if (!have.length) return [];
  const span = MONTH_ORDER.slice(MONTH_ORDER.indexOf(have[0]), MONTH_ORDER.indexOf(have[have.length - 1]) + 1);
  return span.map((m) => ({ key: m, label: monthLabel(m), ...(out[m] || { seen: 0, opened: 0, store: 0 }) }));
}

const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/**
 * One plain sentence about a trend, or null when there is nothing honest to say.
 * say(n) words the count ("1 shopper saw your products"); unit 'week' names points "the week of Nov 2".
 * Example: "1 shopper saw your products in the week of Nov 30 (so far), down from 3 the week before.
 * Your busiest week was the week of Nov 2, with 6."
 */
export function trendInsight(points, { metric = 'seen', noun = 'views', partialLast = false, unit = 'month', say } = {}) {
  const pts = (points || []).filter((p) => p[metric] != null);
  if (pts.length < 2) return null;
  const a = pts[pts.length - 2]; const b = pts[pts.length - 1];
  const peak = pts.reduce((x, y) => (y[metric] > x[metric] ? y : x));
  const total = pts.reduce((n, p) => n + p[metric], 0);
  if (!total) return `No ${noun} in this period yet.`;
  const words = say || ((n) => `${n} ${noun}`);
  const when = (p) => (unit === 'week' ? `the week of ${p.label}` : p.label);
  const before = unit === 'week' ? 'the week before' : `in ${a.label}`;
  const dir = b[metric] > a[metric] ? `up from ${a[metric]} ${before}` : b[metric] < a[metric] ? `down from ${a[metric]} ${before}` : `the same as ${before}`;
  const sofar = partialLast ? (unit === 'week' ? ' (so far)' : ' (a partial month)') : '';
  const first = `${words(b[metric])} in ${when(b)}${sofar}, ${dir}.`;
  const best = peak === b ? '' : ` Your busiest ${unit} was ${when(peak)}, with ${peak[metric]}.`;
  return `${first.charAt(0).toUpperCase() + first.slice(1)}${best} Small numbers, so treat this as a direction, not a trend.`;
}

/** Which product drives activity, in one sentence. */
export function leaderInsight(rows, { key = 'saw', noun = 'views', name = (r) => r.name } = {}) {
  const r = (rows || []).filter((x) => x[key] != null);
  const total = r.reduce((n, x) => n + x[key], 0);
  if (!total || r.length < 2) return null;
  const top = [...r].sort((a, b) => b[key] - a[key])[0];
  const zero = r.filter((x) => !x[key]).length;
  return `${name(top)} drives ${pctOf(top[key], total)}% of your ${noun} (${top[key]} of ${total}).${zero ? ` ${zero} ${zero === 1 ? 'product has' : 'products have'} none yet.` : ''}`;
}

/** Where opens came from, in one sentence. */
export function sourceInsight(s) {
  const total = (s?.search || 0) + (s?.browse || 0) + (s?.other || 0);
  if (!total) return null;
  const top = [['browsing ayna', s.browse || 0], ['search', s.search || 0], ['the app or elsewhere', s.other || 0]].sort((a, b) => b[1] - a[1])[0];
  return `Most product views came from ${top[0]} (${top[1]} of ${total}).${(s.search || 0) === 0 ? ' None came from search, so shoppers are not finding you by name yet.' : ''}`;
}

/* Date filter on the export: activity is stored per calendar month (unique people per month), so a
   period uses the months it fully covers. Nothing is split or guessed: a month only partly inside
   the period is left out and said so, and a period with no full month shows "No data". */
const ENG_KEYS = ['seen', 'opened', 'detail', 'buy'];

/** { data, coverage }. coverage.kind: 'all' (every month), 'some' (the months listed) or 'none'. */
export function applyDates(data, range) {
  const SPANS = activeMonths().map((k) => [k, monthSpan(k)]); // array, so Jan 2027 stays after Dec 2026
  const MONTH_SPAN = Object.fromEntries(SPANS);
  if (!range || (range.from <= ENG_FROM && range.to >= ENG_TO)) return { data, coverage: { kind: 'all' } };
  const keep = SPANS.filter(([, [a, b]]) => range.from <= a && range.to >= b).map(([k]) => k);
  const overlaps = SPANS.some(([, [a, b]]) => range.from <= b && range.to >= a);
  const window = `ayna has activity from ${niceYear(ENG_FROM)} to ${niceYear(ENG_TO)}.`;
  if (!keep.length) {
    const why = overlaps ? `Activity is counted by full month, and this period doesn’t cover a full month. ${window}` : `No activity in this period. ${window}`;
    const catalog = (data?.catalog || []).map((p) => { const rest = { ...p }; delete rest.eng; delete rest.months; delete rest.src; return rest; });
    return { data: { ...data, catalog }, coverage: { kind: 'none', note: why } };
  }
  const span = `${niceYear(MONTH_SPAN[keep[0]][0])} to ${niceYear(MONTH_SPAN[keep[keep.length - 1]][1])}`;
  const sumOf = (months) => {
    const out = {};
    for (const k of keep) for (const key of ENG_KEYS) out[key] = (out[key] || 0) + (months?.[k]?.[key] || 0);
    return out;
  };
  const catalog = (data?.catalog || []).map((p) => {
    const rest = { ...p }; delete rest.src;
    if (!p.months) { delete rest.eng; return rest; }
    const months = Object.fromEntries(keep.filter((k) => p.months[k]).map((k) => [k, p.months[k]]));
    return { ...rest, months, eng: sumOf(p.months) };
  });
  const partial = SPANS.some(([k, [a, b]]) => !keep.includes(k) && range.from <= b && range.to >= a);
  const note = `Showing ${span}${keep.length > 1 ? '. A shopper active in more than one month counts once per month' : ''}.${partial ? ' Months only partly in your dates are left out, since activity is counted by full month.' : ''}`;
  return { data: { ...data, catalog }, coverage: { kind: 'some', months: keep, note } };
}
