// Ecosystem shelves: one shelf per selected need.
//
// - Only products that pass safety AND reach the minimum tier (exploratory,
//   score >= 50, by default) are placed. "Restricted" products (a required
//   safety answer is missing) are held back and counted, never shown as a
//   low match.
// - Ingested products have a slightly higher qualification bar when their
//   relationship is only secondary/adjacent or the evidence is not for the
//   claim being used. Marketing copy alone must not create a high-confidence
//   ecosystem recommendation.
// - A product appears only on shelves where it actually scores.
// - Picks per need controls quantity, never quality: if fewer products
//   qualify, the shelf is shorter. Standards are never lowered to fill it.
// - Ordering: score first. Close scores are ordered by a small tie-break
//   bonus used only for sorting (displayed scores are unchanged):
//     FSA/HSA eligible (when she has an account)            up to 1.5 points
//     preference, trust, brand exploration, confidence,
//     product quality (cold-start prior) and community        up to 1.0 point
//   so 94 vs 93-and-eligible can flip, 94 vs 55 never does. Community and
//   popularity only act here, after eligibility and relevance.
// - Diversity: picks are re-ranked so a shelf is not five products from one
//   brand or five of the same approach (a few points at most), and a product
//   already selected for another need gets a modest cross-shelf penalty so
//   one broad "does everything" product does not dominate the whole ecosystem.
// - Every shelf answers "do we actually have a good recommendation?" (quality) and
//   names "best for" roles when they are true.

import NEED_MAP_RESEARCH from '../data/matching/needMap.research.js';
const RESEARCH_GRADES = new Map(NEED_MAP_RESEARCH.map((r) => [`${r.product}|${r.need}`, r]));
import { buildProductProfile } from './productProfile.js';
import { isPainkiller } from './eligibility.js';
import { careFirstForNeed, careGuidanceFor } from './carePriority.js';
import { scoreProductForNeed, evaluateSafety, evidenceChannels, TIERS, REQUIRED_FIELD_TEXT, PRODUCT_INFO_TEXT } from './score.js';
import { NEED_BY_ID, needPhrase } from './ontology.js';

export const TIE_BREAK = { fsaHsa: 1.5, other: 1.0 };
export const DIVERSITY_PENALTY = { brand: 3, mechanism: 1.5, format: 1 };
export const CROSS_SHELF_REPEAT_PENALTY = 8;

// Supplements/other ingestibles should not make an ecosystem shelf merely
// because a broad or secondary marketing claim barely clears the global 50
// exploratory bar. These floors affect ecosystem seeding only; the displayed
// match remains the real score and the product can still be found in Shop.
export const INGESTED_RELATIONSHIP_MIN_SCORE = {
  direct: 50,
  strong: 55,
  secondary: 58,
  adjacent: 70,
  weak: 100,
  unrelated: 100,
};
const WEAK_CLAIM_EVIDENCE = new Set(['none', 'community_only', 'not_for_this_claim']);
// Any research row for product|need, graded or still a draft (the rationale says what the trials found).
const REVIEWED_ANY = new Map(NEED_MAP_RESEARCH.map((r) => [`${r.product}|${r.need}`, r]));
const LOW_RISK_NUTRIENT = /\b(magnesium|calcium|vitamin d3?|vitamin b6|psyllium|fiber)\b/;
const BLEND_WORDS = /complex|blend|\d+[- ]in[- ]1|multi|pack|gumm/;
export function isLowRiskNutrient(pp) {
  const name = String(pp?.name || pp?.product_name || '').toLowerCase();
  return Boolean(pp?.ingested) && !pp?.herbal && String(pp?.category || '').toLowerCase() === 'supplement' && LOW_RISK_NUTRIENT.test(name) && !BLEND_WORDS.test(name);
}

export function qualificationForEcosystem(result, pp, baseMinScore) {
  let floor = baseMinScore;
  let effectiveScore = result.score;
  if (!pp?.ingested) return { floor, effectiveScore };

  // Research-graded evidence (A or B, from guidelines and reviews) for this
  // exact product and need counts as the evidence the stricter floors ask for.
  const graded = RESEARCH_GRADES.get(`${pp.product_id}|${result.needId}`);
  // Herbals keep the stricter bar (evidence for blends and botanicals is
  // usually low quality), and so does anything whose pregnancy or
  // breastfeeding safety is unconfirmed for her.
  const stageUnknown = Boolean(result.safety?.sensitiveStage) || (result.safety?.penalties || []).some((x) => /^(pregnancy_unknown|breastfeeding_unknown|ttc_pregnancy_unknown|pregnancy_status_unknown)$/.test(x.code));
  if (graded && graded.strength !== 'none' && (graded.grade === 'A' || (graded.grade === 'B' && !pp.herbal)) && !stageUnknown) return { floor, effectiveScore };

  // Founder, Nov 4 ("magnesium for sleep"): a plain single nutrient at a normal dose (magnesium,
  // calcium, vitamin D, fiber) is low risk, so when ayna's research found trials for this exact use
  // (even small or low-certainty ones), it gets the normal bar instead of the stricter supplement
  // bar. Blends, herbals and anything unconfirmed for pregnancy or breastfeeding keep the strict bar.
  const reviewed = REVIEWED_ANY.get(`${pp.product_id}|${result.needId}`);
  if (isLowRiskNutrient(pp) && !stageUnknown && reviewed && reviewed.strength !== 'none' && (/trial|rct|meta-analys|review/i.test(reviewed.rationale || '') || /\.gov\//.test(reviewed.source_url || ''))
    && ['direct', 'strong', 'secondary'].includes(result.relationship)) return { floor, effectiveScore };

  floor = Math.max(floor, INGESTED_RELATIONSHIP_MIN_SCORE[result.relationship] ?? baseMinScore);
  const evidenceLevel = result.evidence?.level || 'none';

  // For swallowed products, evidence matters even if the user skipped the
  // optional trust-ranking question. Community chatter or evidence for a
  // different claim should not be enough to seed a supplement automatically.
  if (WEAK_CLAIM_EVIDENCE.has(evidenceLevel)) {
    floor = Math.max(floor, 70);
    effectiveScore -= 15;
  }

  // "PMS" in a supplement's product name used to grant DIRECT relevance by
  // itself. Keep that product discoverable, but do not let the marketing name
  // alone create an ecosystem pick. A general PMS guideline explains the
  // condition; it does not validate that named supplement. Only evidence tied
  // to the actual product preserves automatic ecosystem seeding here.
  const relevanceRule = pp.health_need_relevance?.[result.needId]?.rule || null;
  if (relevanceRule === 'pms_named' && evidenceLevel !== 'product_specific') {
    floor = Math.max(floor, 65);
    effectiveScore = Math.min(effectiveScore, 59);
  }

  return { floor, effectiveScore };
}

function applyCrossShelfPenalty(sorted, selectedCounts) {
  return sorted
    .map((r, i) => ({
      r,
      key: r.score - CROSS_SHELF_REPEAT_PENALTY * (selectedCounts.get(r.productId) || 0) - i * 1e-6,
    }))
    .sort((a, b) => b.key - a.key)
    .map((x) => x.r);
}

const CARE_FRUSTRATION_BY_NEED = {
  'urinary.burning': 'Recurrent UTIs', 'urinary.frequency': null, 'urinary.urgency': null, 'urinary.recurrent_uti': 'Recurrent UTIs',
  'menopause.body_changes': 'Menopause symptoms', 'condition_support.endometriosis': 'Endometriosis', 'condition_support.pcos': 'PCOS symptoms',
  'fertility.ttc': 'Fertility / TTC', 'fertility.support': 'Fertility / TTC', 'pregnancy.prenatal': 'Pregnancy', 'pregnancy.discomfort': 'Pregnancy',
  'postpartum.recovery': 'Postpartum recovery', 'pain.pelvic': 'Pelvic pain', 'pain.menstrual_cramp': 'Painful cramps', 'period.heavy': 'Heavy flow',
};
function careFrustrationsFor(needIds, up) {
  const out = needIds.map((id) => CARE_FRUSTRATION_BY_NEED[id]).filter(Boolean);
  if (up.contexts?.menopause_transition && needIds.some((id) => id.startsWith('vasomotor.'))) out.push('Menopause symptoms');
  return [...new Set(out)];
}

export function brandCategory(pp, up) {
  const key = pp.brand.key;
  if (key && up.shopping.trustedBrands.some((t) => t.key === key)) return 'user_trusted';
  if (key && up.experience.history.some((h) => h.brandKey === key || h.resolvedProduct?.id === pp.product_id)) return 'user_known';
  if (pp.brand.emerging) return 'emerging';
  return 'catalog_established';
}

function explorationFit(pp, up) {
  const e = up.shopping.brandExploration;
  const cat = brandCategory(pp, up);
  if (cat === 'user_trusted' || cat === 'user_known') return 1 - e;
  if (cat === 'emerging') return e;
  return 0.5;
}

export function qualityPrior(pp) {
  if (!pp?.evidence) return 0;
  const ch = evidenceChannels(pp);
  return Math.max(0, Math.min(1, 0.4 * (pp.metadata_confidence || 0) + 0.35 * Math.max(ch.clinical, ch.expert) + 0.25 * ch.community));
}

// Dec 16 (founder): a waitlist / deposit-only product (Rèsa) stays listed with its Waitlist badge but comes after
// available products that fit about as well, so it never takes a core slot over something she can buy today.
export const WAITLIST_DEMOTION = 12;
export function isWaitlistProfile(pp) {
  return /waitlist|deposit|pre-?order|coming soon/i.test(String(pp?.price?.raw || '')) || /\br[eè]sa\b|\bnaya\b/i.test(`${pp?.brand?.name || ''} ${pp?.name || ''}`);
}
// Dec 16 (founder): when two products fit about equally, the cheaper one goes first. No budget answer is not a
// wish to spend more. Up to 1.5 points, order only: a pricier product still leads when it fits clearly better.
function valueBonus(pp) {
  const amt = pp?.price?.is_free ? 0 : (pp?.pricing?.per_month ?? pp?.price?.amount);
  if (!Number.isFinite(amt)) return 0;
  return 1.5 * Math.max(0, Math.min(1, (150 - amt) / 150));
}
function tieBreakBonus(result, pp, up) {
  if (!pp) return 0;
  const hasAccount = ['fsa', 'hsa', 'both'].includes(up.shopping.fsaHsa);
  const fsa = hasAccount && pp.fsa_hsa === 'yes' ? TIE_BREAK.fsaHsa : 0;
  const c = result.components || {};
  const pref = c.preference ?? 0.6;
  const evid = c.evidence ?? 0.5;
  const coldStart = 1 - (up.completeness ?? 0.5);
  const other = TIE_BREAK.other * Math.min(1,
    0.3 * pref + 0.2 * evid + 0.2 * explorationFit(pp, up) + 0.15 * (result.confidence ?? 0.6) + 0.15 * qualityPrior(pp) * (0.5 + coldStart));
  // Nov 16 (founder): a product that helps more than one of the needs she picked ranks above close matches
  // (up to 2 points, order only).
  const multi = Math.min(2, Number(result.v2?.alsoHelps) || 0);
  // Dec 16: cheaper first when about equal, waitlist after available (used by sortResults and diversify alike).
  return fsa + other + multi + valueBonus(pp) - (isWaitlistProfile(pp) ? WAITLIST_DEMOTION : 0);
}

export function sortResults(results, up, profilesById) {
  return [...results]
    .map((r) => ({ r, key: r.score + tieBreakBonus(r, profilesById.get(r.productId), up) }))
    .sort((a, b) => b.key - a.key || String(a.r.productId).localeCompare(String(b.r.productId)))
    .map((x) => x.r);
}

const DEFAULT_PRICE_CAP = 25;
// With no budget answer, the one splurge per shelf stays a normal purchase: nothing physical over this
// (founder, Nov 4: "a 22 year old is not gonna buy a $3k mattress"). Her own budget answer lifts it.
const DEFAULT_SPLURGE_MAX = 150;
/** The default price mix (no budget answer), shared by v1 and v2: null when she answered the budget. */
export function defaultPriceRule(up) {
  if (!up?.shopping || up.shopping.budget || up.shopping.priceNotImportant) return null;
  const physical = (pp) => !(pp?.formats || []).includes('app_service');
  const amount = (pp) => pp?.price?.amount;
  return {
    overMax: (pp) => physical(pp) && Number.isFinite(amount(pp)) && amount(pp) > DEFAULT_SPLURGE_MAX,
    pricey: (pp) => physical(pp) && Number.isFinite(amount(pp)) && amount(pp) > DEFAULT_PRICE_CAP,
  };
}
const MIN_SHELF = 3;
const FAMILY_STAGES = ['ttc', 'pregnant', 'postpartum'];
const FAMILY_NEED = /fertility|pregnan|postpartum|prenatal|lactation|ttc|ovulation/;
export function familyOnlyOffStage(pp, up, needId) {
  const ls = pp?.life_stage || {};
  const designed = Object.keys(ls).filter((k) => ls[k] === 'designed_for');
  const other = Object.keys(ls).filter((k) => !FAMILY_STAGES.includes(k) && ['designed_for', 'relevant'].includes(ls[k]));
  if (!designed.length || other.length || !designed.every((k) => FAMILY_STAGES.includes(k))) return false;
  if (FAMILY_NEED.test(String(needId || ''))) return false;
  return !(up?.physiology?.lifeStages || []).some((st) => FAMILY_STAGES.includes(st));
}
// Backlog Nov 14 (Liliane: "cramps only gave me heating pads"): heat and TENS share one engine rule
// (cramp_device), so a shelf could fill with heat. Telling them apart lets the diversity penalty mix them.
export function mechKey(pp) {
  const rule = pp?.mechanism?.rules?.[0] || '';
  if (rule !== 'cramp_device') return rule;
  return `cramp_device:${pp.mechanism?.modality || 'other'}`;
}

const BIG_TICKET = 500;
const AFFORDABLE = 150;
const amountOf = (r, profilesById) => {
  const pr = profilesById.get(r.productId)?.price;
  return pr?.is_free ? 0 : (pr?.amount ?? null);
};
export function leadWithAffordable(picks, qualified, profilesById, up) {
  if (!picks.length) return;
  const budgetMax = up.shopping?.budget?.max;
  const big = (r) => { const a = amountOf(r, profilesById); return a != null && a > BIG_TICKET && !(budgetMax != null && a <= budgetMax); };
  const cheap = (r) => { const a = amountOf(r, profilesById); return a != null && a <= AFFORDABLE; };
  if (!big(picks[0])) return;
  let i = picks.findIndex(cheap);
  if (i < 0) {
    const alt = qualified.find((r) => cheap(r) && !picks.some((p) => p.productId === r.productId));
    if (!alt) return;
    if (picks.length >= 2) picks[picks.length - 1] = alt; else picks.push(alt);
    i = picks.indexOf(alt);
  }
  const [lead] = picks.splice(i, 1);
  picks.unshift(lead);
}

export function diversify(sorted, profilesById, up, limit = sorted.length, selectedCounts = null) {
  const pool = sorted.map((r, i) => ({
    r,
    key: r.score
      + tieBreakBonus(r, profilesById.get(r.productId), up)
      - CROSS_SHELF_REPEAT_PENALTY * (selectedCounts?.get(r.productId) || 0)
      - i * 1e-6,
  }));
  const out = [];
  // Nov 4 (founder): every pick on a shelf is different (no second item from the same brand
  // while another brand qualifies), and when she skipped the budget question the shelf
  // holds at most ONE item over $25; the rest are $25 or less. Both relax only when the
  // shelf would otherwise have fewer than MIN_SHELF picks.
  const defaultBudget = up?.shopping && !up.shopping.budget && !up.shopping.priceNotImportant;
  const pricey = (pp) => { const a = pp?.price?.amount; return Number.isFinite(a) ? a > DEFAULT_PRICE_CAP : false; };
  const physical = (pp) => !(pp?.formats || []).includes('app_service');
  // Hard limit, never relaxed: with no budget answer, nothing physical over DEFAULT_SPLURGE_MAX.
  if (defaultBudget) {
    for (let i = pool.length - 1; i >= 0; i -= 1) {
      const pp = profilesById.get(pool[i].r.productId);
      if (physical(pp) && Number.isFinite(pp?.price?.amount) && pp.price.amount > DEFAULT_SPLURGE_MAX) pool.splice(i, 1);
    }
  }
  // Nov 14 (50-profile check: "Under $25" got an $89.99 heat pod as her #2 cramp pick, because only
  // the skipped-budget case had a cap). With a budget she chose: nothing over twice her top price while
  // ever (a hard limit, like the skipped-budget one), and at most one pick over her top price per shelf.
  const answered = up?.shopping?.budget && Number.isFinite(up.shopping.budget.max) ? up.shopping.budget : null;
  const overMine = (pp) => answered && physical(pp) && Number.isFinite(pp?.price?.amount) && pp.price.amount > answered.max;
  if (answered) {
    const far = (c) => { const pp = profilesById.get(c.r.productId); return physical(pp) && Number.isFinite(pp?.price?.amount) && pp.price.amount > answered.max * 2; };
    for (let i = pool.length - 1; i >= 0; i -= 1) if (far(pool[i])) pool.splice(i, 1);
  }
  while (pool.length && out.length < limit) {
    let bestIdx = 0;
    let bestKey = -Infinity;
    const brandsUsed = new Set(out.map((o) => profilesById.get(o.productId)?.brand?.key).filter(Boolean));
    const priceyUsed = out.filter((o) => { const op = profilesById.get(o.productId); return physical(op) && pricey(op); }).length;
    const allowed = (pp) => {
      if (pp?.brand?.key && brandsUsed.has(pp.brand.key)) return false;
      if (defaultBudget && physical(pp) && pricey(pp) && priceyUsed >= 1) return false;
      if (answered && overMine(pp) && out.some((o) => overMine(profilesById.get(o.productId)))) return false;
      return true;
    };
    const anyAllowed = pool.some((c) => allowed(profilesById.get(c.r.productId)));
    if (!anyAllowed && out.length >= Math.min(MIN_SHELF, limit)) break;
    pool.forEach((c, idx) => {
      const pp = profilesById.get(c.r.productId);
      if (anyAllowed && !allowed(pp)) return;
      let pen = 0;
      for (const o of out) {
        const op = profilesById.get(o.productId);
        if (!pp || !op) continue;
        if (pp.brand.key && pp.brand.key === op.brand.key) pen += DIVERSITY_PENALTY.brand;
        if (mechKey(pp) && mechKey(pp) === mechKey(op)) pen += DIVERSITY_PENALTY.mechanism;
        if (pp.formats?.length && pp.formats.join() === (op.formats || []).join()) pen += DIVERSITY_PENALTY.format;
      }
      // A third pick of the same kind (e.g. heat) costs extra, so another kind wins when one qualifies (backlog Nov 14).
      const k2 = mechKey(pp);
      if (k2 && k2.includes(':') && out.filter((o) => mechKey(profilesById.get(o.productId)) === k2).length >= 2) pen += 3;
      const k = c.key - Math.min(pen, 6);
      if (k > bestKey) { bestKey = k; bestIdx = idx; }
    });
    out.push(pool.splice(bestIdx, 1)[0].r);
  }
  return out;
}

export function compareResults(a, b) {
  if (!a || !b) return [];
  const out = [];
  if ((a.relevance - b.relevance) >= 0.1) out.push({ dimension: 'relevance', text: `More directly matches the ${needPhrase(a.needId)} you selected` });
  const dv = (k) => (a.dimensions?.values?.[k] ?? null) != null && (b.dimensions?.values?.[k] ?? null) != null ? a.dimensions.values[k] - b.dimensions.values[k] : 0;
  if (dv('format') >= 0.3) out.push({ dimension: 'format', text: 'In a format you prefer' });
  if (dv('price') >= 0.15) out.push({ dimension: 'price', text: 'Closer to your budget' });
  if (dv('values') >= 0.3) out.push({ dimension: 'values', text: 'Matches more of what you asked for' });
  if (dv('evidence') >= 0.2) out.push({ dimension: 'evidence', text: 'Stronger on what you trust most' });
  if (((a.points?.experience ?? 0) - (b.points?.experience ?? 0)) >= 3) out.push({ dimension: 'experience', text: 'Closer to what has worked for you' });
  if (((a.confidence ?? 0) - (b.confidence ?? 0)) >= 0.15) out.push({ dimension: 'confidence', text: 'We have more complete information on it' });
  return out;
}

export function assignRoles(qualified, profilesById, up) {
  const roles = {};
  if (!qualified.length) return roles;
  const top = qualified[0];
  roles.best_overall = top.productId;
  const near = (r, pts) => r.score >= top.score - pts;
  const cost = (r) => { const pp = profilesById.get(r.productId); return pp?.pricing?.per_month ?? pp?.price?.amount ?? null; };
  const topCost = cost(top);
  const budget = qualified.filter((r) => near(r, 12) && cost(r) != null).sort((a, b) => cost(a) - cost(b))[0];
  if (budget && (topCost == null || cost(budget) <= topCost * 0.85) && budget.productId !== top.productId) roles.best_budget = budget.productId;
  const evScore = (r) => { const e = r.evidence?.forThisNeed; return e ? 2 * (e.product_specific || 0) + (e.clinical_guideline || 0) + 0.5 * (e.ingredient_specific || 0) : 0; };
  const strongest = qualified.filter((r) => near(r, 15) && evScore(r) > 0).sort((a, b) => evScore(b) - evScore(a))[0];
  if (strongest) roles.strongest_evidence = strongest.productId;
  if (up.shopping.formats.preferred.length) {
    const pf = qualified.find((r) => (profilesById.get(r.productId)?.formats || []).some((f) => up.shopping.formats.preferred.includes(f)));
    if (pf) roles.preferred_format = pf.productId;
  }
  const familiar = qualified.find((r) => ['user_trusted', 'user_known'].includes(brandCategory(profilesById.get(r.productId), up)));
  if (familiar) roles.familiar_brand = familiar.productId;
  const topPP = profilesById.get(top.productId);
  const alt = qualified.find((r) => {
    if (r.productId === top.productId) return false;
    const pp = profilesById.get(r.productId);
    return pp && topPP && pp.mechanism?.rules?.[0] !== topPP.mechanism?.rules?.[0] && pp.formats.join() !== topPP.formats.join();
  });
  if (alt) roles.alternative_approach = alt.productId;
  return roles;
}

function careBundleFor(shelfNeeds, up, getCareResourceBundle) {
  if (typeof getCareResourceBundle !== 'function') return null;
  return getCareResourceBundle({ frustrations: careFrustrationsFor(shelfNeeds, up) }, null, up.access.zip || '');
}

// Products held only because of pregnancy or breastfeeding (never a hold for missing facts).
const STAGE_HOLD_CODES = { pregnancy_clinician_only: 'pregnant', pregnancy_contraindicated: 'pregnant', breastfeeding_contraindicated: 'breastfeeding', breastfeeding_clinician_only: 'breastfeeding' };
function shelfQuality(picks, restrictedCount, needId, userFieldsMissing = true, stageHeld = null) {
  const phrase = needPhrase(needId);
  if (!picks.length) {
    // Nov 5 (10-person run: pregnant with constipation read "no product we can stand behind").
    if (!restrictedCount && stageHeld) return { quality: 'none', note: `While you are ${stageHeld}, check with your clinician before taking anything for ${phrase}.` };
    if (restrictedCount && !userFieldsMissing) return { quality: 'none', note: `We are still checking safety details for the products that fit ${phrase}, so we are holding them back.` };
    return restrictedCount
      ? { quality: 'none', note: `We need a couple of safety details before we can suggest products for ${phrase}.` }
      : { quality: 'none', note: `We do not have a product we can stand behind for ${phrase} yet, so we are not showing filler.` };
  }
  const strong = picks.some((p) => p.score >= 65 && p.confidence >= 0.5);
  return strong ? { quality: 'good', note: null } : { quality: 'limited', note: `Only a few looser matches for ${phrase}.` };
}

export function buildEcosystem(up, products, options = {}) {
  const picksPerNeed = options.picksPerNeed ?? up.shopping.picksPerNeed ?? 3;
  const minScore = options.minScore ?? TIERS.find((t) => t.id === (options.minTier || 'exploratory')).min;
  const profilesById = new Map();
  const safetyById = new Map();
  for (const p of products || []) {
    // Nov 5 all-hands: pain medicines are never recommended (eligibility.js); the same here, so a
    // topical NSAID (Voltaren, added Nov 14) can't reach a shelf through this path either.
    if (isPainkiller(p)) continue;
    const pp = buildProductProfile(p);
    if (!pp?.product_id || profilesById.has(pp.product_id)) continue;
    profilesById.set(pp.product_id, pp);
    safetyById.set(pp.product_id, evaluateSafety(pp, up));
  }

  const shelves = [];
  const selectedAcrossShelves = new Map();
  let anyCareProminent = up.safety.careProminent;
  for (const need of up.healthIntent.needs) {
    const results = [];
    let excludedCount = 0;
    let belowThreshold = 0;
    let restrictedCount = 0;
    let stageHeld = null;
    const missingFields = new Set();
    const missingProductInfo = new Set();
    let careProminent = up.safety.careProminent;
    for (const pp of profilesById.values()) {
      if (!pp.health_need_relevance[need.id]) continue;
      const r = scoreProductForNeed(pp, up, need.id, { safety: safetyById.get(pp.product_id) });
      careProminent = careProminent || r.careProminent;
      if (!r.safety.eligible) {
        excludedCount += 1;
        const codes = (r.safety.reasons || []).map((x) => x.code);
        if (codes.length && codes.every((c) => STAGE_HOLD_CODES[c]) && (pp.health_need_relevance[need.id]?.score || 0) >= 0.55) stageHeld = stageHeld || STAGE_HOLD_CODES[codes[0]];
        continue;
      }
      if (r.filtered) { excludedCount += 1; continue; }
      // Backlog Nov 14 (Subhra: "PCOS on birth control got fertility and pregnancy products"): a product made
      // only for trying to conceive, pregnancy or postpartum stays off other shelves unless she is in that stage.
      if (familyOnlyOffStage(pp, up, need.id)) { excludedCount += 1; continue; }
      const qualification = qualificationForEcosystem(r, pp, minScore);
      if (qualification.effectiveScore < qualification.floor || !r.explainable) { belowThreshold += 1; continue; }
      if (r.restricted && !options.includeRestricted) {
        restrictedCount += 1;
        r.safety.missingFields.forEach((f) => missingFields.add(f));
        (r.safety.missingProductInfo || []).forEach((f) => missingProductInfo.add(f));
        continue;
      }
      results.push(r);
    }
    const sorted = sortResults(results, up, profilesById);
    const acrossNeeds = applyCrossShelfPenalty(sorted, selectedAcrossShelves);
    // Founder, Nov 15: fatigue and unexplained belly pain get care guidance, not products (carePriority.js).
    const picks = careGuidanceFor(up, need.id) ? [] : (options.diversity === false
      ? acrossNeeds
      : diversify(sorted, profilesById, up, picksPerNeed, selectedAcrossShelves)).slice(0, picksPerNeed);
    picks.forEach((p) => selectedAcrossShelves.set(p.productId, (selectedAcrossShelves.get(p.productId) || 0) + 1));
    // Ivy Bell, focus group 10/26 ("as you get older, you pee a lot"): frequency or urgency alone, with no
    // burning, no repeat UTIs and no UTI now, is usually not an infection. Bladder and pelvic floor options
    // lead; UTI tests stay on the shelf, after them. Nothing is added or removed.
    if ((need.id === 'urinary.frequency' || need.id === 'urinary.urgency')
      && !(up.healthIntent?.needs || []).some((n) => n.id === 'urinary.burning' || n.id === 'urinary.recurrent_uti')
      && !['right_now', 'first_time', 'recurrent'].includes(need.modifiers?.utiFrequency)) {
      const isTest = (p) => (profilesById.get(p.productId)?.care_roles || []).includes('testing');
      picks.sort((a, b) => Number(isTest(a)) - Number(isTest(b)));
    }
    // iOS Update #1 (Dec 9 feedback: a $2,245 sleep pod as the only sleep pick). A big-ticket item
    // never leads a shelf, or fills it alone, when an affordable qualified option exists, unless her
    // chosen budget covers it. Order only; nothing unqualified is added.
    leadWithAffordable(picks, acrossNeeds, profilesById, up);
    const roles = assignRoles(acrossNeeds, profilesById, up);
    picks.forEach((p, i) => {
      p.roles = Object.entries(roles).filter(([, id]) => id === p.productId).map(([role]) => role);
      p.aboveNext = picks[i + 1] ? compareResults(p, picks[i + 1]) : [];
    });
    anyCareProminent = anyCareProminent || careProminent;
    const care = (careProminent || need.id.startsWith('care.')) ? careBundleFor([need.id], up, options.getCareResourceBundle) : null;
    // Bleeding after menopause: no products by design (founder, Oct 24), so the shelf says why instead of
    // "nothing we can stand behind" (10-person run #2, Nov 5).
    const pregnancyCare = careFirstForNeed(up, need.id) || careGuidanceFor(up, need.id);
    const careOnly = !picks.length && (Boolean(pregnancyCare) || (up.contradictions || []).some((c) => c.code === 'period_need_vs_stage' && (c.affects || []).includes(need.id)));
    const quality = careOnly
      ? { quality: 'none', note: pregnancyCare?.text || 'Bleeding after menopause should be checked promptly by a clinician, so we do not suggest products for it.' }
      : shelfQuality(picks, restrictedCount, need.id, missingFields.size > 0, stageHeld);
    shelves.push({
      needId: need.id,
      label: need.label,
      source: need.source,
      kind: need.kind || NEED_BY_ID[need.id]?.kind || null,
      picks,
      qualifiedCount: acrossNeeds.length,
      excludedCount,
      belowThresholdCount: belowThreshold,
      restrictedCount,
      missingSafetyFields: [...missingFields],
      missingSafetyText: [...missingFields].map((f) => REQUIRED_FIELD_TEXT[f]).filter(Boolean),
      missingProductInfo: [...missingProductInfo],
      missingProductInfoText: [...missingProductInfo].map((f) => PRODUCT_INFO_TEXT[f]).filter(Boolean),
      shortBy: Math.max(0, picksPerNeed - picks.length),
      emptyReason: picks.length ? null : careOnly ? 'care_first' : restrictedCount ? 'needs_safety_details' : stageHeld ? 'clinician_first_for_stage' : acrossNeeds.length === 0 && belowThreshold > 0 ? 'no_product_meets_quality_bar' : 'no_matching_products',
      quality: quality.quality,
      qualityNote: quality.note,
      roles,
      careFirst: up.safety.careFirst,
      careProminent,
      care,
    });
  }

  return {
    shelves,
    careFirst: up.safety.careFirst,
    careProminent: anyCareProminent,
    care: up.safety.careFirst || up.safety.careProminent ? careBundleFor(up.healthIntent.needs.map((n) => n.id), up, options.getCareResourceBundle) : null,
    picksPerNeed,
    minScore,
    completeness: up.completeness ?? null,
  };
}