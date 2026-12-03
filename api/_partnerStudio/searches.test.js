import { describe, it, expect } from 'vitest';
import { searchesFor } from './searches.js';
import { searchInsight } from '../../src/partnerStudio/engine/benchmarks.js';

describe('searchesFor', () => {
  const data = { people: 10, searches: 20, unsorted: 5, topics: { all: 4, '': 2, pad: 3, cup: 1 }, matched: { a: 2, b: 1 } };
  it('keeps topic buckets and only the brand’s own matched products', () => {
    const s = searchesFor(['a'], data);
    expect(s.topics).toEqual([{ id: 'pad', people: 3 }, { id: 'cup', people: 1 }]);
    expect(s.unsorted).toBe(5);
    expect(s.matched).toEqual([{ id: 'a', people: 2 }]);
    expect(JSON.stringify(s)).not.toMatch(/"b"/);
  });
  it('says something honest', () => {
    const s = searchesFor(['a'], data);
    expect(searchInsight(s, new Set(['pad']))).toMatch(/straight to one of your products/);
    expect(searchInsight(searchesFor([], data), new Set(['pad']))).toMatch(/searched your categories/);
  });
});
