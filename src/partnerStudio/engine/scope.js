/**
 * Dashboard filters and chart insights for Brand Studio v2. Pure.
 *
 * scopeData: the same payload with the brand's own products narrowed to one product or one
 * category. Competitors in that category stay, so comparisons still have peers. Every page,
 * export and Ask ayna run on the scoped payload, so the numbers always agree.
 */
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

const MONTH_ORDER = ['8', '9', '10', '11', '12'];
const MONTH_LABEL = { 8: 'Aug 29 to 31', 9: 'Sep', 10: 'Oct', 11: 'Nov 1 to 27', 12: 'Dec' };

/** Monthly activity from the export, summed over products (each product counted on its own). */
export function monthlyTrend(own) {
  const out = {};
  for (const p of own || []) for (const [m, v] of Object.entries(p.months || {})) {
    const r = out[m] || { seen: 0, opened: 0, store: 0 };
    r.seen += v.seen || 0; r.opened += v.opened || 0; r.store += v.buy || 0;
    out[m] = r;
  }
  return MONTH_ORDER.filter((m) => out[m]).map((m) => ({ key: m, label: MONTH_LABEL[m] || m, ...out[m] }));
}

const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/** One plain sentence about a trend, or null when there is nothing honest to say. */
export function trendInsight(points, { metric = 'seen', noun = 'views', partialLast = false } = {}) {
  const pts = (points || []).filter((p) => p[metric] != null);
  if (pts.length < 2) return null;
  const a = pts[pts.length - 2]; const b = pts[pts.length - 1];
  const peak = pts.reduce((x, y) => (y[metric] > x[metric] ? y : x));
  const total = pts.reduce((n, p) => n + p[metric], 0);
  if (!total) return `No ${noun} in this period yet.`;
  const dir = b[metric] > a[metric] ? 'up' : b[metric] < a[metric] ? 'down' : 'flat';
  const move = dir === 'flat' ? `held at ${b[metric]}` : `went ${dir} from ${a[metric]} in ${a.label} to ${b[metric]} in ${b.label}`;
  return `${noun.charAt(0).toUpperCase() + noun.slice(1)} ${move}${partialLast ? ' (a partial month)' : ''}. The busiest was ${peak.label}, with ${peak[metric]}. Counts this small move a lot from one shopper, so treat this as direction, not a rate.`;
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
