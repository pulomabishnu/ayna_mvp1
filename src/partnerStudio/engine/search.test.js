import { describe, it, expect } from 'vitest';
import { searchStudio } from './search.js';

const nav = [{ id: 'products', label: 'Products', views: ['edit'], tabs: [['edit', 'Your products'], ['recalls', 'FDA recall check']] }, { id: 'billing', label: 'Plan and billing', views: ['billing'] }];
const catalog = [
  { id: 'a', name: 'Tampon Tribe Organic Pads', brand: 'Tampon Tribe', category: 'pad', facts: { price: 9 } },
  { id: 'b', name: 'Natracare Pads', brand: 'Natracare', category: 'pad', facts: { price: 6.5 }, partner: false },
  { id: 'c', name: 'Cora Cup', brand: 'Cora', category: 'cup', facts: {} },
];

describe('searchStudio', () => {
  it('finds pages, your products, brands and other products, in that order', () => {
    const r = searchStudio('pad', { nav, catalog, brand: 'Tampon Tribe' });
    expect(r.map((x) => x.kind)).toEqual(['mine', 'other']);
    expect(r[0]).toMatchObject({ id: 'a', label: 'Organic Pads' });
    expect(r[1].sub).toBe('Natracare · Pad · $6.50');
    expect(searchStudio('billing', { nav, catalog, brand: 'Tampon Tribe' })[0]).toMatchObject({ kind: 'page', id: 'billing' });
    expect(searchStudio('recall', { nav, catalog, brand: 'Tampon Tribe' })[0]).toMatchObject({ kind: 'page', id: 'recalls', sub: 'Products' });
    expect(searchStudio('cora', { nav, catalog, brand: 'Tampon Tribe' }).map((x) => x.kind)).toEqual(['brand', 'other']);
  });
  it('needs two letters', () => {
    expect(searchStudio('p', { nav, catalog, brand: 'X' })).toEqual([]);
  });
});
