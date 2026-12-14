/**
 * Brand partner discount codes for ayna Pro members (Dec 10 sync, Notion AYNA-416).
 * Paid Pro AND active free-trial members get the same codes and see the crossed-out price.
 * Server status `active` is true during the Stripe or Apple trial, so one check covers both.
 *
 * Ameera has the compiled code list. Add one row per code, only with the brand's written OK:
 *   { brand: 'LOLA', productIds: ['p-lola-tampon'], code: 'AYNA15', percentOff: 15, endsOn: '2027-03-31', terms: 'First order only' }
 *   productIds: the products it applies to; leave it out to cover every product of that brand.
 *   Use percentOff OR amountOff (dollars). endsOn (YYYY-MM-DD) hides it after that day.
 * The crossed-out price is the catalog price; the Pro price is computed, never typed.
 */
export const PRO_PARTNER_OFFERS = [];

const norm = (s) => String(s || '').trim().toLowerCase();

export function offerForProduct(product, { offers = PRO_PARTNER_OFFERS, today = new Date() } = {}) {
  if (!product) return null;
  const day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return offers.find((o) => {
    if (!o?.code || !(o.percentOff > 0 || o.amountOff > 0)) return false;
    if (o.endsOn && day > o.endsOn) return false;
    if (Array.isArray(o.productIds) && o.productIds.length) return o.productIds.includes(product.id);
    return norm(o.brand) && norm(o.brand) === norm(product.brand);
  }) || null;
}

/** The Pro price for a catalog amount, rounded to cents; null when the price is unknown. */
export function proPriceFor(amount, offer) {
  if (!offer || !(Number(amount) > 0)) return null;
  const off = offer.percentOff > 0 ? amount * (offer.percentOff / 100) : Number(offer.amountOff);
  const out = Math.max(0, amount - off);
  return Math.round(out * 100) / 100;
}

export function offerLabel(offer) {
  if (!offer) return '';
  return offer.percentOff > 0 ? `${offer.percentOff}% off` : `$${Number(offer.amountOff).toFixed(Number(offer.amountOff) % 1 ? 2 : 0)} off`;
}
