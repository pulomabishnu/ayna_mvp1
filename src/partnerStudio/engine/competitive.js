/* Competitive pages built only from data ayna already holds: public listing
   facts, where products are sold, and the product match simulation. Pure. */

const pct = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : null);
const median = (xs) => {
  const v = xs.filter((x) => x != null && Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 100) / 100;
};

/* ---------- Listing information gaps ---------- */
export const FIELDS = [
  { key: 'price', label: 'Price', has: (f) => f.price != null, fix: 'Send the current price and pack size.' },
  { key: 'ingredients', label: 'Ingredients or materials', has: (f) => f.ingredients, fix: 'Send the full ingredient or materials list from the label.' },
  { key: 'howToUse', label: 'How to use', has: (f) => f.howToUse, fix: 'Send the use instructions.' },
  { key: 'warnings', label: 'Warnings', has: (f) => f.warnings, fix: 'Send the warnings printed on the label.' },
  { key: 'whoItsFor', label: 'Who it’s for', has: (f) => f.whoItsFor, fix: 'Say who the product is made for, in plain words.' },
  { key: 'summary', label: 'Description', has: (f) => f.summary, fix: 'Send a short plain description.' },
  { key: 'image', label: 'Product photo', has: (f) => f.image, fix: 'Send a clear product photo on a plain background.' },
  { key: 'buyLink', label: 'Buy link', has: (f) => f.buyLink, fix: 'Send the product page link shoppers should buy from.' },
  { key: 'stores', label: 'Where to buy', has: (f) => (f.stores || []).length > 0, fix: 'List the stores that carry it.' },
];

/** Listing fields filled (0-100) per catalog product id: the one completeness number every page shows. */
export function fieldsFilled(catalog) {
  const out = {};
  for (const p of catalog || []) if (p.facts) out[p.id] = Math.round((FIELDS.filter((f) => f.has(p.facts)).length / FIELDS.length) * 100);
  return out;
}

/** Your products field by field, next to how often other brands in your categories fill each field. */
export function infoGaps(catalog, brand) {
  const all = (catalog || []).filter((p) => p.facts && !p.aggregate);
  const mine = all.filter((p) => p.brand === brand);
  const cats = new Set(mine.map((p) => p.category));
  const peers = all.filter((p) => p.brand !== brand && cats.has(p.category));
  const rows = mine.map((p) => {
    const checks = Object.fromEntries(FIELDS.map((f) => [f.key, Boolean(f.has(p.facts))]));
    const filled = Object.values(checks).filter(Boolean).length;
    return { id: p.id, name: p.name, category: p.category, checks, filled, score: Math.round((filled / FIELDS.length) * 100) };
  }).sort((a, b) => a.score - b.score || a.name.localeCompare(b.name));
  const peerRate = Object.fromEntries(FIELDS.map((f) => [f.key, pct(peers.filter((p) => f.has(p.facts)).length, peers.length)]));
  const myRate = Object.fromEntries(FIELDS.map((f) => [f.key, pct(mine.filter((p) => f.has(p.facts)).length, mine.length)]));
  // Gaps that matter most: fields most peers fill and some of your products don't.
  const gaps = FIELDS.map((f) => ({ ...f, missing: rows.filter((r) => !r.checks[f.key]).map((r) => r.name), peerRate: peerRate[f.key], myRate: myRate[f.key] }))
    .filter((g) => g.missing.length)
    .sort((a, b) => (b.peerRate ?? 0) - (a.peerRate ?? 0) || b.missing.length - a.missing.length);
  return { rows, peerCount: peers.length, peerRate, myRate, gaps, score: rows.length ? Math.round(rows.reduce((a, r) => a + r.score, 0) / rows.length) : null, peerScore: peers.length ? Math.round((peers.reduce((a, p) => a + FIELDS.filter((f) => f.has(p.facts)).length, 0) / (peers.length * FIELDS.length)) * 100) : null };
}

/* ---------- Retail distribution ---------- */
export const STORES = ['Amazon', 'Target', 'Walmart', 'CVS', 'Walgreens', 'Whole Foods', 'Ulta', 'Sephora', 'iHerb', 'Grove', 'App Store', 'Google Play'];
const STORE_KEY = new Map(STORES.map((s) => [s.toLowerCase(), s]));

/** One store name per listing entry; anything that isn't a known retailer is the brand's own site. */
export function storeOf(entry) {
  const t = String(entry || '').trim().toLowerCase().replace(/\.com$/, '');
  if (STORE_KEY.has(t)) return STORE_KEY.get(t);
  for (const s of STORES) if (t.startsWith(s.toLowerCase())) return s;
  return 'Brand site';
}

export function retailMatrix(catalog, brand) {
  const all = (catalog || []).filter((p) => p.facts && !p.aggregate);
  const mine = all.filter((p) => p.brand === brand);
  const cats = new Set(mine.map((p) => p.category));
  const peers = all.filter((p) => p.brand !== brand && cats.has(p.category));
  const storesOf = (p) => new Set((p.facts.stores || []).map(storeOf));
  const cols = ['Brand site', ...STORES];
  const rows = mine.map((p) => { const st = storesOf(p); return { id: p.id, name: p.name, stores: st, count: st.size, has: Object.fromEntries(cols.map((c) => [c, st.has(c)])) }; })
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const peerRate = Object.fromEntries(cols.map((c) => [c, pct(peers.filter((p) => storesOf(p).has(c)).length, peers.length)]));
  const myRate = Object.fromEntries(cols.map((c) => [c, pct(rows.filter((r) => r.stores.has(c)).length, rows.length)]));
  const usedCols = cols.filter((c) => (myRate[c] || 0) > 0 || (peerRate[c] || 0) >= 5);
  const peerBreadth = median(peers.map((p) => storesOf(p).size));
  const myBreadth = median(rows.map((r) => r.count));
  const openings = usedCols.filter((c) => c !== 'Brand site' && !(myRate[c] > 0) && (peerRate[c] || 0) >= 10)
    .sort((a, b) => (peerRate[b] || 0) - (peerRate[a] || 0));
  return { rows, cols: usedCols, peerRate, myRate, peerCount: peers.length, peerBreadth, myBreadth, openings };
}

/* ---------- Product advantage matrix (simulation + public facts) ---------- */
/** Selections per product across the simulation's scenarios. */
export function selectionsByProduct(categories) {
  const m = new Map();
  for (const c of categories || []) {
    for (const r of c.rows || []) for (const i of r.p || []) {
      const id = c.products?.[i]?.id;
      if (id) m.set(id, (m.get(id) || 0) + 1);
    }
  }
  const scenarios = (categories || []).reduce((n, c) => n + (c.rows || []).length, 0);
  return { m, scenarios };
}

export const ADV_COLS = [
  { key: 'price', label: 'Price', better: 'low', fmt: (v) => (v == null ? 'N/A' : `$${Number(v).toFixed(2)}`) },
  { key: 'completeness', label: 'Listing fields filled', better: 'high', fmt: (v) => (v == null ? 'N/A' : `${v}%`) },
  { key: 'materials', label: 'Ingredients', better: 'yes', fmt: (v) => (v ? 'Listed' : 'Missing') },
  { key: 'instructions', label: 'How to use', better: 'yes', fmt: (v) => (v ? 'Listed' : 'Missing') },
  { key: 'fresh', label: 'Facts confirmed', better: 'yes', fmt: (v) => (v ? 'Recently' : 'Overdue') },
  { key: 'selections', label: 'Simulated selections', better: 'high', fmt: (v) => String(v ?? 0) },
];

/** You and the most similar products, side by side, with the best value in each column marked. */
export function advantageRows(card, categories, filled = {}, facts = {}) {
  if (!card) return null;
  const { m } = selectionsByProduct(categories);
  const row = (x, you) => ({
    id: x.sku, name: x.name, brand: x.brand, you,
    price: x.price ?? null,
    completeness: filled[x.sku] ?? x.completeness ?? null,
    // Listing facts win over the review card when the catalog has them (same rule as Readiness).
    materials: typeof facts[x.sku]?.ingredients === 'boolean' ? facts[x.sku].ingredients : x.materials === 'complete',
    instructions: typeof facts[x.sku]?.howToUse === 'boolean' ? facts[x.sku].howToUse : x.instructions === 'present',
    fresh: x.freshness === 'current',
    selections: m.get(x.sku) || 0,
  });
  const rows = [row(card, true), ...(card.peers || []).slice(0, 8).map((p) => row(p, false))];
  const best = {};
  for (const c of ADV_COLS) {
    const vals = rows.map((r) => r[c.key]).filter((v) => v != null);
    if (!vals.length) continue;
    // Mark a best value only where products differ; a column everyone ties on marks nothing.
    if (new Set(vals.map(String)).size < 2) continue;
    if (c.better === 'low') best[c.key] = Math.min(...vals);
    else if (c.better === 'high') best[c.key] = Math.max(...vals);
    else best[c.key] = true;
  }
  const you = rows[0];
  const others = rows.slice(1);
  const wins = ADV_COLS.filter((c) => {
    const v = you[c.key];
    if (v == null) return false;
    if (c.better === 'yes') return v === true && others.filter((o) => o[c.key]).length < others.length;
    const med = median(others.map((o) => o[c.key]));
    if (med == null) return false;
    return c.better === 'low' ? v < med : v > med;
  }).map((c) => c.label);
  const behind = ADV_COLS.filter((c) => {
    const v = you[c.key];
    if (c.better === 'yes') return v === false && others.some((o) => o[c.key]);
    const med = median(others.map((o) => o[c.key]));
    if (v == null || med == null) return false;
    return c.better === 'low' ? v > med : v < med;
  }).map((c) => c.label);
  return { rows, best, wins, behind, medians: Object.fromEntries(ADV_COLS.filter((c) => c.better !== 'yes').map((c) => [c.key, median(others.map((o) => o[c.key]))])) };
}

/* ---------- Shopper need ownership (simulation) ---------- */
/** Per shopper need: who is selected most in the simulation, and your share. */
export function needOwnership(categories, brand) {
  const out = [];
  for (const c of categories || []) {
    const listed = (c.products || []).some((p) => p.brand === brand);
    if (!listed) continue;
    for (const need of c.needs || []) {
      const rows = (c.rows || []).filter((r) => r.need === need);
      const by = new Map();
      let slots = 0;
      for (const r of rows) for (const i of r.p || []) { const b = c.products?.[i]?.brand; if (!b) continue; by.set(b, (by.get(b) || 0) + 1); slots += 1; }
      const ranked = [...by.entries()].sort((a, b) => b[1] - a[1]);
      const mine = by.get(brand) || 0;
      out.push({
        category: c.id, categoryLabel: c.label, need, scenarios: rows.length, slots, possible: rows.length * (c.k || 3), mine,
        share: pct(mine, slots), leader: ranked[0] ? { brand: ranked[0][0], n: ranked[0][1], share: pct(ranked[0][1], slots) } : null,
        top: ranked.slice(0, 5).map(([b, n]) => ({ brand: b, n, share: pct(n, slots) })),
        rank: mine ? ranked.findIndex(([b]) => b === brand) + 1 : null, brands: ranked.length,
      });
    }
  }
  return out;
}
