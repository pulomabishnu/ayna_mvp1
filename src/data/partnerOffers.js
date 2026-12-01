// Discount codes and affiliate terms that brand partners gave ayna by email.
// Source: Ameera's brand-partner Gmail threads, checked 2026-11-16. Every value
// is quoted from the partner's own email (date in `source`). Nothing here is a
// health claim, and nothing here edits team-written product copy.
//
// `show: false` everywhere: ayna told partners (Alubri, gina) it is holding
// codes until in-app checkout ships. Flip `show` only when a founder decides
// to display codes. Later emails supersede earlier ones; keep only the latest.

export const PARTNER_OFFERS = [
  {
    brand: 'Alubri',
    code: 'AYNA20', discount: '20% off',
    productIds: ['p-alubri-vaginal-moisturizing-gel', 'p-alubri-intimate-serum', 'p-alubri-calming-cream', 'p-alubri-vulva-balm',
      'p-alubri-vaginal-wellness-kit', 'p-alubri-rejuvenate-restore-kit', 'p-alubri-moisture-renewal-kit'],
    source: 'Alubri email 2026-09-29 (code agreed); brand asked 2026-10-22 for the discount to show on the product page',
    show: false,
  },
  {
    brand: 'Momotaro Apotheca',
    code: 'AYNA20', discount: '20% off',
    productIds: ['p-momotaro-salve', 'p-momotaro-daily-probiotic', 'p-momotaro-urinary-tract-supplement', 'p-momotaro-vaginal-suppository',
      'p-momotaro-hydrosol-toner', 'p-momotaro-bath-body-tonic', 'p-momotaro-body-oil'],
    source: 'Momotaro Apotheca email 2026-10-06',
    show: false,
  },
  {
    brand: 'Cool Comforts (VPod)',
    code: 'VPODANYA', discount: '15% off entire order, no minimum, cannot be combined',
    expires: '2027-03-31',
    productIds: ['p-vpod-everyday-comfort-single', 'p-vpod-everyday-comfort-3-pack', 'p-vpod-elite-single', 'p-vpod-elite-3-pack'],
    source: 'Cool Comforts email 2026-09-28 (code spells ayna as "ANYA"; VPod listings are hidden)',
    show: false,
  },
  {
    brand: 'SootheHer',
    code: 'AYNA', discount: null, // auto-applied by the partner links; the email does not state the percentage
    productIds: ['p-sootheher-elaris-pod', 'p-sootheher-gel-pad-refills'],
    source: 'SootheHer email 2026-09-22 (sootheher.com/AYNA links apply the code)',
    show: false,
  },
  {
    brand: 'DailyBasis by GoodCycle',
    code: 'AYNAHEALTH', discount: '30% off',
    productIds: ['p-goodcycle-dailybasis'],
    source: 'GoodCycle email 2026-10-20 (brand will re-test codes after its rebrand; affiliate link still to come)',
    show: false,
  },
  {
    brand: 'Proov',
    code: 'AYNA15', discount: '15% off eligible products',
    productIds: ['p-proov-complete', 'p-proov-his-hers', 'p-proov-empower', 'p-proov-balance-bundle'],
    excludedProductIds: ['p-proov-path-to-pregnancy'], // brand: not valid on FAST / Path to Pregnancy
    source: 'Proov email 2026-08-31',
    show: false,
  },
  {
    brand: 'Tampon Tribe',
    code: 'AYNA10', discount: '10% off',
    productIds: ['p-tampontribe-organic-tampons', 'p-tampontribe-organic-pads', 'p-tampontribe-reusable-pads', 'p-tampontribe-teen-pads',
      'p-tampontribe-menstrual-cup', 'p-tampontribe-tampons-bulk-buy', 'p-tampontribe-pads-bulk-buy', 'p-tampontribe-pantyliners-bulk-buy'],
    source: 'Tampon Tribe / Awin email 2026-09-23 (Awin advertiser 91275)',
    show: false,
  },
  {
    brand: 'gina (Koko V)',
    code: 'ayna30', discount: '30% off the starter kit',
    productIds: ['p-gina-starter-kit'],
    source: 'gina email 2026-09-24; brand asked 2026-10-06 that the code appear with the starter kit',
    show: false,
  },
  {
    brand: 'The Fertility Class',
    code: 'AYNA20', discount: '$20 off the first month',
    productIds: ['d-the-fertility-class'],
    source: 'The Fertility Class email 2026-11-05',
    show: false,
  },
  {
    brand: 'AltroCare',
    code: 'AYNAHEALTH', discount: '20% off binders, underwear and the hip belt',
    productIds: ['p-altrocare-postpartum-and-post-surgical-abdominal-binder', 'p-altrocare-5-pack-disposable-postpartum-and-incontinence-underwear',
      'p-altrocare-3-in-1-hip-shrinker-postpartum-back-support-and-sacroiliac'],
    source: 'AltroCare email 2026-10-21 (about six months, to roughly April 2027); Amazon Creator Connection campaign "AltroCare Postpartum 2" from 2026-11-05',
    show: false,
  },
];

const byId = new Map();
for (const offer of PARTNER_OFFERS) for (const id of offer.productIds) byId.set(id, offer);

/** The partner offer for a product id, or null. Callers must still respect `show`. */
export function partnerOfferFor(id) {
  return byId.get(id) || null;
}
