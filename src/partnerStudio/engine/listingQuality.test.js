import { describe, it, expect } from 'vitest';
import { listingQuality, brandQuality, qualityLabel } from './listingQuality.js';
import { FACT_KEYS } from './intel.js';

const full = { summary: 'x', whoItsFor: 'x', ingredients: true, howToUse: true, warnings: true, image: true, price: 10, buyLink: 'u', stores: ['a', 'b'] };
const allFacts = Object.fromEntries(FACT_KEYS.map((k) => [k, 'no']));

describe('listingQuality', () => {
  it('gives 100 to a complete, well documented listing', () => {
    expect(listingQuality({ facts: full, safety: allFacts, research: { level: 'robust' } }).score).toBe(100);
  });
  it('scales to 100 without claim research and lists fixes by points', () => {
    const r = listingQuality({ facts: { ...full, stores: ['a'] }, safety: {} });
    expect(r.researched).toBe(false);
    expect(r.parts.evidence).toBeNull();
    expect(r.fixes[0].part).toBe('safety');
    expect(r.fixes.some((f) => /second store/.test(f.text))).toBe(true);
    expect(r.score).toBe(Math.round((35 + 0 + 15 * (2 / 3)) * (100 / 85)));
    expect(r.fixes[0].gain).toBe(41);
  });
  it('compares with the category', () => {
    const q = brandQuality([{ id: 'a', brand: 'A', category: 'pad', facts: full, safety: allFacts }, { id: 'b', brand: 'B', category: 'pad', facts: {}, safety: {} }], 'A');
    expect(q.rows).toHaveLength(1);
    expect(q.categoryAverage).toBe(Math.round((q.rows[0].score + 0) / 2));
    expect(qualityLabel(q.average)).toBe('Excellent');
  });
});

describe('relevant facts', () => {
  it('only counts facts that matter in the category', () => {
    const sup = { id: 's', brand: 'A', category: 'supplement', facts: full, safety: { fragrance: 'no', dyes: 'no' }, research: { level: 'robust' } };
    const q = brandQuality([sup, { id: 't', brand: 'B', category: 'supplement', facts: {}, safety: { dyes: 'yes' } }], 'A');
    expect(q.rows[0].parts.safety).toBe(1);
    expect(q.rows[0].score).toBe(100);
  });
});
