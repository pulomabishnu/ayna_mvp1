import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { researchedBrands, productsOf, documentationLevel, pageFactConflicts, researchMeta, PRODUCTS } from './claimsResearch.js';

describe('claim research registry', () => {
  it('covers Momotaro Apotheca and Lava beyond the pilot brands', () => {
    expect(researchedBrands()).toEqual(expect.arrayContaining(['Momotaro Apotheca', 'Lava', 'Neycher']));
    expect(productsOf('Momotaro Apotheca')).toHaveLength(7);
    expect(productsOf('Lava')).toHaveLength(5);
  });
  it('every brand carries a review record and every claim a known backing', () => {
    for (const b of researchedBrands()) expect(researchMeta(b).review.status).toMatch(/draft|reviewed/);
    for (const p of PRODUCTS) for (const c of p.claims) expect(['product_study', 'ingredient_study', 'unnamed_study', 'none']).toContain(c.backing);
  });
  it('documentation level describes sources, not efficacy', () => {
    expect(documentationLevel([{ backing: 'product_study' }, { backing: 'none' }]).level).toBe('robust');
    expect(documentationLevel([{ backing: 'ingredient_study' }, { backing: 'none' }]).level).toBe('fair');
    expect(documentationLevel([{ backing: 'ingredient_study' }, { backing: 'none' }, { backing: 'none' }]).level).toBe('limited');
    expect(documentationLevel([{ backing: 'unnamed_study' }]).level).toBe('none');
  });
  it('flags where the brand page states a fact ayna lists differently', () => {
    expect(pageFactConflicts({ pageFacts: { fragrance: 'no', note: 'x' } }, { fragrance: { status: 'yes' } })).toEqual([{ attr: 'fragrance', page: 'no', ayna: 'yes' }]);
    expect(pageFactConflicts({ pageFacts: { fragrance: 'no' } }, { fragrance: { status: 'no' } })).toEqual([]);
  });
});

describe('wording guard: no simulated shoppers in the brand-facing product', () => {
  const dirs = ['src/partnerStudio/v2', 'src/partnerStudio/engine'];
  const files = ['src/partnerStudio/PartnerStudio.jsx', ...dirs.flatMap((d) => readdirSync(d).filter((f) => /\.(js|jsx)$/.test(f) && !f.includes('.test.')).map((f) => join(d, f)))];
  // Code comments may explain that there is no simulation; only shipped text and code count.
  const code = (f) => readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '');
  const brandFacing = files.filter((f) => !/(fixture|readiness|benchmark|scenarios|explore|metrics|rollup|history|competitive|quickAnswers|actionGroups|reports|brief|filters|market|discovery|engagement|evidence|definitions|categories|claimsResearch|listingText|priceChecks|submissions|privacy|productEdit|search|invite|compare)\.js$/.test(f));
  it.each(brandFacing)('%s never mentions test shoppers or simulation', (f) => {
    expect(code(f)).not.toMatch(/test shopper|simulat|fictional shopper/i);
  });
  it.each(brandFacing)('%s has no em dashes in user-facing text', (f) => {
    expect(code(f)).not.toMatch(new RegExp(String.fromCharCode(0x2014)));
  });
});
