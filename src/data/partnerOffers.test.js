import { describe, it, expect } from 'vitest';
import { PARTNER_OFFERS, partnerOfferFor } from './partnerOffers.js';

describe('partner offers', () => {
  it('every offer has a code, products and a dated source', () => {
    for (const o of PARTNER_OFFERS) {
      expect(o.code).toMatch(/^\S+$/);
      expect(o.productIds.length).toBeGreaterThan(0);
      expect(o.source).toMatch(/20\d\d-\d\d-\d\d/);
      expect(o.show).toBe(false);
    }
  });
  it('no product has two offers, and excluded products have none', () => {
    const seen = new Set();
    for (const o of PARTNER_OFFERS) for (const id of o.productIds) { expect(seen.has(id)).toBe(false); seen.add(id); }
    expect(partnerOfferFor('p-proov-path-to-pregnancy')).toBeNull();
  });
  it('expiry dates are valid ISO dates', () => {
    for (const o of PARTNER_OFFERS) if (o.expires) expect(Number.isNaN(Date.parse(o.expires))).toBe(false);
  });
});
