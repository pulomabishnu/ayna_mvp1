import { describe, it, expect } from 'vitest';
import { editMessage, categoryOptions, EDIT_FIELDS } from './productEdit.js';
import { vsAverage, DEF } from './definitions.js';

describe('product information edits', () => {
  const p = { id: 'p1', name: 'Demo Balm', category: 'intimate-care' };
  it('sends only the fields the brand filled in, plus category changes', () => {
    const m = editMessage(p, { price: ' $18.99 for 30 ml ', warnings: '' , note: 'See our site' }, { categories: ['intimate-care', 'pelvic-floor'], current: ['intimate-care'] });
    expect(m.actionId).toBe('edit-p1');
    expect(m.body).toBe('Price: $18.99 for 30 ml\nAdd to categories: Pelvic floor\nNote: See our site');
  });
  it('sends nothing when nothing changed', () => {
    expect(editMessage(p, {}, { categories: ['intimate-care'], current: ['intimate-care'] })).toBeNull();
  });
  it('lists every catalog category once, never combined rows', () => {
    expect(categoryOptions([{ category: 'pad' }, { category: 'pad' }, { category: 'cup' }, { category: 'lube', aggregate: true }]).map((c) => c.id)).toEqual(['cup', 'pad']);
    expect(EDIT_FIELDS.length).toBe(8);
  });
});

describe('metric definitions', () => {
  it('defines click-through rate as clicks to retailer over card opens', () => {
    expect(DEF.ctr).toMatch(/clicks to retailer ÷ product card opens/);
  });
  it('compares with the average using a 10% band', () => {
    expect(vsAverage(12, 10)).toBe('above');
    expect(vsAverage(10.5, 10)).toBe('same');
    expect(vsAverage(8, 10)).toBe('below');
    expect(vsAverage(null, 10)).toBeNull();
  });
});
