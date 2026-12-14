import { describe, expect, it } from 'vitest';
import { diversifyByBrand } from './diversify.js';

const P = (id, brand) => ({ id, brand, name: id });
describe('diversifyByBrand', () => {
  it('keeps #1 and the order, one per brand first', () => {
    const out = diversifyByBrand([P('a', 'X'), P('b', 'Y'), P('c', 'Y'), P('d', 'Z'), P('e', 'Y')], 5).map((p) => p.id);
    expect(out).toEqual(['a', 'b', 'd', 'c', 'e']);
  });
  it('never drops a product', () => { expect(diversifyByBrand([P('a', 'X'), P('b', 'X')]).length).toBe(2); });
  it('only reorders within the first n', () => {
    expect(diversifyByBrand([P('a', 'X'), P('b', 'X'), P('c', 'Y')], 1).map((p) => p.id)).toEqual(['a', 'b', 'c']);
  });
});

import { diversifyTop, productKind } from './diversify.js';
describe('diversifyTop (Dec 14, three heat products in the top 3)', () => {
  const it3 = [{ id: 'a', k: 'heat', score: 94 }, { id: 'b', k: 'heat', score: 94 }, { id: 'c', k: 'tens', score: 87 }, { id: 'd', k: 'topical', score: 85 }];
  it('keeps #1 and brings close matches of other kinds up', () => {
    expect(diversifyTop(it3, (x) => x.k, 3).slice(0, 3).map((x) => x.id)).toEqual(['a', 'c', 'd']);
  });
  it('fit still beats variety when the other kind is far behind', () => {
    const far = [{ id: 'a', k: 'heat', score: 95 }, { id: 'b', k: 'heat', score: 93 }, { id: 'c', k: 'tens', score: 60 }];
    expect(diversifyTop(far, (x) => x.k, 3).map((x) => x.id)).toEqual(['a', 'b', 'c']);
  });
  it('treats a heat patch and a heating pad as the same kind', () => {
    expect(productKind({ name: 'Cora Heat Patch' }, 'cramp_device:heat')).toBe(productKind({ name: 'Comfytemp Heating Pad' }, 'cramp_device:heat'));
  });
});
