import { describe, it, expect } from 'vitest';
import { applyFilters, MINE, filterSummary } from './filters.js';
import { compareSet } from './compare.js';

const catalog = [
  { id: 'a1', name: 'Acme Pad', brand: 'Acme', category: 'pad', eng: { seen: 2, opened: 10, detail: 1, buy: 3 }, months: { 10: { opened: 6, buy: 2 }, 11: { opened: 5, buy: 1 } }, src: { search: 1, browse: 2 } },
  { id: 'a2', name: 'Acme Cup', brand: 'Acme', category: 'cup', eng: { opened: 4, buy: 0 } },
  { id: 'p1', name: 'Partner Pad', brand: 'Partner Co', partner: true, category: 'pad', eng: { opened: 8, buy: 4 }, months: { 11: { opened: 8, buy: 4 } } },
  { id: 'o1', name: 'Other Pad', brand: 'Other Labs', category: 'pad', eng: { opened: 2, buy: 0 } },
  { id: 'o2', name: 'Other Wash', brand: 'Other Labs', category: 'wash', eng: { opened: 20, buy: 2 } },
];
const data = { catalog, traffic: { people: 10, months: [{ month: '2026-11', people: 7, openers: 2, pageviews: 9 }] } };

describe('filter row', () => {
  it('a month swaps in that month’s numbers and drops whole-window discovery sources', () => {
    const f = applyFilters(data, 'Acme', { period: '11', category: '', compare: 'all', product: '' });
    expect(f.catalog.find((p) => p.id === 'a1').eng).toEqual({ opened: 5, buy: 1 });
    expect(f.catalog.find((p) => p.id === 'a1').src).toBeUndefined();
    expect(f.catalog.find((p) => p.id === 'a2').eng).toBeUndefined();
    expect(f.traffic.focus).toBe('2026-11');
    expect(f.period.range).toBe('Nov 1 to Nov 27');
  });
  it('category, your categories and brand partners narrow the comparison but keep your own products', () => {
    expect(applyFilters(data, 'Acme', { period: 'all', category: 'pad', compare: 'all', product: '' }).catalog.map((p) => p.id)).toEqual(['a1', 'p1', 'o1']);
    expect(applyFilters(data, 'Acme', { period: 'all', category: MINE, compare: 'all', product: '' }).catalog.map((p) => p.id)).toEqual(['a1', 'a2', 'p1', 'o1']);
    expect(applyFilters(data, 'Acme', { period: 'all', category: '', compare: 'partners', product: '' }).catalog.map((p) => p.id)).toEqual(['a1', 'a2', 'p1']);
  });
  it('a product picks its own category and keeps every competitor in it', () => {
    const f = applyFilters(data, 'Acme', { period: 'all', category: '', compare: 'all', product: 'a1' });
    expect(f.catalog.map((p) => p.id)).toEqual(['a1', 'p1', 'o1']);
    expect(filterSummary(f)).toContain('Acme Pad');
  });
});

describe('comparison set', () => {
  it('ranks brands by product views and averages over other brands with views', () => {
    const x = compareSet(catalog, 'Acme');
    expect(x.tot).toEqual({ seen: 2, opened: 14, detail: 1, buy: 3 });
    expect(x.rank).toBe(2);
    expect(x.activeBrands).toBe(3);
    expect(x.avg.opened).toBe(15);
    expect(x.avg.ctr).toBe(20);
    expect(x.brands.find((r) => r.brand === 'Partner Co').partner).toBe(true);
  });
});

describe('previousMonth', () => {
  it('sums the month before the selected one and is null for the 3-month view', async () => {
    const { previousMonth } = await import('./filters.js');
    const products = [{ months: { 9: { seen: 2, opened: 3, buy: 1 }, 10: { seen: 5, opened: 4, buy: 2 } } }, { months: { 9: { seen: 1, opened: 1, buy: 0 } } }];
    expect(previousMonth({ period: { id: '10' } }, products)).toEqual({ label: 'Sep', seen: 3, opened: 4, buy: 1 });
    expect(previousMonth({ period: { id: 'all' } }, products)).toBeNull();
  });
});
