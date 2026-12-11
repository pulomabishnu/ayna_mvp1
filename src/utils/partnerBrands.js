/**
 * Partnership history. Brand partners are recognized here for partner/favorite labels and product-page disclosures.
 * Partnership status must not be used as a personalized recommendation signal.
 * Matched against brand+name, case-insensitively, with word boundaries so e.g. "oboo"
 * doesn't accidentally match inside an unrelated word.
 *
 * Emptied 2026-08-24, refilled 2026-08-25: Neycher signed a real, official partnership
 * confirmed by Aditi. The other 3 brands that were here before the empty (winx, oboo, lola)
 * are still just in discussion, not re-added. Add a brand here only once its partnership is
 * actually contracted, not before.
 *
 * Added 2026-08-27: Connect Pelvic Floor Fitness, confirmed affiliate partnership.
 *
 * Added 2026-09-07: VIO2, confirmed affiliate partnership.
 *
 * Added 2026-09-07: Proov, confirmed affiliate partnership.
 *
 * Added 2026-09-07: Elitone, confirmed affiliate partnership.
 *
 * Added 2026-09-07: My Pelvic Bra, confirmed affiliate partnership.
 *
 * Added 2026-09-11: BUNI, confirmed brand partnership. Direct brand
 * affiliate link pending; current product purchase links use Amazon Associates.
 *
 * Added 2026-09-11: LiM Method, confirmed affiliate partnership. Ayna affiliate
 * links use the ref=Ayna_Health parameter supplied by the partnership team.
 *
 * Added 2026-09-23: Winx Health, SootheHer, gina, confirmed brand partnerships.
 *
 * Added 2026-09-23: LOLA, confirmed affiliate partnership (was still "in
 * discussion" per the note above as of 2026-08-25; contracted since).
 *
 * Liv Labs (Pippa Resistance Spring), NOT a confirmed partner. Its two
 * products stay in the catalog (src/data/brands.js) so they still surface
 * in Discovery/search, but deliberately left out of this allowlist (no
 * "ayna Partner" badge) until a partnership is actually contracted. Distinct
 * from LiM Method above despite the similar name, different company
 * (livlabsfitness.com vs. limmethod.com).
 *
 * Added 2026-10-05: Rèsa, confirmed pre-launch partnership.
 *
 * Added 2026-11-04: The Fertility Class, affiliate partnership (Eliz).
 * Added 2026-11-04: Livi (LiviWell), affiliate partnership (Eliz). Eliz: the three
 * brands added Nov 4 (Naya, The Fertility Class, Livi) rank last.
 *
 * Confirmed brand partners. Partner status is used only for browse-facing
 * partner labels/disclosures and general Browse promotion; it must never be
 * used as a personalized recommendation signal.
 *
 * Ordered by explicit display priority (set by the team 2026-10-17; the
 * Brand Partnerships page in src/components/BrandPartners.jsx uses the same
 * order). Index position = priority (0 = shown first among partners). This
 * list is the single source of truth for BOTH "is this a partner" and what
 * order partners sort in, so the two can't drift out of sync.
 *
 * The team's order also has Cool Comforts (VPod, 17th, hidden). It isn't on
 * the site yet, so it's left out until its products are live; slot it back in
 * at that position then.
 *
 * Dec 11 (Eliz): Soonr off the name strip and Partners page until Soonr approves the new cards.
 *
 * Added 2026-12-11: Joylux (Eliz), affiliate partner through Impact; last, after the Dec 4 list.
 *
 * Removed 2026-12-09: Winx Health, no longer a partner (Eliz); its products stay in the catalog.
 * Added 2026-12-09: Anteros Bio (partner, products live).
 *
 * Added 2026-11-23: Lava (mylavalube.com), affiliate partner (Eliz). Eliz: rank it
 * toward the end, so it sits after VIO2 and before the Nov 4 brands she put last.
 *
 * Added 2026-11-09: GoodCycle (DailyBasis), confirmed brand partner since
 * 2026-10-27, at its 10th place in the team's order (after Elitone).
 */
export const PARTNER_BRAND_ORDER = [
  // Team order from Eliz (2026-12-04), Rèsa first "for now" to promote it.
  // Featured Shop leads with one product per brand in this order (Discovery.jsx).
  // Brands with no live products yet keep their slot and appear once they're live.
  /\br[eè]sa\b/, // Rèsa, pre-launch; see PRELAUNCH_PARTNER_PATTERNS below
  /\bbuni\b/, // BUNI Body
  /\blim method\b/, // LiM Method
  /\blava\b/, // Lava
  /\bmomotaro\b/, // Momotaro Apotheca
  /\bpink ?matter\b/, // Pinkmatter (no products on ayna yet)
  /\bneycher\b/, // Neycher
  /\bsoothe ?her\b/, // SootheHer
  /\balubri\b/, // Alubri
  /\bconnect pelvic floor fitness\b/, // Connect Pelvic Floor Fitness
  /\belitone\b/, // Elitone (includes Elitone URGE)
  /\bgoodcycle\b/, // GoodCycle (DailyBasis)
  /^soonr\b/, // Soonr: brand only, so "Surearly ... (works with Soonr)" isn't matched
  /\blola\b/, // LOLA
  /\bliv labs\b/, // Liv Labs (Pippa; hidden until Liv Labs approves the cards)
  /\bproov\b/, // Proov
  /\bgina\b/, // gina
  /\baltro ?care\b/, // AltroCare (no products on ayna yet)
  /\blivi(well)?\b/, // LiviWell (Livi)
  /\banteros\b/, // Anteros Bio (partner from 2026-12-09)
  /\btampon tribe\b/, // Tampon Tribe
  /\bthe fertility class\b/, // The Fertility Class
  /\bmy pelvic bra\b/, // My Pelvic Bra
  /\bvio2\b/, // ViO2
  /\bcool comforts\b|\bvpod\b/, // Cool Comforts (VPod; hidden)
  /\bcoconu\b/, // Coconu (no products on ayna yet)
  /\bnaya\b/, // Naya Applicator, pre-launch
  /\bclair health\b/, // Clair Health (no products on ayna yet)
  /\bjoylux\b/, // Joylux (partner from 2026-12-11, Impact affiliate link; after the Dec 4 list)
];

/** Back-compat alias: the redesign's components/tests import this name. */
export const PARTNER_BRAND_PATTERNS = PARTNER_BRAND_ORDER;

/**
 * Display names for the contracted partners above, in the same order, each
 * paired with its matching pattern. Used by the "Our brand partners" strip
 * (src/components/PartnerStrip.jsx). Keep in sync with PARTNER_BRAND_ORDER.
 * Add a brand only once its partnership is actually contracted.
 */
export const PARTNER_BRANDS_ALL = [
  ['Rèsa', true], ['BUNI', true], ['LiM Method', true], ['Lava', true], ['Momotaro Apotheca', true],
  ['Pinkmatter', false], ['Neycher', true], ['SootheHer', true], ['Alubri', true],
  ['Connect Pelvic Floor Fitness', true], ['Elitone', true], ['GoodCycle', true], ['Soonr', false],
  ['LOLA', true], ['Liv Labs', false], ['Proov', true], ['gina', true], ['AltroCare', false],
  ['LiviWell', true], ['Anteros Bio', true], ['Tampon Tribe', true], ['The Fertility Class', true],
  ['My Pelvic Bra', true], ['ViO2', true], ['Cool Comforts', false], ['Coconu', false], ['Naya', true],
  ['Clair Health', false], ['Joylux', true],
]
  // false = no live products on ayna yet (or hidden): left off the name strip until they are.
  .map(([name, listed], i) => ({ name, listed, pattern: PARTNER_BRAND_ORDER[i] }));

/** The partners shown in name strips and marquees: only those with products live on ayna. */
export const PARTNER_BRANDS = PARTNER_BRANDS_ALL.filter((b) => b.listed);

/**
 * Partners whose product hasn't launched yet. Users can only join a waitlist
 * (Rèsa: a $9.90 early deposit), so these get a visually distinct
 * "ayna Favorite · Waitlist" badge and a no-commission disclosure. A catalog
 * entry can also opt in with `prelaunch: true`.
 */
export const PRELAUNCH_PARTNER_PATTERNS = [
  /\br[eè]sa\b/,
  /\bnaya\b/, // Naya (2026-11-04): waitlist only, not yet released
];

export function isPrelaunchPartnerItem(item) {
  if (!isPartnerBrandItem(item)) return false;
  if (item?.prelaunch) return true;
  const text = `${item?.brand || ''} ${item?.name || ''}`.toLowerCase();
  return PRELAUNCH_PARTNER_PATTERNS.some((pattern) => pattern.test(text));
}

/** Browse badge text for a partner item. */
export function getPartnerBadgeLabel(item) {
  return isPrelaunchPartnerItem(item) ? 'ayna partner · Waitlist' : 'ayna partner';
}

export function isPartnerBrandItem(item) {
  const text = `${item?.brand || ''} ${item?.name || ''}`.toLowerCase();
  return PARTNER_BRAND_ORDER.some((pattern) => pattern.test(text));
}

/**
 * @returns {number | null} the display-priority index for a partner item
 *   (0 = highest priority), or null if the item isn't a partner at all.
 */
export function getPartnerBrandRank(item) {
  const text = `${item?.brand || ''} ${item?.name || ''}`.toLowerCase();
  const idx = PARTNER_BRAND_ORDER.findIndex((pattern) => pattern.test(text));
  return idx === -1 ? null : idx;
}

const PARTNER_DISCLOSURE =
  'ayna has chosen to commercially partner with this brand after personally reviewing them, and ayna may earn a commission if you buy through their link. ayna Partners appear at the top of the Browse page only if you have personalization turned off. Partners do not and cannot influence which products ayna honestly curates for you.';

const PRELAUNCH_PARTNER_DISCLOSURE =
  'This brand is pre-launch, so this is a waitlist, not a purchase: the link takes you to reserve a spot with an early deposit. ayna has partnered with this brand after personally reviewing them, and ayna does not earn a commission on the deposit. Partners do not and cannot influence which products ayna honestly curates for you.';

// Waitlist with no deposit (Naya, Nov 4): joining is free, and the partner link
// can still earn ayna a commission later.
const PRELAUNCH_FREE_WAITLIST_DISCLOSURE =
  'This brand is pre-launch, so this is a waitlist, not a purchase: the link takes you to join the brand\'s waitlist, free. ayna has partnered with this brand after personally reviewing them, and may earn a commission through this partner link once the product launches. Partners do not and cannot influence which products ayna honestly curates for you.';

export function getPartnerDisclosureText(item) {
  if (!isPrelaunchPartnerItem(item)) return PARTNER_DISCLOSURE;
  return /deposit/i.test(String(item?.price || '')) || !item?.price ? PRELAUNCH_PARTNER_DISCLOSURE : PRELAUNCH_FREE_WAITLIST_DISCLOSURE;
}
