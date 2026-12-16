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
// Dec 14 (Ameera's research, Partners Status sheet > Affiliate Links tab, brand emails and signed
// agreements). Dec 14: Ameera turned them all on ("do the partner codes to everything"). Still worth checking
//   1. the code works at the brand's checkout, 2. any creative approval is done, and
//   3. the brand allows it to be a Pro-only benefit (some agreements give it to the whole ayna community).
// Never show a public code as Pro-exclusive. A code with `link` is applied by the link, not typed.
export const PRO_PARTNER_OFFERS = [
  { brand: 'Proov', code: 'AYNA15', percentOff: 15, active: true, evidence: 'Signed agreement' },
  { brand: 'gina', productIds: ['p-gina-starter-kit'], code: 'ayna30', percentOff: 30, terms: 'Starter kit only', active: true, evidence: 'Brand email; creative approval required' },
  { brand: 'Tampon Tribe', code: 'AYNA10', percentOff: 10, active: true, evidence: 'Brand email; exclusions not stated' },
  { brand: 'Alubri', code: 'AYNA20', percentOff: 20, active: true, evidence: 'Signed agreement + tracker' },
  { brand: 'Momotaro Apotheca', code: 'AYNA20', percentOff: 20, active: true, evidence: 'Signed agreement + tracker' },
  { brand: 'SootheHer', code: 'AYNA', percentOff: 25, active: true, evidence: 'Signed agreement + tracker' },
  // Check: the catalog's Lava links use ref=AYNA10 (affiliate tracking, Eliz Nov 23), not this code.
  { brand: 'Lava', code: 'AYNA', percentOff: 10, active: true, evidence: 'Signed agreement + tracker; confirm code vs ref=AYNA10' },
  { brand: 'The Fertility Class', code: 'AYNA20', amountOff: 20, terms: 'First month', active: true, evidence: 'Brand email' },
  // Check: the catalog price line already tells everyone about "$20 off with ayna's code", so it is public today.
  { brand: 'Anteros Bio', code: 'AYNA20', amountOff: 20, terms: 'Confirm which tests qualify', active: true, evidence: 'Brand email; already public in catalog copy' },
  { brand: 'AltroCare', code: 'AYNAHEALTH', percentOff: 20, terms: 'Binders, underwear and hip belt', active: true, evidence: 'Tracker; brand confirmation needed (not in catalog yet)' },
  { brand: 'Coconu', link: 'https://coconu.com/ayna', percentOff: 15, active: true, evidence: 'Signed agreement; applied by link (not in catalog yet)' },
  // Dec 14, from Ameera's inbox: GoodCycle email 2026-10-20 ("The code will be AYNAHEALTH for 30% off"; agreement says first month).
  { brand: 'GoodCycle', productIds: ['p-goodcycle-dailybasis'], code: 'AYNAHEALTH', percentOff: 30, terms: 'First month', active: true, evidence: 'GoodCycle email 2026-10-20; brand said it would re-test codes after its rebrand' },
  // Cool Comforts Shopify screenshot 2026-09-28: VPODANYA, 15% off the whole order, no minimum, ends 2027-03-31.
  // VPod products are hidden right now, so this only shows once they go live.
  { brand: 'VPod', code: 'VPODANYA', percentOff: 15, endsOn: '2027-03-31', active: true, evidence: 'Cool Comforts email 2026-09-28 (Shopify discount screenshot)' },
  // Not in email (Dec 14 search): Neycher and LiM let Puloma make the code in their portals (UpPromote, GoAffPro);
  // Winx never sent a platform; Elitone sent only the ?af=aynahealth link; Pinkmatter asked again Dec 11.
];

const norm = (s) => String(s || '').trim().toLowerCase();

export function offerForProduct(product, { offers = PRO_PARTNER_OFFERS, today = new Date() } = {}) {
  if (!product) return null;
  const day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return offers.find((o) => {
    if (o?.active !== true) return false;
    if (!(o.code || o.link) || !(o.percentOff > 0 || o.amountOff > 0)) return false;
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

/**
 * Dec 15 (founder: "it should just say it on the original price, and if you're not Pro, next to the price"):
 * what the product page's price line shows. Pro (paid or trial) with a known price: the member price IS the
 * price, the regular price crossed out beside it. Everyone else: the regular price and a "Save X with ayna Pro"
 * chip next to it. Null when the product has no active offer.
 */
export function memberPriceFor(product, amount, isPro, opts) {
  const offer = offerForProduct(product, opts);
  if (!offer) return null;
  const proPrice = proPriceFor(amount, offer);
  return { offer, proPrice, showMemberPrice: Boolean(isPro && proPrice != null) };
}
