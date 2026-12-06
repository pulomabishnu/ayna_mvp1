/* Category share, brand rank, shopper journey, peer benchmark and Overview insights.
   Research basis (Dec 3): Amazon Brand Analytics (brand share and the impression-to-purchase
   funnel per product), Google Merchant Center (best sellers in your category), Klaviyo
   benchmarks (Poor / Fair / Good / Excellent against a peer group, by percentile), Shopify
   Analytics Insights (a short stream of the most important signals at the top).
   Real activity only, never simulated. Rates need 30 people; benchmarks need 5 comparable brands. */
import { engagementOf } from './engagement.js';
import { marketRollup, rate } from './market.js';
import { SMALL } from './definitions.js';
import { monthlyTrend } from './scope.js';
import { brandQuality } from './listingQuality.js';

export const PEER_MIN_BRANDS = 5;

const catName = (slug) => { const s = String(slug || 'other').replace(/-/g, ' '); return s.charAt(0).toUpperCase() + s.slice(1); };

/** Saw → opened → product page → store, with a step rate only when the step before has 30+ people. */
export function journey(tot, { seenSince = null } = {}) {
  const t = { seen: 0, opened: 0, detail: 0, buy: 0, ...(tot || {}) };
  const steps = [
    { key: 'seen', label: 'Product appearances', n: t.seen, note: seenSince ? `Since ${seenSince}` : undefined },
    { key: 'opened', label: 'Product views', n: t.opened },
    { key: 'detail', label: 'Website page views', n: t.detail, note: 'website only' },
    { key: 'buy', label: 'Clicks to store', n: t.buy },
  ];
  // Rates follow opens, the one step every shopper passes through (appearances began Oct 28).
  return steps.map((s, i) => {
    const from = i === 0 ? null : (s.key === 'buy' ? steps[1] : steps[i - 1]);
    // A later step can outnumber an earlier one when they were tracked over different dates; no rate then.
    const ok = from && from.n >= SMALL && s.n <= from.n && !(seenSince && from.key === 'seen');
    return { ...s, from: from?.label || null, rate: ok ? rate(s.n, from.n) : null, small: Boolean(from) && from.n < SMALL };
  });
}

/** The biggest drop in the journey, as one sentence, or null. */
export function journeyInsight(steps) {
  const rated = (steps || []).filter((s) => s.rate != null && s.key !== 'detail');
  if (!rated.length) return steps?.[1]?.n ? `${steps[1].n} ${steps[1].n === 1 ? 'person' : 'people'} opened your products. Rates show at 30 people.` : null;
  const worst = [...rated].sort((a, b) => a.rate - b.rate)[0];
  return `The biggest drop is from "${worst.from.toLowerCase()}" to "${worst.label.toLowerCase()}": ${Math.round(worst.rate)}% go on.`;
}

/** Each of the brand's categories: share of product views, rank among brands, the average competitor and the top products. */
export function categoryStanding(catalog, brand) {
  const rows = marketRollup(catalog, brand).filter((c) => c.mine > 0);
  return rows.map((c) => {
    const brands = [...c.byBrand.values()].filter((b) => !b.aggregate);
    const active = brands.filter((b) => b.opened > 0);
    const me = c.byBrand.get(brand);
    const others = active.filter((b) => b.brand !== brand);
    const avg = others.length ? Math.round((others.reduce((n, b) => n + b.opened, 0) / others.length) * 10) / 10 : null;
    const mine = me?.opened || 0;
    // Same rule as rates: no rank, share or average until you have SMALL (30) product views.
    // With 3 views, one extra visit moves the rank, so it would read as a result when it is noise.
    const early = mine > 0 && mine < SMALL;
    const rank = mine > 0 && !early ? active.filter((b) => b.opened > me.opened).length + 1 : null;
    const top = (catalog || []).filter((p) => p.category === c.id && !p.aggregate)
      .map((p) => ({ id: p.id, name: p.name, brand: p.brand, partner: !!p.partner, opened: engagementOf(p).opened, you: p.brand === brand }))
      .filter((p) => p.opened > 0).sort((a, b) => b.opened - a.opened).slice(0, 5);
    return { id: c.id, label: catName(c.id), opened: c.opened, myOpened: c.myOpened, share: early ? null : c.myShare, rank, activeBrands: active.length, brands: c.brandCount, avg: early ? null : avg, mine, early, need: early ? SMALL - mine : 0, top };
  }).sort((a, b) => b.myOpened - a.myOpened || b.opened - a.opened);
}

/** One sentence for the share card. */
export function standingInsight(rows) {
  const r = (rows || []).find((x) => x.opened > 0);
  if (!r) return null;
  if (r.early) return `Rank, share and the average competitor show once your ${r.label.toLowerCase()} products reach ${SMALL} product views (you have ${r.mine}).`;
  if (!r.rank) return `No shopper opened your ${r.label.toLowerCase()} products in this period, while ${r.activeBrands} ${r.activeBrands === 1 ? 'brand' : 'brands'} in the category had views.`;
  const vs = r.avg == null ? '' : r.mine > r.avg ? `, above the average competitor (${r.avg})` : r.mine < r.avg ? `, below the average competitor (${r.avg})` : ', level with the average competitor';
  return `In ${r.label.toLowerCase()} you rank #${r.rank} of ${r.activeBrands} brands with views and hold ${Math.round(r.share)}% of product views${vs}.`;
}

const STATUS = [[25, 'Poor'], [50, 'Fair'], [75, 'Good'], [101, 'Excellent']];

/** Click-through rate against brands in the same categories (Klaviyo-style), or why it can't be compared yet. */
export function peerBenchmark(catalog, brand) {
  const cats = new Set((catalog || []).filter((p) => p.brand === brand).map((p) => p.category));
  const byBrand = new Map();
  for (const p of catalog || []) {
    if (!cats.has(p.category) || p.aggregate) continue;
    const e = engagementOf(p);
    const r = byBrand.get(p.brand) || { brand: p.brand, opened: 0, buy: 0 };
    r.opened += e.opened; r.buy += e.buy; byBrand.set(p.brand, r);
  }
  const me = byBrand.get(brand) || { opened: 0, buy: 0 };
  const peers = [...byBrand.values()].filter((b) => b.brand !== brand && b.opened >= SMALL).map((b) => rate(b.buy, b.opened)).sort((a, b) => a - b);
  if (me.opened < SMALL) return { ok: false, reason: 'you', need: SMALL - me.opened, opened: me.opened, peers: peers.length };
  if (peers.length < PEER_MIN_BRANDS) return { ok: false, reason: 'peers', peers: peers.length };
  const mine = rate(me.buy, me.opened);
  const below = peers.filter((v) => v < mine).length;
  const percentile = Math.round((below / peers.length) * 100);
  const median = peers[Math.floor(peers.length / 2)];
  return { ok: true, value: mine, median, percentile, peers: peers.length, status: STATUS.find(([cut]) => percentile < cut)[1] };
}

const gap = (items) => (items.find((i) => i.id === 'quality')?.tone === 'pink' ? -1 : 0);

/** Up to 3 signals for the top of Overview, most useful first. Each one is a fact from real data. */
export function overviewInsights({ intel, catalog, brand }) {
  const out = [];
  const own = intel?.own || [];
  const opp = intel?.opportunities?.[0];
  if (opp) out.push({ id: 'fix', tone: 'pink', text: opp.title, action: opp.action });
  const trend = monthlyTrend(own).filter((p) => p.key !== '8');
  if (trend.length >= 3) {
    const v = trend.map((p) => p.opened);
    const last = v.slice(-3);
    if (last[0] < last[1] && last[1] < last[2]) out.push({ id: 'streak', tone: 'sky', text: `Product views rose 3 months in a row (${last.join(', ')}).`, action: { view: 'performance', section: 'trend' } });
  }
  const st = categoryStanding(catalog, brand)[0];
  if (st?.rank) out.push({ id: 'rank', tone: 'sky', text: `#${st.rank} of ${st.activeBrands} brands in ${st.label.toLowerCase()} by product views.`, action: { view: 'competitors', section: 'share' } });
  const lead = own.map((p) => ({ p, n: engagementOf(p).opened })).sort((a, b) => b.n - a.n);
  const total = lead.reduce((n, x) => n + x.n, 0);
  if (lead.length > 1 && total && lead[0].n / total >= 0.5) out.push({ id: 'lead', tone: 'butter', text: `One product brings ${Math.round((lead[0].n / total) * 100)}% of your product views.`, action: { product: lead[0].p.id } });
  const q = brandQuality(catalog, brand);
  if (q.rows.length && q.categoryAverage != null) {
    const gap = q.average - q.categoryAverage;
    out.push({ id: 'quality', tone: gap < 0 ? 'pink' : 'sky', text: gap < 0 ? `Your listings score ${q.average} for completeness, ${-gap} below your category (${q.categoryAverage}).` : `Your listings score ${q.average} for completeness, ${gap ? `${gap} above` : 'level with'} your category (${q.categoryAverage}).`, action: { view: 'edit' } });
  }
  // The fix comes first; a below-category quality score outranks the other signals.
  const order = { fix: 0, quality: gap(out) < 0 ? 1 : 4, streak: 2, rank: 3, lead: 5 };
  return out.sort((a, b) => order[a.id] - order[b.id]).slice(0, 3);
}

/** Pure: one sentence about the brand's search picture. Exported for tests. */
export function searchInsight(s, ownCats) {
  if (!s?.people) return null;
  const mine = (s.topics || []).filter((t) => ownCats.has(t.id));
  const matched = (s.matched || []).reduce((n, m) => n + m.people, 0);
  const lead = `${s.unsorted >= s.people / 2 ? 'Most searches did not fit one product type: shoppers search by symptom or need. ' : ''}`;
  if (matched) return `${lead}${matched} ${matched === 1 ? 'person' : 'people'} searched their way straight to one of your products. Using the words shoppers use (the symptom, not only the product type) in your listing helps ayna match more of them.`;
  if (mine.length) return `${lead}${mine.reduce((n, t) => n + t.people, 0)} people searched your categories, but no search pointed to one of your products by name. Naming the needs your product meets in its listing helps ayna match these searches.`;
  return `${lead}No search in this period was about your categories yet.`;
}

/** Chart notes (Shopify-style annotations): what the brand changed in each period of a trend.
    points: [{ label, key?, start? }]; edits: [{ createdAt, status }]; evidenceChecked: ISO date. */
export function chartNotes(points, { edits = [], evidenceChecked = null } = {}) {
  if (!points?.length) return [];
  const idx = (iso) => {
    const d = String(iso || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return -1;
    if (points[0].start) { let i = -1; points.forEach((p, j) => { if (p.start <= d) i = j; }); return i; }
    return points.findIndex((p) => String(p.key) === String(Number(d.slice(5, 7))));
  };
  const out = points.map(() => ({ sent: 0, live: 0, research: false }));
  for (const e of edits || []) { const i = idx(e.createdAt); if (i >= 0) { out[i].sent += 1; if (e.status === 'done') out[i].live += 1; } }
  const r = idx(evidenceChecked); if (r >= 0) out[r].research = true;
  return out.map((n, i) => {
    const parts = [];
    if (n.sent) parts.push(`${n.sent} ${n.sent === 1 ? 'edit' : 'edits'} sent${n.live ? `, ${n.live} live` : ''}`);
    if (n.research) parts.push('claim research added');
    return parts.length ? { label: points[i].label, text: parts.join('; ') } : null;
  }).filter(Boolean);
}

/** Price ladder (Google Merchant Center price competitiveness): every priced product in a category,
    the median, and where the brand's products sit as a percentile. */
export function priceLadder(catalog, brand, category) {
  const items = (catalog || []).filter((p) => p.category === category && !p.aggregate && Number.isFinite(Number(p.facts?.price)) && Number(p.facts.price) > 0)
    .map((p) => ({ id: p.id, name: p.name, brand: p.brand, price: Number(p.facts.price), you: p.brand === brand }))
    .sort((a, b) => a.price - b.price);
  if (items.length < 3) return null;
  const prices = items.map((i) => i.price);
  const mid = Math.floor(prices.length / 2);
  const median = prices.length % 2 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2;
  const mine = items.filter((i) => i.you).map((i) => ({ ...i, percentile: Math.round((prices.filter((x) => x < i.price).length / prices.length) * 100) }));
  return { category, items, min: prices[0], max: prices[prices.length - 1], median, mine };
}

export function ladderInsight(l, name = (x) => x.name) {
  if (!l?.mine?.length) return null;
  const hi = [...l.mine].sort((a, b) => b.percentile - a.percentile)[0];
  const lo = [...l.mine].sort((a, b) => a.percentile - b.percentile)[0];
  const money = (n) => `$${Number(n).toFixed(n % 1 ? 2 : 0)}`;
  if (l.mine.length === 1) return `${name(hi)} (${money(hi.price)}) costs more than ${hi.percentile}% of the ${l.items.length} priced products in this category. The median is ${money(l.median)}.`;
  return `Your prices run from ${money(lo.price)} to ${money(hi.price)}, higher than ${lo.percentile}% to ${hi.percentile}% of the ${l.items.length} priced products in this category. The median is ${money(l.median)}.`;
}
