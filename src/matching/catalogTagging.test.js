// Catalog tagging guard (founder, Nov 4: "make sure the new products are tagged correctly
// and aren't messing up the algorithm"). Every live product must be tagged to at least one
// need the quiz can ask about, or be listed below with the reason it isn't. A new product
// that matches nothing fails this test, so it can't go live invisible to matching.
import { describe, expect, it } from 'vitest';
import { CATALOG_PRODUCTS } from '../data/products.js';
import { buildProductProfile, normalCategory } from './productProfile.js';
import { NEEDS } from './ontology.js';

// Reviewed Nov 4. Reason codes: everyday = ordinary skincare/body care, no health need ayna
// matches; claims = the brand's stated use isn't a need ayna matches or rests on claims ayna
// doesn't score (homeopathic, "detox"); device = a device whose stated use is too general.
// Nov 5 (founder: "all of them should have a match"): every live product is now mapped (NOV5_MAP in
// productProfile.js, modest fit-by-use levels), so nothing is untagged on purpose.
// Nov 16 (founder: tag everything it can manage, "but ofc staying honest"): the catalog research
// pass found no symptom these credibly manage, so their old links were removed (needMap.nov16.js).
const NOT_TAGGED_ON_PURPOSE = {
  'p-sweetspot-buff-brighten': 'everyday: cosmetic brightening for the bikini area; no symptom claim with support',
  'p-kiero-airy-sun-stick-spf50': 'everyday: sunscreen',
  'p-kiero-prime-sun-gel-spf40': 'everyday: sunscreen',
  'p-kiero-comfort-cleansing-balm': 'everyday: face cleanser',
  'p-kiero-essential-boost-serum': 'everyday: face serum, no hormonal-skin claim',
  'p-kiero-pure-radiant-eye-cream': 'everyday: eye cream',
  'p-kiero-moisturizing-barrier-cream': 'everyday: moisturizer',
  'p-momotaro-vaginal-suppository': 'claims: homeopathic; no evidence it treats yeast or BV',
  'p-cbb-perfect-ph-probiotic-gummies': 'claims: gut strain (B. coagulans) with no vaginal-health evidence',
  'p-estherformula-ceramide-strips': 'claims: oral ceramide strips; skin-hydration evidence too thin to match a need',
  'p-queen-of-the-thrones-ritual-starter-liver-castor': 'claims: castor oil packs; no evidence for the marketed uses',
  'p-joylux-photonic-wipes': 'accessory: cleaning wipes for Joylux devices, not for the body',
  'p-joylux-ilyeo-recovery': 'accessory: skin-care patch for the ILYEO body device; wellness claims only, no study',
  // Coconu's toy cleaner and Refresh wash are hidden (Dec 18). When they go live, add back:
  // 'p-coconu-pure-toy-cleaner': 'everyday: cleaner for sex toys, not a health product',
  // 'p-coconu-refresh-intimate-wash': 'everyday: external intimate wash; warm water is enough for the vulva (womenshealth.gov), no symptom claim',
  // Founder decision (Ameera, Nov 15): 5,000 IU is above the NIH adult upper limit; never matched automatically.
  'p-natures-bounty-d3-125mcg': 'high_dose',
};
const NEED_IDS = new Set(NEEDS.map((n) => n.id));
const live = CATALOG_PRODUCTS.filter((p) => !p.hidden);

describe('catalog tagging', () => {
  it('every live product is tagged to a quiz need, or listed with its reason', () => {
    const untagged = live.filter((p) => {
      const rel = Object.entries(buildProductProfile(p).health_need_relevance || {}).filter(([, e]) => e.score > 0 || e.contextual.length);
      return !rel.length && !NOT_TAGGED_ON_PURPOSE[p.id];
    }).map((p) => `${p.id} (${p.category})`);
    expect(untagged, 'Tag these in src/matching/productProfile.js RELEVANCE_RULES, or list them above with a reason').toEqual([]);
  });
  it('tags only use needs the quiz knows', () => {
    const bad = [];
    for (const p of live) for (const id of Object.keys(buildProductProfile(p).health_need_relevance || {})) if (!NEED_IDS.has(id)) bad.push(`${p.id}: ${id}`);
    expect(bad).toEqual([]);
  });
  it('the list above has no stale entries (removed or now tagged)', () => {
    const stale = Object.keys(NOT_TAGGED_ON_PURPOSE).filter((id) => {
      const p = live.find((x) => x.id === id);
      if (!p) return true;
      return Object.values(buildProductProfile(p).health_need_relevance || {}).some((e) => e.score > 0 || e.contextual.length);
    });
    expect(stale).toEqual([]);
  });
  it('category spellings map to one name', () => {
    expect(normalCategory('Pelvic-Floor-Trainer')).toBe('pelvic-floor');
  });
});
