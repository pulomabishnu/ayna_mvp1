import { describe, it, expect } from 'vitest';
import { scopeData, brandCategories, monthlyTrend, trendInsight, leaderInsight, sourceInsight } from './scope.js';
import { applyDates } from './scope.js';

const catalog = [
  { id: 'a', brand: 'Moon', name: 'Moon Balm', category: 'intimate-care', months: { 10: { seen: 4, opened: 1, buy: 0 }, 11: { seen: 6, opened: 2, buy: 1 } } },
  { id: 'b', brand: 'Moon', name: 'Moon Caps', category: 'supplement', months: { 10: { seen: 2, opened: 0, buy: 0 } } },
  { id: 'c', brand: 'Sun', name: 'Sun Gel', category: 'intimate-care' },
  { id: 'd', brand: 'Sun', name: 'Sun Pill', category: 'supplement' },
];

describe('dashboard filters', () => {
  it('a product filter keeps that product and its category peers', () => {
    const s = scopeData({ catalog }, 'Moon', { product: 'a' });
    expect(s.data.catalog.map((p) => p.id)).toEqual(['a', 'c']);
    expect(s.active).toBe(true);
  });
  it('a category filter keeps own products and peers in that category', () => {
    expect(scopeData({ catalog }, 'Moon', { category: 'supplement' }).data.catalog.map((p) => p.id)).toEqual(['b', 'd']);
  });
  it('an unknown filter never empties the page', () => {
    const s = scopeData({ catalog }, 'Moon', { product: 'zzz', category: 'nope' });
    expect(s.active).toBe(false);
    expect(s.data.catalog).toHaveLength(4);
  });
  it('lists the brand categories, busiest first', () => {
    expect(brandCategories(catalog, 'Moon').map((c) => c.id)).toEqual(['intimate-care', 'supplement']);
  });
});

describe('chart insights', () => {
  it('monthly trend sums products in month order', () => {
    expect(monthlyTrend(catalog.slice(0, 2))).toEqual([{ key: '10', label: 'Oct', seen: 6, opened: 1, store: 0 }, { key: '11', label: 'Nov 1 to 27', seen: 6, opened: 2, store: 1 }]);
  });
  it('trend insight says direction and peak in plain words', () => {
    const t = trendInsight([{ label: 'Oct', seen: 6 }, { label: 'Nov', seen: 10 }]);
    expect(t).toMatch(/^10 views in Nov, up from 6 in Oct\./);
    const w = trendInsight([{ label: 'Nov 2', seen: 6 }, { label: 'Nov 23', seen: 1 }, { label: 'Nov 30', seen: 1 }], { unit: 'week', partialLast: true, say: (n) => `${n} ${n === 1 ? 'shopper' : 'shoppers'} saw your products` });
    expect(w).toMatch(/^1 shopper saw your products in the week of Nov 30 \(so far\), the same as the week before\. Your busiest week was the week of Nov 2, with 6\./);
    expect(trendInsight([{ label: 'Oct', seen: 0 }, { label: 'Nov', seen: 0 }])).toMatch(/No views/);
    expect(trendInsight([{ label: 'Oct', seen: 3 }])).toBeNull();
  });
  it('leader and source insights use real counts', () => {
    expect(leaderInsight([{ name: 'Balm', saw: 8 }, { name: 'Caps', saw: 2 }, { name: 'Oil', saw: 0 }])).toBe('Balm drives 80% of your views (8 of 10). 1 product has none yet.');
    expect(sourceInsight({ search: 0, browse: 5, other: 2 })).toMatch(/browsing ayna \(5 of 7\).*None came from search/);
    expect(sourceInsight({ search: 0, browse: 0, other: 0 })).toBeNull();
  });
});

describe('date filter on the export', () => {
  const data = { catalog: [{ id: 'a', brand: 'A', name: 'A a', category: 'pad', eng: { seen: 9, opened: 7, detail: 1, buy: 2 }, src: { search: 1 }, months: { 9: { seen: 0, opened: 3, detail: 0, buy: 1 }, 10: { seen: 4, opened: 5, detail: 1, buy: 1 }, 11: { seen: 6, opened: 1, detail: 0, buy: 0 } } }] };
  it('keeps everything for all time', () => {
    expect(applyDates(data, { from: '2026-08-29', to: '2026-12-03' }).coverage.kind).toBe('all');
  });
  it('uses one exact month and drops the sources it cannot split', () => {
    const r = applyDates(data, { from: '2026-10-01', to: '2026-10-31' });
    expect(r.coverage.kind).toBe('some');
    expect(r.data.catalog[0].eng).toEqual({ seen: 4, opened: 5, detail: 1, buy: 1 });
    expect(r.data.catalog[0].src).toBeUndefined();
  });
  it('says no data instead of guessing for a week or a year with nothing', () => {
    const wk = applyDates(data, { from: '2026-10-05', to: '2026-10-11' });
    expect(wk.coverage.kind).toBe('none');
    expect(wk.data.catalog[0].eng).toBeUndefined();
    expect(applyDates(data, { from: '2025-01-01', to: '2025-12-31' }).coverage.note).toMatch(/No activity in this period/);
  });
  it('leaves out a month only partly inside the dates, and says so', () => {
    const r = applyDates(data, { from: '2026-10-15', to: '2026-11-27' });
    expect(r.coverage.months).toEqual(['11']);
    expect(r.coverage.note).toMatch(/partly/);
  });
});
