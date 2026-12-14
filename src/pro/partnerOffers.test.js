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
  it('ships every recovered code inactive until it is verified (Dec 14)', async () => {
    const { PRO_PARTNER_OFFERS } = await import('./partnerOffers.js');
    expect(PRO_PARTNER_OFFERS.length).toBeGreaterThan(5);
    expect(PRO_PARTNER_OFFERS.every((o) => o.active === false)).toBe(true);
  });
});
