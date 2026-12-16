// Eligibility, the step between catalog ingestion and matching (team
// direction sections 14 and 60, Oct 24):
//
//   catalog ingestion -> validation -> eligibility -> matching
//
// Two separate gates, each with a reason a person can read:
//
// 1. recommendationEligibility(product): catalog side, the same for everyone.
//    A product can be in the catalog (Shop, search, its own page) and still
//    not be something ayna recommends on its own: accessories and refills for
//    another product, and listings that failed validation. These never enter
//    personalized recommendations (For you, My Ecosystem, the Rundown match
//    card, Ask's top match, alternatives). Their page still shows her match.
//
// 2. lifeStageBlock(pp, up) / lifeStageNeedBlock(rel, up, needId): her side,
//    run before any preference is looked at. Someone who has no menstrual
//    cycle now (menopause, post-menopause, pregnancy) never gets a product
//    that only works for someone who has one, as if she did (Oct 19 focus
//    group: a menopausal user was shown a period tracker).
//
// Nothing here reads partner, price or commission fields.
import { CYCLE_TRACKING_RULES, buildProductProfile } from './productProfile.js';
import { isCyclePremisedNeed, MENSTRUAL_PRODUCT_NEEDS, isAfterMenopauseStage } from './ontology.js';
import { stageScopeFor } from '../data/matching/stageScope.js';

// ─── 1. Catalog recommendation eligibility ──────────────────────────────────
// Accessories, refills and add-ons: useful next to the product they belong
// to, never a recommendation on their own.
const ACCESSORY_NAME = /\b(refills?|extenders?|shoe covers?|kneeling pad|replacement (?:heads?|parts?|pads?)|applicator refills?)\b/i;
const ACCESSORY_CATEGORIES = new Set(['cup-steamer']);
// Minimum facts a listing needs before ayna can recommend it.
const hasText = (v) => typeof v === 'string' ? v.trim().length > 0 : v != null;

/**
 * @param {object} product raw catalog product
 * @param {object} [pp] its buildProductProfile() result, when at hand (passport QA)
 * @returns {{ eligible: boolean, code: string|null, reason: string|null }}
 */
const PAINKILLER_RE = /\b(ibuprofen|naproxen|acetaminophen|paracetamol|aspirin|phenazopyridine|sodium salicylate|ketoprofen|diclofenac)\b/i;
// Topical pain relievers Puloma approved on Nov 12-13 2026 (team sheet: "Topical pain relief, approved by
// Puloma Nov 12 (not an NSAID pill)"; Voltaren "Added Nov 13 at Puloma's request (joint aches)"). Ameera,
// Dec 1: "if puloma said to keep it keep it". These rub-on products are recommendable; pills stay out.
export const APPROVED_TOPICAL_PAIN_IDS = new Set([
  'p-voltaren-arthritis-pain-gel',
  'p-tiger-balm-red-extra-strength-ointment',
  'p-biofreeze-pain-relief-roll-on',
  'p-biofreeze-pain-relief-cream',
  'p-aspercreme-lidocaine-odor-free-roll-on',
  'p-salonpas-lidocaine-4-pain-relieving-gel-patch',
  'p-absorbine-jr-pro-lidocaine-phenol-roll-on',
]);
export function isPainkiller(product) {
  if (APPROVED_TOPICAL_PAIN_IDS.has(product?.id)) return false;
  return PAINKILLER_RE.test(`${product?.name || ''} ${product?.ingredients || ''}`);
}
export function recommendationEligibility(product, pp = null) {
  if (!product || typeof product !== 'object') return { eligible: false, code: 'not_a_product', reason: 'Not a catalog product' };
  // The original Bloom CBT app says it discontinued in February 2025.
  if (product.id === 'd-bloom') return { eligible: false, code: 'discontinued', reason: 'This app has been discontinued by its publisher' };
  // Validation recorded at ingestion (scripts set validation.status or qaStatus).
  const v = product.validation?.status || product.qaStatus || null;
  if (v === 'failed' || v === 'rejected') return { eligible: false, code: 'failed_validation', reason: 'This listing did not pass our catalog checks yet' };
  // Passport review status (src/data/passport/schema.js QA_STATUS) is NOT a
  // gate: 'needs_correction' marks wording fixes in progress on 88 of 281
  // listings (Oct 24), not a failed listing. Only an explicit rejection is.
  if (pp?.passport?.qa === 'rejected') return { eligible: false, code: 'failed_validation', reason: 'This listing did not pass our catalog checks yet' };
  // Nov 5 all-hands (Puloma, Eliz, Ameera): no painkillers are recommended (NSAIDs, acetaminophen,
  // aspirin, urinary analgesics), to avoid medicine contraindications and liability. They stay in the
  // catalog with their percent; they never go on her list on their own.
  if (isPainkiller(product)) return { eligible: false, code: 'painkiller', reason: 'ayna does not recommend pain medicines. Ask your clinician or pharmacist.' };
  if (product.recommendable === false) return { eligible: false, code: 'not_recommended', reason: product.notRecommendedReason || 'Listed in the catalog, not recommended on its own' };
  const missing = [];
  if (!hasText(product.name)) missing.push('name');
  if (!hasText(product.category)) missing.push('category');
  if (!hasText(product.whereToBuy) && !hasText(product.url) && !hasText(product.productUrl) && !hasText(product.website) && !(Array.isArray(product.whereToBuyLinks) && product.whereToBuyLinks.length)) missing.push('where to get it');
  if (!(Array.isArray(product.healthFunctions) && product.healthFunctions.length) && !(Array.isArray(product.tags) && product.tags.length)) missing.push('what it is for');
  if (missing.length) return { eligible: false, code: 'failed_validation', reason: `Missing ${missing.join(', ')}`, missing };
  const tags = Array.isArray(product.tags) ? product.tags.map((t) => String(t).toLowerCase()) : [];
  if (ACCESSORY_CATEGORIES.has(String(product.category || '').toLowerCase()) || tags.includes('accessory') || ACCESSORY_NAME.test(String(product.name || ''))) {
    return { eligible: false, code: 'accessory', reason: 'An accessory or refill for another product, so not a recommendation on its own' };
  }
  return { eligible: true, code: null, reason: null };
}

const ELIGIBILITY_CACHE = new WeakMap();
/** Cached recommendationEligibility(product).eligible. */
export function isRecommendable(product, pp = null) {
  if (!product || typeof product !== 'object') return false;
  let hit = ELIGIBILITY_CACHE.get(product);
  if (!hit) { hit = recommendationEligibility(product, pp || buildProductProfile(product)); ELIGIBILITY_CACHE.set(product, hit); }
  return hit.eligible;
}

/** Every catalog product the gate keeps out of personalized recommendations, with why. */
export function recommendationGateReport(products = []) {
  return (products || []).map((p) => ({ id: p?.id, name: p?.name, ...recommendationEligibility(p, p ? buildProductProfile(p) : null) })).filter((r) => !r.eligible);
}

// ─── 2. Life-stage eligibility ──────────────────────────────────────────────
// Categories whose whole job is tracking or testing a menstrual cycle when
// their relevance comes from a cycle-tracking or ovulation-testing rule.
const CYCLE_TOOL_CATEGORIES = new Set(['tracker', 'app', 'diagnostics', 'contraception']);

/** True when the product is a cycle tracker or an ovulation / fertility test. */
export function isCycleTrackingProduct(pp) {
  if (!pp || !CYCLE_TOOL_CATEGORIES.has(String(pp.category || '').toLowerCase())) return false;
  return Object.values(pp.health_need_relevance || {}).some((e) => CYCLE_TRACKING_RULES.has(e?.rule) && (e.score > 0 || (e.contextual || []).length));
}

// 'paused' (no periods right now, cause not said) counts too: a cycle
// tracker or ovulation test has nothing to track (audit finding B).
const noCycle = (up) => ['none', 'paused'].includes(up?.physiology?.menstruation);

export const LIFE_STAGE_TEXT = {
  no_cycle_tracking: 'Built around tracking a menstrual cycle, and you told us you do not get periods now',
  conception: 'Made to help you get pregnant, which doesn’t fit the life stage you shared',
  pregnancy_internal: 'Pads are the usual choice in pregnancy; if you notice any bleeding, call your maternity care team',
  tens: 'The NHS says not to use TENS in pregnancy unless your doctor or midwife says to',
  teratogen: 'Held back until your prescriber has talked with you about isotretinoin and pregnancy',
};

/**
 * Stage-scoped products (src/data/matching/stageScope.js). From her answers
 * only, never her age (audit finding A).
 * @returns {null | { block: {code,text} } | { hold: 'life_stage' | 'confirm_life_stage' }}
 */
export function stageScopeCheck(pp, up) {
  const scope = stageScopeFor(pp?.product_id, pp?.name);
  if (!scope) return null;
  const stages = up?.physiology?.lifeStages || [];
  const breastfeeding = up?.safety?.breastfeeding === 'yes';
  const mine = new Set([...stages, ...(breastfeeding ? ['breastfeeding'] : [])]);
  if (scope.stages.some((st) => mine.has(st))) return null;
  // A scope may also accept her own explicit ask for what the product serves (e.g. Pomelo: fertility support).
  if (scope.needs && (up?.healthIntent?.needs || []).some((n) => scope.needs.some((pre) => String(n.id || '').startsWith(pre)))) return null;
  if (!mine.size) return { hold: 'life_stage' };
  if (scope.ask.some((st) => mine.has(st))) return { hold: 'confirm_life_stage' };
  return { block: { code: 'life_stage_out_of_scope', text: `Made for ${scope.phrase}, which is not the life stage you shared` } };
}

/**
 * Product-level life-stage gate, read by evaluateSafety (so it runs before
 * any scoring, on every surface). null when the product is fine for her.
 */
export function lifeStageBlock(pp, up) {
  if (noCycle(up) && isCycleTrackingProduct(pp)) return { code: 'life_stage_no_cycle', text: LIFE_STAGE_TEXT.no_cycle_tracking };
  // Dec 16 audit (#060, #090): ovulation kits (including ovulation + pregnancy combo kits) and conception programs
  // filed under telehealth or other categories slipped past the category check above. Read the product's purpose
  // from its name. Pregnant, menopausal or no periods now: not shown, even when the quiz picks conflict.
  if (noCycle(up) && isConceptionProduct(pp)) return { code: 'life_stage_no_cycle', text: LIFE_STAGE_TEXT.conception };
  // Dec 16 audit (#054): a TENS unit led a third-trimester back-pain shelf. NHS (TENS, reviewed Feb 2025): "Do not
  // use TENS if: you're pregnant, unless your doctor or midwife tells you to." Held back in pregnancy.
  if (up?.safety?.pregnant && (pp?.mechanism?.modality === 'tens' || /\btens\b|electrical (nerve |muscle )?stimulat/i.test(String(pp?.name || '')))) return { code: 'pregnancy_tens', text: LIFE_STAGE_TEXT.tens };
  // Dec 16 (founder decision): pregnant profiles don't get tampons, cups or discs in their matches. Choosing period
  // products is not read as bleeding; pads stay. March of Dimes on bleeding in pregnancy: "Don't use a tampon,
  // douche or have sex when you're bleeding" (and track it by counting pads). A conservative product policy.
  if (up?.safety?.pregnant && ['tampon', 'cup', 'disc'].includes(String(pp?.category || '').toLowerCase())) return { code: 'pregnancy_internal_period', text: LIFE_STAGE_TEXT.pregnancy_internal };
  // Dec 16 audit (#046): isotretinoin with trying to conceive: hold conception products until her prescriber weighs in.
  if (isConceptionProduct(pp) && (up?.safety?.medications || []).some((m) => (m.all_classes || m.classes || []).includes('oral_retinoid'))) return { code: 'teratogen_ttc', text: LIFE_STAGE_TEXT.teratogen };
  return null;
}

/**
 * Made to help someone get pregnant: ovulation / LH tests (combo kits too), fertility monitors and conception
 * programs or supplements. From the name, so a miscategorized listing still counts. A plain pregnancy test or a
 * prenatal vitamin is not one.
 */
export function isConceptionProduct(pp) {
  const n = String(pp?.name || '').toLowerCase();
  if (!n) return false;
  if (/prenatal/.test(n)) return false;
  return /ovulation|\blh\b|basal (body )?thermometer|\bbbt\b|path to pregnancy|\bconcei|conception|fertility (monitor|test|testing|tracker|kit|app|support|program|system)/.test(n);
}

// Relevance rules whose claim is about a current cycle (PMS, cyclical breast
// tenderness, period cramps from a supplement, conception). After menopause
// they do not apply, even when she picked the need.
export const CYCLE_CLAIM_RULES = new Set([
  'pms_named', 'pms_tagged', 'calcium_pms', 'breast_tenderness', 'cramp_supplement',
  'fertility_supplement', 'fertility_program', 'prenatal', 'pregnancy_test', 'perimenopause_hormone_test',
]);

/**
 * Per-need life-stage gate for menopause and post-menopause: relevance that
 * rests on a claim about a current cycle does not count. Bleeding products
 * for a bleeding need she picked stay (handled in notMenstruatingBlock, with
 * a "worth raising with a clinician" note), as do care services and heat.
 */
export function postmenopausalBleedingBlock(pp, up, needId) {
  // Founder, Oct 24: bleeding or spotting 12+ months after the last period
  // gets a prompt-evaluation message and NO products for that bleeding. Care
  // services stay (they are the evaluation path); other needs are untouched.
  // Same stage predicate as the profile warning (ontology.js bleedingAfterMenopause):
  // a flow answer like "Heavy" no longer hides it.
  return isAfterMenopauseStage(up?.physiology?.lifeStages) && MENSTRUAL_PRODUCT_NEEDS.has(needId) && !(pp?.is_digital || pp?.access?.is_care_service);
}

export function lifeStageNeedBlock(rel, up, needId) {
  if (!isAfterMenopauseStage(up?.physiology?.lifeStages) || !(rel?.base > 0)) return false;
  const rule = rel.contextUsed?.rule || rel.entry?.rule;
  return CYCLE_CLAIM_RULES.has(rule) && isCyclePremisedNeed(needId);
}
