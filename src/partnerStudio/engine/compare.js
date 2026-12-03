/* The comparison every activity page uses: your products against every other
   product in the (filtered) catalog, by name. Aggregate counts only. */
import { engagementOf } from './engagement.js';
import { rate } from './market.js';

const KEYS = ['seen', 'opened', 'detail', 'buy'];
const zero = () => ({ seen: 0, opened: 0, detail: 0, buy: 0 });
const r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);

export function compareSet(catalog, brand) {
  const products = (catalog || []).map((p) => {
    const e = engagementOf(p);
    return { ...p, ...e, you: p.brand === brand, partner: !!p.partner, ctr: rate(e.buy, e.opened) };
  });
  const byBrand = new Map();
  for (const p of products) {
    const r = byBrand.get(p.brand) || { brand: p.brand, you: p.you, partner: false, products: 0, ...zero() };
    r.products += 1;
    r.partner = r.partner || p.partner;
    for (const k of KEYS) r[k] += p[k];
    byBrand.set(p.brand, r);
  }
  const brands = [...byBrand.values()].map((r) => ({ ...r, ctr: rate(r.buy, r.opened) }))
    .sort((x, y) => y.opened - x.opened || y.buy - x.buy || x.brand.localeCompare(y.brand));
  const active = brands.filter((r) => r.opened > 0);
  active.forEach((r) => { r.rank = active.filter((x) => x.opened > r.opened).length + 1; });
  const totalOpened = brands.reduce((a, r) => a + r.opened, 0);
  brands.forEach((r) => { r.share = rate(r.opened, totalOpened); });
  const me = byBrand.get(brand) ? brands.find((r) => r.brand === brand) : { brand, you: true, products: 0, ...zero(), ctr: null, share: null };
  const others = brands.filter((r) => r.brand !== brand);
  const otherActive = others.filter((r) => r.opened > 0);
  const sum = (rows, k) => rows.reduce((a, r) => a + r[k], 0);
  const avg = Object.fromEntries(KEYS.map((k) => [k, otherActive.length ? r1(sum(others, k) / otherActive.length) : null]));
  avg.ctr = rate(sum(others, 'buy'), sum(others, 'opened'));
  const mine = products.filter((p) => p.you).sort((x, y) => y.opened - x.opened || y.buy - x.buy || x.name.localeCompare(y.name));
  const tot = mine.reduce((a, p) => { for (const k of KEYS) a[k] += p[k]; return a; }, zero());
  return {
    products,
    mine,
    tot,
    ctr: rate(tot.buy, tot.opened),
    brands,
    me,
    rank: me?.rank || null,
    activeBrands: active.length,
    brandCount: brands.length,
    avg,
    // Average per product with any views, and overall click-through of the comparison (chart guide lines).
    productAvgViews: r1(products.filter((p) => p.opened > 0).reduce((a, p) => a + p.opened, 0) / (products.filter((p) => p.opened > 0).length || 1)),
    poolCtr: rate(sum(brands, 'buy'), totalOpened),
  };
}
