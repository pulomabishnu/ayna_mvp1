/* The filter row at the top of Partner Studio (time period, category, compare to,
   product). One pure function applies it to the payload, so every page that reads
   real activity uses the same filtered numbers and the same period label. */
import { ENG_RANGE } from './engagement.js';
import { nice } from './market.js';

export const PERIODS = [
  { id: 'all', label: 'All activity', short: 'Aug 29 to Dec 14', range: ENG_RANGE },
  { id: '12', label: 'December', short: 'Dec 1 to 14', range: 'Dec 1 to Dec 14' },
  { id: '11', label: 'November', short: 'Nov 1 to 30', range: 'Nov 1 to Nov 30' },
  { id: '10', label: 'October', short: 'Oct 1 to 31', range: 'Oct 1 to Oct 31' },
  { id: '9', label: 'September', short: 'Sep 1 to 30', range: 'Sep 1 to Sep 30' },
];
export const COMPARE = [
  { id: 'all', label: 'All brands on ayna' },
  { id: 'partners', label: 'ayna partners' },
];
/** Category value meaning "every category the brand sells in". */
export const MINE = '__mine';
export const DEFAULT_FILTERS = { period: 'all', category: '', compare: 'all', product: '' };

/** Which filters each page shows (and applies). Pages not listed show none. */
const SHOW = {
  overview: ['period', 'category', 'compare', 'product'],
  products: ['period', 'category', 'compare', 'product'],
  market: ['period', 'category', 'compare', 'product'],
  brief: ['period', 'category', 'compare', 'product'],
  billing: ['period'],
  discovery: ['category', 'compare', 'product'],
  infogaps: ['category', 'compare', 'product'],
  retail: ['category', 'compare', 'product'],
};
export const filtersFor = (view) => SHOW[view] || [];

/** Period label for "Updated", method notes and calc tips. */
export const rangeOf = (data) => data?.period?.range || ENG_RANGE;

/** Categories in the catalog (for the dropdown), the brand's own first. */
export function categoryChoices(catalog, brand) {
  const mine = new Set((catalog || []).filter((p) => p.brand === brand).map((p) => p.category || 'other'));
  const all = [...new Set((catalog || []).map((p) => p.category || 'other'))];
  const sort = (a, b) => nice(a).localeCompare(nice(b));
  return [
    ...all.filter((c) => mine.has(c)).sort(sort).map((id) => ({ id, label: nice(id), mine: true })),
    ...all.filter((c) => !mine.has(c)).sort(sort).map((id) => ({ id, label: nice(id), mine: false })),
  ];
}

/**
 * Apply the filters. Pure.
 * - period: replaces each product's activity with that month's numbers (product.months).
 * - category / product: keeps the chosen category (a product picks its own category).
 * - compare 'partners': keeps the brand's own products and brand partners' products.
 * The brand's own products are never dropped by `compare`.
 */
export function applyFilters(data, brand, f = DEFAULT_FILTERS) {
  if (!data) return data;
  const period = PERIODS.find((p) => p.id === f.period) || PERIODS[0];
  const own = (data.catalog || []).filter((p) => p.brand === brand);
  const chosen = f.product ? own.find((p) => p.id === f.product) : null;
  const category = chosen ? chosen.category || 'other' : f.category;
  const mineCats = new Set(own.map((p) => p.category || 'other'));
  const inCategory = (p) => !category || (category === MINE ? mineCats.has(p.category || 'other') : (p.category || 'other') === category);
  const catalog = (data.catalog || [])
    .filter(inCategory)
    .filter((p) => f.compare !== 'partners' || p.partner || p.brand === brand)
    .filter((p) => !chosen || p.brand !== brand || p.id === chosen.id)
    .map((p) => {
      if (period.id === 'all') return p;
      // The whole-window counts and website discovery sources don't apply to one month.
      // eslint-disable-next-line no-unused-vars
      const { months, src, eng, ...rest } = p;
      const m = months?.[period.id];
      return m ? { ...rest, months, eng: m } : { ...rest, ...(months ? { months } : {}) };
    });
  const traffic = data.traffic && period.id !== 'all' ? monthTraffic(data.traffic, period) : data.traffic;
  return { ...data, catalog, traffic, period, filters: { ...f, category, productName: chosen?.name || '' } };
}

const MONTH_KEY = { 11: '2026-11', 10: '2026-10', 9: '2026-09' };
function monthTraffic(t, period) {
  const m = (t.months || []).find((x) => x.month === MONTH_KEY[period.id]);
  return m ? { ...t, focus: m.month } : t;
}

/** Short sentence naming what's filtered, for headings and empty states. */
export function filterSummary(data) {
  const f = data?.filters || {};
  const parts = [data?.period ? `${data.period.label} (${data.period.short})` : 'All activity'];
  if (f.category) parts.push(f.category === MINE ? 'Your categories' : nice(f.category));
  if (f.productName) parts.push(f.productName);
  if (f.compare === 'partners') parts.push('compared with ayna partners');
  return parts.join(' · ');
}

export const MONTH_SHORT = { 8: 'Aug (from Aug 29)', 9: 'Sep', 10: 'Oct', 11: 'Nov', 12: 'Dec' };
/** The brand's own totals for the month before the selected one, or null (last-3-months view, or no earlier month). */
export function previousMonth(data, products) {
  const id = data?.period?.id;
  if (!id || id === 'all') return null;
  const prev = String(Number(id) - 1);
  if (!MONTH_SHORT[prev]) return null;
  const t = { label: MONTH_SHORT[prev], seen: 0, opened: 0, buy: 0 };
  for (const p of products || []) { const m = p.months?.[prev]; if (m) { t.seen += m.seen || 0; t.opened += m.opened || 0; t.buy += m.buy || 0; } }
  return t;
}
