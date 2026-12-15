import { describe, it, expect } from 'vitest';
import { offerForProduct, proPriceFor, offerLabel } from './partnerOffers.js';

const offers = [
  { brand: 'LOLA', productIds: ['p-lola-tampon'], code: 'AYNA15', percentOff: 15, endsOn: '2027-03-31', active: true },
  { brand: 'Saalt', code: 'AYNA5', amountOff: 5, active: true },
  { brand: 'Ziggy', code: 'OFF', percentOff: 10 },
  { brand: 'Coconu', link: 'https://coconu.com/ayna', percentOff: 15, active: true },
];
describe('Pro partner offers', () => {
  it('matches by product id, or by brand when no ids are given', () => {
    expect(offerForProduct({ id: 'p-lola-tampon', brand: 'LOLA' }, { offers }).code).toBe('AYNA15');
    expect(offerForProduct({ id: 'p-lola-pad', brand: 'LOLA' }, { offers })).toBeNull();
    expect(offerForProduct({ id: 'p-saalt-cup', brand: 'saalt ' }, { offers }).code).toBe('AYNA5');
  });
  it('hides an offer after its end date', () => {
    expect(offerForProduct({ id: 'p-lola-tampon', brand: 'LOLA' }, { offers, today: new Date(2027, 3, 1) })).toBeNull();
  });
  it('computes the Pro price, never below zero', () => {
    expect(proPriceFor(20, offers[0])).toBe(17);
    expect(proPriceFor(3, offers[1])).toBe(0);
    expect(proPriceFor(null, offers[1])).toBeNull();
    expect(offerLabel(offers[0])).toBe('15% off');
    expect(offerLabel(offers[1])).toBe('$5 off');
  });
  it('only shows offers a founder turned on, and allows link-only offers', () => {
    expect(offerForProduct({ id: 'p-ziggy', brand: 'Ziggy' }, { offers })).toBeNull();
    expect(offerForProduct({ id: 'p-coconu', brand: 'Coconu' }, { offers }).link).toBe('https://coconu.com/ayna');
  });
  it('every code is on (Ameera, Dec 14) and each has a code or a link and a discount', async () => {
    const { PRO_PARTNER_OFFERS } = await import('./partnerOffers.js');
    expect(PRO_PARTNER_OFFERS.length).toBe(13);
    for (const o of PRO_PARTNER_OFFERS) {
      expect(o.active).toBe(true);
      expect(Boolean(o.code || o.link)).toBe(true);
      expect(o.percentOff > 0 || o.amountOff > 0).toBe(true);
    }
  });
  it('real catalog products pick up their brand code', async () => {
    const { ALL_PRODUCTS } = await import('../data/products.js');
    const byId = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.id, p]));
    expect(offerForProduct(byId['p-gina-starter-kit']).code).toBe('ayna30');
    expect(offerForProduct(byId['p-gina-vaginal-moisturizing-glides'])).toBeNull(); // starter kit only
    expect(offerForProduct(byId['p-sootheher-elaris-pod']).percentOff).toBe(25);
    expect(offerForProduct(byId['p-proov-complete']).code).toBe('AYNA15');
  });
});
