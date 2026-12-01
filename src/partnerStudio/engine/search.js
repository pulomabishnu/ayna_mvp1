/* Studio search: pages, your products, other brands' products and brands. Pure, no requests. */

const norm = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
const cat = (c) => { const s = String(c || '').replace(/-/g, ' '); return s.charAt(0).toUpperCase() + s.slice(1); };
const short = (name, brand) => (norm(name).startsWith(`${norm(brand)} `) ? String(name).slice(String(brand).length + 1) : name);

/** Grouped results for a query: up to 4 pages, 5 of your products, 3 brands, 5 other products. */
export function searchStudio(query, { nav = [], catalog = [], brand = '' }) {
  const q = norm(query).trim();
  if (q.length < 2) return [];
  const hit = (s) => norm(s).includes(q);
  const rank = (s) => (norm(s).startsWith(q) ? 0 : 1);
  const pages = [];
  for (const sec of nav) {
    const tabs = sec.tabs || [[sec.views[0], sec.label]];
    for (const [id, label] of tabs) if (hit(label) || hit(sec.label)) pages.push({ kind: 'page', id, label, sub: sec.tabs ? sec.label : 'Page', r: rank(label) });
  }
  const live = catalog.filter((p) => p && !p.aggregate);
  const mine = live.filter((p) => p.brand === brand && (hit(p.name) || hit(p.category)))
    .map((p) => ({ kind: 'mine', id: p.id, label: short(p.name, brand), sub: `Your product · ${cat(p.category)}`, r: rank(short(p.name, brand)) }));
  const others = live.filter((p) => p.brand !== brand && (hit(p.name) || hit(p.brand)))
    .map((p) => ({ kind: 'other', id: p.id, label: p.name, sub: `${p.brand} · ${cat(p.category)}${p.facts?.price != null ? ` · $${Number(p.facts.price).toFixed(2)}` : ''}`, partner: p.partner, r: rank(p.name) }));
  const brands = [...new Set(live.map((p) => p.brand))].filter((x) => x !== brand && hit(x))
    .map((x) => ({ kind: 'brand', id: x, label: x, sub: `${live.filter((p) => p.brand === x).length} products on ayna`, r: rank(x) }));
  const by = (a, c) => a.r - c.r || String(a.label).localeCompare(String(c.label));
  return [
    ...pages.sort(by).slice(0, 4),
    ...mine.sort(by).slice(0, 5),
    ...brands.sort(by).slice(0, 3),
    ...others.sort(by).slice(0, 5),
  ];
}

