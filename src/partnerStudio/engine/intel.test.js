import { describe, it, expect } from 'vitest';
import { brandIntel, factCount, closestProducts, positionOf, competitorTakeaways, opportunities } from './intel.js';
import { intelCsv } from './exportCsv.js';

const held = { attr: 'dyes', label: 'Dyes', value: 'unknown', effect: 'held', kind: 'allergy' };
const mk = (id, brand, over = {}) => ({
  id, brand, name: `${brand} ${id}`, category: 'intimate-care',
  facts: { price: 30, stores: ['brand.com'] },
  safety: { fragrance: 'no', dyes: 'unknown', latex: 'no' },
  match: { status: 'limited', needs: [{ id: 'vaginal.dryness', label: 'Vaginal dryness', strength: 'strong' }], sensitivities: [held], questions: [], issues: [{ code: 'allergen_unknown', severity: 'high', title: '1 allergen not confirmed', effect: 'Held back for shoppers with a dyes sensitivity.', fix: 'Confirm dyes.' }] },
  ...over,
});

const own = [
  mk('salve', 'Moon', { research: { claims: 8, productStudy: 0, ingredientStudy: 3, unnamed: 1, none: 4, level: 'limited', review: 'draft', checked: '2026-12-03', conflicts: [{ attr: 'fragrance', page: 'no', ayna: 'yes' }] }, match: { status: 'limited', needs: [{ id: 'vaginal.dryness', label: 'Vaginal dryness', strength: 'strong' }], sensitivities: [held], questions: [], issues: [{ code: 'fragrance_vulvar', severity: 'blocker', title: 'Hidden', effect: 'Hidden from shoppers with dryness.', fix: 'Confirm no fragrance.' }, { code: 'allergen_unknown', severity: 'high', title: 'x', effect: 'Held back.', fix: 'Confirm dyes.' }] } }),
  mk('oil', 'Moon', { facts: { price: 60, stores: ['brand.com'] } }),
];
const rivals = [
  mk('gel', 'Sun', { facts: { price: 29, stores: ['a', 'b', 'c'] }, safety: { fragrance: 'no', dyes: 'no', latex: 'no' }, research: { claims: 6, productStudy: 4, ingredientStudy: 0, unnamed: 0, none: 2, level: 'robust', review: 'draft' } }),
  mk('pad', 'Star', { category: 'pad', facts: { price: 10, stores: [] } }),
];
const data = { catalog: [...own, ...rivals] };

describe('brand intelligence', () => {
  const intel = brandIntel(data, 'Moon');
  it('ranks the hidden-from-its-own-shoppers fix first and words it from the page conflict', () => {
    expect(intel.opportunities[0]).toMatchObject({ id: 'fragrance_vulvar', severity: 'fix' });
    expect(intel.opportunities[0].found).toMatch(/Your product page says no perfume or synthetic fragrance, but the ingredients include scented plant ingredients/);
    expect(intel.opportunities[0].action).toMatchObject({ view: 'edit', sku: 'salve' });
  });
  it('every opportunity answers what, why, what to do and the source', () => {
    for (const o of intel.opportunities) for (const k of ['title', 'found', 'why', 'todo', 'source']) expect(o[k], `${o.id}.${k}`).toBeTruthy();
  });
  it('names a real rival with a product study, with real numbers', () => {
    const ev = intel.opportunities.find((o) => o.id === 'evidence_product_study');
    expect(ev.why).toMatch(/Sun cites a study of its own product for 4 of 6 claims/);
    expect(ev.why).not.toMatch(/undefined/);
  });
  it('headline counts come straight from the catalog', () => {
    expect(intel.headline).toMatchObject({ fullReach: 0, products: 2, claims: 8, productStudy: 0, ingredientStudy: 3, conflicts: 1 });
  });
  it('never invents an opportunity for a brand with nothing to fix', () => {
    const clean = mk('ok', 'Clean', { safety: { fragrance: 'no', dyes: 'no', latex: 'no' }, facts: { price: 30, stores: ['a', 'b'] }, match: { status: 'eligible', needs: [{ id: 'n', label: 'N' }], sensitivities: [], questions: [], issues: [] } });
    expect(brandIntel({ catalog: [clean] }, 'Clean').opportunities).toEqual([]);
  });
});

describe('competitive position', () => {
  it('counts only yes or no label facts', () => { expect(factCount(own[0]).known).toBe(2); });
  it('closest products are other brands in the same category, nearest in price', () => {
    expect(closestProducts(own[0], data.catalog).map((p) => p.id)).toEqual(['gel']);
  });
  it('position and takeaways never call a competitor worse', () => {
    const pos = positionOf(own[0], data.catalog);
    expect(pos).toMatchObject({ facts: 2, peerFactsMax: 3, stores: 1, peerStoresMax: 3 });
    const text = competitorTakeaways(own[0], pos, 'Moon').map((t) => t.text).join(' ');
    expect(text).not.toMatch(/worse|inferior|bad|poor/i);
    expect(text).toMatch(/Sun cite a study of their own product/);
  });
});

describe('exports match the dashboard', () => {
  it('CSV has one row per product with the same numbers', () => {
    const csv = intelCsv(brandIntel(data, 'Moon'), data.catalog).split('\n');
    expect(csv).toHaveLength(3);
    expect(csv[1]).toContain('Moon salve');
    expect(csv[1]).toContain('Limited reach');
    expect(csv[1]).toContain(',8,0,3,Limited,draft,');
  });
  it('opportunities() is deterministic', () => {
    const i = brandIntel(data, 'Moon');
    expect(opportunities({ own: i.own, brand: 'Moon', eligibility: i.eligibility, evidence: i.evidence, catalog: data.catalog })).toEqual(i.opportunities);
  });
});
