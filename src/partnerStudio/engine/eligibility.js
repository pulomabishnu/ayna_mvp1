/**
 * Matching intelligence from ayna's real matching rules applied to a real
 * listing. No fictional shoppers and no simulated outcomes: every line here is
 * a rule in src/matching (score.js evaluateSafety, requiredFieldsFor) read
 * against the facts ayna holds for one product.
 *
 * For each product it answers four questions a brand can act on:
 *   1. Can ayna recommend it at all right now? (listing status)
 *   2. Which needs is it matched to, and how strongly? (relevance rules)
 *   3. For shoppers with a sensitivity or a leave-out preference, is it shown,
 *      excluded, held back until a fact is confirmed, or shown with a caution?
 *   4. Which shopper questions must be answered before ayna shows it?
 *
 * This describes eligibility only. It says nothing about ranking against other
 * products, how often it was recommended, or demand. Those come from real
 * recommendation events and are shown separately, only when there is enough data.
 *
 * Runs at build time (scripts/partner-studio-benchmark.mjs). Pure given a profile.
 */
import { buildProductProfile } from '../../matching/productProfile.js';
import { requiredFieldsFor, carriesIngredients, allergenApplies } from '../../matching/score.js';
import { NEED_BY_ID, ATTRIBUTE_PHRASE } from '../../matching/ontology.js';

export const ELIGIBILITY_VERSION = 'eligibility-2026-12-03.1';

/**
 * What shoppers can set in the ayna quiz (src/matching/ontology.js):
 * allergies (ALLERGENS with a product attribute) are hard rules, so an unknown
 * fact holds the product back; leave-out preferences (LEAVE_OUT) only exclude a
 * confirmed "contains" and rank an unknown one lower.
 */
export const ALLERGY_ATTRS = ['fragrance', 'essential_oils', 'latex', 'dyes', 'preservatives', 'adhesives', 'nickel', 'gluten', 'soy', 'dairy', 'hormones'];
export const PREFERENCE_ATTRS = ['parabens', 'sulfates', 'phthalates', 'synthetic_materials', 'animal_derived', 'added_sugar', 'artificial_sweeteners'];
export const SENSITIVITIES = [...ALLERGY_ATTRS, ...PREFERENCE_ATTRS];

const NICE = { fragrance: 'Fragrance', essential_oils: 'Essential oils', latex: 'Latex', dyes: 'Dyes', parabens: 'Parabens', sulfates: 'Sulfates', phthalates: 'Phthalates', synthetic_materials: 'Synthetic materials', animal_derived: 'Animal-derived ingredients', preservatives: 'Preservatives', adhesives: 'Adhesives', nickel: 'Nickel', added_sugar: 'Added sugar', artificial_sweeteners: 'Artificial sweeteners', gluten: 'Gluten', soy: 'Soy', dairy: 'Dairy', hormones: 'Hormone-active ingredients' };

const STRENGTH = { direct: 'Made for this', strong: 'Strong match', secondary: 'Related', adjacent: 'Loosely related', weak: 'Weak' };
const STRENGTH_RANK = { direct: 4, strong: 3, secondary: 2, adjacent: 1, weak: 0 };

/** Categories that touch the vulva (score.js 5a-2). Kept identical to the engine's list. */
const VULVAR_CATEGORIES = new Set(['intimate-care', 'lubricant', 'pad', 'liner', 'panty-liner', 'period-underwear', 'tampon', 'sex-tech', 'incontinence']);
const VULVAR_NEEDS = ['vaginal.irritation', 'vaginal.odor', 'vaginal.discharge', 'vaginal.dryness', 'pain.sexual', 'vaginal.yeast', 'vaginal.bv'];

const needLabel = (id) => NEED_BY_ID[id]?.option || String(id).split('.').pop().replace(/_/g, ' ');

/**
 * What happens for a shopper who sets this sensitivity (allergy) in the quiz.
 * Mirrors score.js step 3 without inventing a shopper: the rule depends only on
 * the product's facts.
 */
function allergyEffect(attr, pp) {
  const d = pp.safety?.details?.[attr] || { status: pp.safety?.[attr] || 'unknown' };
  if (d.status === 'not_applicable') return { value: 'na', effect: 'na' };
  if (PREFERENCE_ATTRS.includes(attr)) {
    if (d.status === 'yes') return { value: 'contains', effect: 'excluded', kind: 'preference' };
    if (d.status === 'no') return { value: 'free', effect: 'shown', kind: 'preference' };
    return pp.is_digital ? { value: 'na', effect: 'na' } : { value: 'unknown', effect: 'lower', kind: 'preference' };
  }
  if (d.status === 'yes') return { value: 'contains', effect: 'excluded', source: d.source || null };
  if (d.status === 'no') return { value: 'free', effect: 'shown', source: d.source || null };
  if (d.variant) return { value: 'varies', effect: 'caution' };
  if (['gluten', 'soy', 'dairy', 'hormones'].includes(attr) && !pp.ingested && !(pp.formats || []).includes('topical') && !(pp.formats || []).includes('suppository')) return { value: 'na', effect: 'na' };
  if (carriesIngredients(pp) && allergenApplies(attr, pp)) return { value: 'unknown', effect: 'held', kind: 'allergy' };
  return { value: 'unknown', effect: 'caution', kind: 'allergy' };
}

/**
 * Audit one product. `productOrProfile` is a catalog product (or a built profile).
 * Returns a compact, serializable record (no shopper data of any kind).
 */
export function eligibilityAudit(productOrProfile) {
  const pp = productOrProfile?.health_need_relevance ? productOrProfile : buildProductProfile(productOrProfile);
  if (!pp) return null;
  const category = String(pp.category || '').toLowerCase();
  const issues = [];

  // 1. Listing status: recalled, discontinued or unavailable listings are never recommended.
  const state = pp.status?.state || 'active';
  if (state !== 'active') issues.push({ code: `status_${state}`, severity: 'blocker', field: 'status', title: state === 'recalled' ? 'Active recall on file' : state === 'discontinued' ? 'Marked discontinued' : 'Not found for sale', effect: 'ayna does not recommend this product to anyone until this changes.', fix: state === 'recalled' ? 'If the recall is resolved, send the FDA closure notice.' : 'If it is on sale, send a working product link.' });

  // 2. Needs it is matched to (relevance rules), strongest first.
  const needs = Object.entries(pp.health_need_relevance || {})
    .filter(([, r]) => r && r.relationship && STRENGTH_RANK[r.relationship] != null && r.relationship !== 'weak')
    .map(([id, r]) => ({ id, label: needLabel(id), strength: r.relationship, strengthLabel: STRENGTH[r.relationship], basis: r.rule === 'marketed_for' ? 'Your listing markets it for this' : r.why || null }))
    .sort((a, b) => STRENGTH_RANK[b.strength] - STRENGTH_RANK[a.strength]);

  // 3. Sensitivities.
  const sensitivities = SENSITIVITIES.map((attr) => ({ attr, label: NICE[attr] || ATTRIBUTE_PHRASE[attr] || attr, ...allergyEffect(attr, pp) })).filter((s) => s.effect !== 'na');
  const held = sensitivities.filter((s) => s.effect === 'held');
  if (held.length) issues.push({ code: 'allergen_unknown', severity: 'high', field: 'allergens', attrs: held.map((s) => s.attr), title: `${held.length === 1 ? held[0].label : `${held.length} allergens`} not confirmed`, effect: `Held back for shoppers with a ${held.map((s) => s.label.toLowerCase()).join(', ')} sensitivity. ayna treats unknown as unsafe.`, fix: `Confirm on the listing whether it contains ${held.map((s) => s.label.toLowerCase()).join(', ')}.` });

  const lower = sensitivities.filter((s) => s.effect === 'lower');
  if (lower.length) issues.push({ code: 'preference_unknown', severity: 'medium', field: 'ingredients', attrs: lower.map((s) => s.attr), title: `Not confirmed free of ${lower.map((s) => s.label.toLowerCase()).join(', ')}`, effect: `Ranked lower for shoppers who ask to leave these out, and never labeled ${lower.length === 1 ? `${lower[0].label.toLowerCase()}-free` : 'free of them'}.`, fix: 'If the product is free of any of these, say so on the listing.' });

  // 4. Fragrance and vulvar symptoms (score.js 5a-2): fragranced products that
  //    touch the vulva are held back for shoppers reporting these symptoms.
  const touchesVulva = VULVAR_CATEGORIES.has(category) || (pp.formats || []).includes('period_care') || (pp.formats || []).includes('suppository');
  if (touchesVulva && pp.safety?.details?.fragrance?.status === 'yes') {
    const own = needs.filter((n) => VULVAR_NEEDS.includes(n.id));
    issues.push({
      code: 'fragrance_vulvar', severity: own.length ? 'blocker' : 'high', field: 'fragrance',
      title: own.length ? `Hidden from shoppers with ${own.map((n) => n.label.toLowerCase()).join(' or ')}` : 'Hidden from shoppers with vulvar symptoms',
      effect: `ayna lists this as containing fragrance. Fragrance is a common cause of vulvar irritation (ACOG), so ayna never shows fragranced intimate products to shoppers who report irritation, dryness, odor, discharge, yeast, BV or pain with sex${own.length ? ', which includes the needs this product is marketed for' : ''}.`,
      fix: 'If the product has no added scent at all, natural or synthetic, send the full ingredient list and ayna will review it. Otherwise, a fragrance-free version would reach these shoppers.',
      source: 'https://www.acog.org/womens-health/faqs/vulvovaginal-health',
    });
  }

  // 5. Ingredient list: without it, any shopper who lists an allergy is held back.
  const pk = pp.passport?.known || {};
  const ingredientsKnown = Boolean(pk.ingredients) || (pp.ingredients || []).length > 0;
  const bodyRoute = pp.ingested || (pp.formats || []).includes('suppository') || (pp.formats || []).includes('topical');
  if (bodyRoute && !ingredientsKnown && !pk.allergens) issues.push({ code: 'ingredient_list', severity: 'blocker', field: 'ingredients', title: 'No ingredient list on file', effect: 'Held back for every shopper who lists any allergy, because ayna cannot check it.', fix: 'Send the full ingredient list from the label.' });

  // 6. Shopper questions required before it is shown (requiredFieldsFor).
  const required = requiredFieldsFor(pp);
  const questions = [];
  if (required.includes('medications')) questions.push({ code: 'medications', title: 'Shoppers must share their medicines first', why: pp.herbal ? 'It contains herbal ingredients, which can interact with medicines.' : 'It contains an ingredient with known medicine interactions.' });
  if (required.includes('pregnancy_status')) questions.push({ code: 'pregnancy_status', title: 'Shoppers must say whether they are pregnant first', why: pp.safety?.hormones === 'yes' ? 'It is hormone-active.' : pp.pregnancy?.overall === 'unknown' ? 'The label says nothing about pregnancy.' : 'The label advises care in pregnancy.' });

  // 7. Hormone-active product people swallow, with no interaction review.
  const hormoneActive = pp.safety?.hormones === 'yes' || (pp.ingredient_classes || []).some((c) => ['hormone', 'hormone-active', 'phytoestrogen'].includes(c));
  if (pp.ingested && hormoneActive && !pk.interactions) issues.push({ code: 'interaction_info', severity: 'high', field: 'interactions', title: 'No medicine interaction information', effect: 'Held back for shoppers who take any medicine.', fix: 'Send interaction information from the label, a pharmacist review or the NIH fact sheet for your key ingredients.' });

  // 8. Pregnancy and breastfeeding facts for products used in or on the body.
  if (bodyRoute && pp.pregnancy?.overall === 'unknown' && !required.includes('pregnancy_status')) issues.push({ code: 'pregnancy_info', severity: 'medium', field: 'pregnancy', title: 'No pregnancy guidance', effect: 'Shown to pregnant shoppers without a pregnancy note, and ranked with lower confidence.', fix: 'If the label or your safety review covers pregnancy, send it.' });

  // 9. Conflicting facts (catalog text disagrees with itself).
  const conflicts = Object.entries(pp.safety?.details || {}).filter(([, d]) => d?.conflict).map(([attr]) => NICE[attr] || attr);
  if (conflicts.length) issues.push({ code: 'conflict', severity: 'medium', field: 'facts', title: `Conflicting facts: ${conflicts.join(', ').toLowerCase()}`, effect: 'Treated as unknown until the conflict is resolved.', fix: 'Confirm the correct value on the listing.' });

  // 10. No need it is matched to: never recommended for a health need, only browsable.
  if (!needs.length && state === 'active') issues.push({ code: 'no_need', severity: 'medium', field: 'positioning', title: 'Not matched to any health need', effect: 'Shoppers can browse to it, but ayna does not recommend it for a need.', fix: 'Send a note on how it should be positioned. The ayna team reviews positioning by hand.' });

  const rank = { blocker: 0, high: 1, medium: 2 };
  issues.sort((a, b) => rank[a.severity] - rank[b.severity]);
  const status = state !== 'active' ? 'not_eligible' : issues.some((i) => i.severity === 'blocker' || i.severity === 'high') ? 'limited' : 'eligible';
  return {
    status,
    needs,
    sensitivities: sensitivities.map(({ attr, label, value, effect, kind }) => ({ attr, label, value, effect, kind: kind || (PREFERENCE_ATTRS.includes(attr) ? 'preference' : 'allergy') })),
    questions,
    issues,
    counts: { shown: sensitivities.filter((s) => s.effect === 'shown').length, excluded: sensitivities.filter((s) => s.effect === 'excluded').length, held: held.length, caution: sensitivities.filter((s) => s.effect === 'caution').length, lower: sensitivities.filter((s) => s.effect === 'lower').length },
  };
}

export const STATUS_LABEL = { eligible: 'Can be recommended', limited: 'Limited reach', not_eligible: 'Not recommended' };

/** Brand roll-up: issues grouped by code with the products they affect (Merchant Center style). */
export function brandEligibility(products) {
  const rows = (products || []).filter((p) => p.match);
  const byCode = new Map();
  for (const p of rows) for (const i of p.match.issues) {
    const g = byCode.get(i.code) || { code: i.code, severity: i.severity, title: i.title, fix: i.fix, effect: i.effect, source: i.source || null, products: [] };
    if (i.severity === 'blocker' && g.severity !== 'blocker') g.severity = 'blocker';
    g.products.push({ id: p.id, name: p.name, title: i.title, effect: i.effect, fix: i.fix });
    byCode.set(i.code, g);
  }
  const rank = { blocker: 0, high: 1, medium: 2 };
  const groups = [...byCode.values()].sort((a, b) => rank[a.severity] - rank[b.severity] || b.products.length - a.products.length);
  const count = (s) => rows.filter((p) => p.match.status === s).length;
  return { total: rows.length, eligible: count('eligible'), limited: count('limited'), notEligible: count('not_eligible'), groups };
}
