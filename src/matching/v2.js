// ayna matching engine v2 (Pass 8 audit, deep dives 3 and 4). The default
// engine on the website and in the app since Oct 24 (founder decision): every
// "NN% match" comes from v2Percent() below, via scoreProductV2 (product page,
// cards, Why this matches, Compare, Swipe, Browse, community) and
// buildEcosystemV2 (shelves). ?match=v1 switches one browser back to v1 for
// comparison (src/data/profileSignals.js matchEngine). The release gates live
// in src/matching/v2.gates.test.js; the evidence grades are still drafts
// pending clinical review (see below).
//
// What changes from v1:
//   1. Fit is relevance x evidence x focus. A product built for 7 needs, when
//      she has 1 of them, loses up to a quarter of its fit (v1: at most 4%).
//   2. The underlying health component is preference-independent; formats and
//      brands affect ranking, while confirmed price/reusable/value facts can
//      move the displayed overall PRODUCT fit by a few points. It is not a
//      medical success probability. See MATCH_MEANING (matchDisplay.js).
//   3. The ecosystem is chosen as a set: each pick is the one that adds the most
//      new coverage of her needs, one product per type per need (a second of
//      a type only when no other type is left, strong fits only), at most two
//      per brand, one "universal" care service, and it stops when the next pick
//      adds little (short shelves beat padded ones).
//   4. Bands (Strong / Good / Partial) instead of a bare percent.
//
// Safety is unchanged and runs first (evaluateSafety inside scoreProductForNeed):
// excluded and held-back products never reach v2's scoring.
// Evidence grades below are DRAFTS derived from the evidence on file
// (reviewed: false). Reviewed rows in NEED_MAP_REVIEWED override them.
import { buildProductProfile } from './productProfile.js';
import { scoreProduct, scoreProductForNeed, evaluateSafety, evidenceFor, budgetFit, MAX_SCORE, EXPERIENCE_POINTS } from './score.js';
import { qualificationForEcosystem, buildEcosystem, defaultPriceRule } from './ecosystem.js';
import { needSignals, discoveryValue, historyState, NOT_RECOMMENDED_AGAIN } from './forYou.js';
import { isRecommendable } from './eligibility.js';
import { recommendationEligibilityForUser } from './gate.js';
import { MENSTRUAL_PRODUCT_NEEDS, VALUE_BY_ID, needPhrase } from './ontology.js';

export const V2 = {
  S: { direct: 1.0, strong: 1.0, secondary: 0.6 },
  E: { A: 1.0, B: 0.85, C: 0.65 },
  // Health-claim products that are not ingested (apps, tests, wearables, care): evidence counts, more gently.
  E_CLAIM: { A: 1.0, B: 0.96, C: 0.92 },
  focusWeight: 0.25,
  // Preferences count for a quarter of the ranking (research, Oct 17: no study
  // gives an optimum; 0.20 to 0.30 recommended). Health fit is never changed by it.
  prefWeight: 0.25,
  experienceCap: 0.05,
  // Bad history (did not help, side effects) pushes down at v1's full rate
  // (1 point = 1%, up to 20), not the small cap: it is about her body, not a preference.
  experienceDownCap: 0.2,
  ecosystemFloor: 0.5,
  // Nov 10: a secondary fit this strong (v1 score) can be the one "something different" pick.
  discoveryFloor: 30,
  // Founder, Nov 10 ("why are my matches so low"): the something-different pick must still be a good
  // fit (shown at 65% or more); a 51% omega-3 on the cramps shelf read as a weak match.
  discoveryMinFit: 0.65,
  partialFloor: 0.3, // Nov 4 (founder: empty shelves): a secondary use with a C grade (about 0.31) shows as a Partial match when nothing better fits
  strongFloor: 0.75,
  // Strong needs HIGH confidence (score.js confidenceLevel: 0.75+), Nov 2 review:
  // a word that sounds certain only when the answers it needed are complete and recent.
  strongConfidence: 0.75,
  stopGain: 0.02,
  slots: 12,
  perNeed: 3,
  maxPerBrand: 2,
  maxUniversal: 1,
  universalNeedCount: 10,
  needWeight: { first: 1.0, picked: 0.7, inferred: 0.4 },
  // Added to a chosen need's weight when her connected health data shows a trend supporting it.
  corroborationBoost: 0.15,
  fallbackPerNeed: 2,
  // Repeat fill (Oct 26 focus group: "only one heating pad although I chose
  // the most picks"). Nov 5 (10-person run: leak shelf stopped at 3 with three more 92% pads
  // qualifying): up to three of a type. Once no new TYPE of product qualifies for a need, the
  // need may take a second product of a type it already has, never a third,
  // and only a strong fit. List composition only: no percent changes.
  maxPerTypePerNeed: 3,
  // Founder, Nov 4: a shelf fills to at least this many full fits when the catalog has them.
  minShelf: 3,
  // A need she did not pick herself (or one her life stage contradicts) while
  // she picked others: its fit counts for this much (team direction 15). It
  // can never read as a Strong match, and it gets one ecosystem pick.
  weakFitFactor: 0.8,
  weakPerNeed: 1,
  // Breadth (team direction 59): after the coverage gain falls under stopGain,
  // keep adding a different type of product for a need while it is itself a
  // good fit (fit >= breadthFloor), up to her picks per need. Never a partial
  // fit, never a weak need: no padding when nothing else fits.
  breadthFloor: 0.6,
  // Minimum shelf (founder, Oct 29): with no picks-per-need answer, every need
  // she picked aims for 3 products, each a DIFFERENT type (ibuprofen, then a
  // heat device, then something else), each still a real fit (>= ecosystemFloor,
  // never partial, never a held product). Shorter only when nothing else fits.
  minPerNeed: 3,
  // Ecosystem choices within this much value count as tied; curated discovery
  // (forYou.js discoveryValue) decides between them.
  nearTie: 0.005,
  // Match honesty (Oct 26, PDP audit P0 #1: every cup and disc said 99%).
  // Health fit above the knee is compressed (0.84 -> 0.84, 1.0 -> 0.92), so a
  // product that is simply "made for this need" lands around 92%. Anything
  // higher has to come from product-level facts below. Under the knee nothing
  // changes, so other needs keep their numbers.
  knee: 0.84,
  kneeSlope: 0.5,
};

/**
 * Product-level fit inside one need (Oct 26). Each factor is a small, bounded
 * change to the shown fit, read from a real product fact and something she
 * told ayna. Missing data on either side is "unknown": listed in the
 * breakdown, never counted as a fit. Weights are fractions of 100% (0.03 = 3
 * points). Ranking heuristics, not clinical thresholds.
 *   capacity  cups, discs, period underwear: brand-stated mL vs her flow
 *   material  free of something she is allergic to or wants left out
 *   price     upfront price vs the budget she chose
 *   reusable  she asked for reusable
 *   values    other things she asked for (organic, unscented...)
 *   fsaHsa    she uses an FSA or HSA
 *   evidence  a clinician-reviewed A grade (draft grades can only lower, above)
 * Max total raise is 0.14, so 99% needs strong facts on several factors.
 */
export const FACTOR_WEIGHTS = {
  capacity: { roomy: 0.03, enough: 0.01, small: -0.04, midForVeryHeavy: -0.01 },
  material: { free: 0.02, contains: -0.03, organicPlain: 0.03, fragranced: -0.06 },
  price: { within: 0.02, slightlyOver: -0.02, over: -0.05, farOver: -0.15 },
  // Nov 9 audit: she asked for reusable, yet organic disposables (97) beat a reusable cup (88). A single-use
  // product now costs more when she asked for reusable (raises stay small, so nothing saturates at 99).
  reusable: { yes: 0.02, no: -0.10 },
  values: { each: 0.015, max: 0.03, miss: -0.03 }, // Nov 9 (founder: preferences count): was 0.01 / 0.02
  fsaHsa: { yes: 0.01, no: -0.01 },
  evidence: { reviewedA: 0.02 },
};
// mL a cup, disc or period underwear holds (largest size the brand lists).
// For scale, FDA's tampon absorbency ranges run 6 to 18 g (21 CFR 801.430).
export const CAPACITY_ML = { roomy: 40, enough: 25, moderate: 20 };

// Reviewed product x need rows (clinical sign-off). Empty until the review
// starts; each row: { product, need, strength: 'primary'|'secondary', grade: 'A'|'B'|'C', reviewer, reviewed }.
export const NEED_MAP_REVIEWED = [];
// Research-graded rows (credible sources only, each with a URL; see
// scripts/merge-research.mjs). Not a clinical sign-off: clinician rows above win.
import NEED_MAP_RESEARCH from '../data/matching/needMap.research.js';
const REVIEWED = new Map([...NEED_MAP_RESEARCH, ...NEED_MAP_REVIEWED].map((r) => [`${r.product}|${r.need}`, r]));

// Products judged on fit alone, not on an effect claim (deep dive 3): pads,
// cups, underwear, condoms, lubricant. Their evidence factor is 1.0.
export const ATTRIBUTE_FIT_CATEGORIES = new Set(['pad', 'tampon', 'cup', 'disc', 'period-underwear', 'cup-steamer', 'condom', 'lubricant']);
// Not ingested, but they make a health-performance claim (Nov 2 review): an
// app that predicts ovulation, a home test, a wearable, telehealth or therapy.
// Whether that claim holds up is an evidence question, so evidence counts,
// at a gentler rate than for things she takes (V2.E_CLAIM).
export const HEALTH_CLAIM_CATEGORIES = new Set(['tracker', 'app', 'diagnostics', 'test', 'telehealth', 'therapy', 'wearable']);
/** Kept for older callers: every category that is not an ingested/effect product. */
export const NO_EFFECT_CATEGORIES = new Set([...ATTRIBUTE_FIT_CATEGORIES, ...HEALTH_CLAIM_CATEGORIES]);
/** Evidence factor for one product and grade: full for effect products, gentler for claim products, none for fit-only. */
export function evidenceFactorFor(category, grade, pp = null) {
  let c = String(category || '').toLowerCase();
  // Nov 9 audit: a licensed-therapy service filed under 'mental-health' (BetterHelp) was graded like a
  // pill, so with B evidence it lost more points than Embr Wave (C, a wearable) for anxiety. Therapy
  // services are judged like telehealth; meditation apps and gadgets in the same category are not.
  if (c === 'mental-health' && (pp?.matched_rules || []).includes('therapy_app')) c = 'therapy';
  if (ATTRIBUTE_FIT_CATEGORIES.has(c)) return 1;
  if (HEALTH_CLAIM_CATEGORIES.has(c)) return V2.E_CLAIM[grade] ?? 1;
  return V2.E[grade] ?? 1;
}
export const FIT_JUDGED_RULES = new Set(['sleep_environment']);
const UNIVERSAL_CATEGORIES = new Set(['telehealth', 'therapy']);

/** Draft GRADE-style evidence grade for this product and need. */
export function evidenceGrade(pp, needId) {
  const reviewed = REVIEWED.get(`${pp.product_id}|${needId}`);
  // A research row without a grade (draft_unverified: its source was not a
  // .gov page, Oct 24) falls through to the draft grade from the evidence on file.
  if (reviewed?.grade) return reviewed.grade;
  // Nov 6: a match that rests only on the brand's own marketing (marketed_for) is limited evidence (C)
  // until a research row grades it. A .gov page that only mentions the condition doesn't back the product.
  if (pp.health_need_relevance?.[needId]?.rule === 'marketed_for') return 'C';
  const level = evidenceFor(pp, needId).level;
  if (level === 'product_specific') return 'A';
  if (level === 'guideline' || level === 'ingredient_only') return 'B';
  return 'C';
}

// CLINICAL REVIEW RULE (founder, Oct 24). The evidence grades and research
// rows are unreviewed drafts, so they may only HOLD A MATCH DOWN, never raise
// it above what relevance + fit alone give:
//   - the evidence factor V2.E is <= 1 (A = 1.0 = no change; B, C lower it);
//   - a research row (NEED_MAP_RESEARCH, not a clinical sign-off) can lower
//     the product's strength for a need (secondary, or none) but never lift it
//     above the strength its relevance gives (e.g. secondary -> primary);
//   - only clinician rows in NEED_MAP_REVIEWED count fully, up or down.
const CLINICIAN_REVIEWED = new Map(NEED_MAP_REVIEWED.map((r) => [`${r.product}|${r.need}`, r]));
const rowStrength = (row) => (row.strength === 'primary' ? V2.S.direct : row.strength === 'secondary' ? V2.S.secondary : 0);
function strengthOf(pp, needId, relationship) {
  const key = `${pp.product_id}|${needId}`;
  const clinician = CLINICIAN_REVIEWED.get(key);
  if (clinician) return rowStrength(clinician);
  const fromRelevance = V2.S[relationship] || 0;
  const research = REVIEWED.get(key);
  if (!research) return fromRelevance;
  // Nov 6 (founder: "fix the algorithm"; empty shelves for PMS, BV, mood...): a research row
  // marked "secondary" mostly says the evidence is thin, and the evidence grade already lowers the
  // match for that. For a product made for the need (direct or strong relevance), "secondary"
  // now costs half as much (0.8, not 0.6), so thin evidence isn't counted twice. "none" still removes it.
  if (research.strength === 'secondary' && fromRelevance >= V2.S.strong) return 0.8;
  return Math.min(fromRelevance, rowStrength(research));
}

/** Share of what the product is for that she actually picked (1 = all of it). */
export function focusOf(pp, needIds) {
  let mine = 0;
  let all = 0;
  for (const [needId, rel] of Object.entries(pp.health_need_relevance || {})) {
    const level = typeof rel === 'number' ? rel : rel?.level ?? rel?.score ?? 0;
    const s = level >= 0.8 ? 1 : level >= 0.55 ? 0.6 : 0;
    if (!s) continue;
    all += s;
    if (needIds.has(needId)) mine += s;
  }
  return all ? mine / all : 1;
}

// "Strong" means the same number everywhere: the shown percent reaches 80,
// where the label says "Strong fit" (matchDisplay.js fitLabel). Before Oct 29
// the band started at 0.75, so a 76% card read Strong here and Good there
// (audit J). A weak need (one she did not pick, or one her stage
// contradicts) is never Strong (audit I).
export const STRONG_BAND_PERCENT = 80;
export function bandFor(health, confidence = 1, { weak = false } = {}) {
  if (!weak && Math.round(100 * health) >= STRONG_BAND_PERCENT && confidence >= V2.strongConfidence) return 'strong';
  if (health >= V2.ecosystemFloor) return 'good';
  if (health >= V2.partialFloor) return 'partial';
  return 'none';
}
export const BAND_LABEL = { strong: 'Strong match', good: 'Good match', partial: 'Partial match' };
// v2 bands in the tier words the screens already use (src/utils/matchDisplay.js).
export const BAND_TIER = { strong: 'excellent', good: 'strong', partial: 'exploratory', none: 'browse' };

/**
 * Her history with this product (or truly similar ones) as a fit change.
 * Same signal v1 uses (score.js experiencePoints, +-20 points). Helped: up,
 * within +experienceCap. Did not help / side effects: down at v1's rate,
 * within -experienceDownCap. Made it worse, serious reactions and clinician
 * stops are excluded by evaluateSafety before scoring. 0 with no history.
 */
export function experienceOf(r) {
  const pts = Number(r?.points?.experience) || 0;
  if (pts >= 0) return Math.min(1, pts / EXPERIENCE_POINTS.cap) * V2.experienceCap;
  return Math.max(-V2.experienceDownCap, pts / 100);
}

/**
 * THE match percent shown for a product on every surface: v2 health fit
 * (compressed above the knee) plus product-level facts (productFactors) plus
 * her history, 0..99. Her format and brand preferences still only order
 * products; budget, reusable, sensitivities and FSA/HSA move the percent by a
 * few points each when the product's own facts show it (Oct 26, PDP audit).
 */
export function v2Percent(v2) {
  if (!v2 || !(v2.fit > 0)) return 0;
  return Math.max(0, Math.min(MAX_SCORE, Math.round(100 * v2.fit)));
}

// Stable per-user tie-break (deep dive 3): spreads exposure among equals, same order for her every time.
function hash01(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
}

/** v2 numbers for one v1 result (r = scoreProductForNeed output). */
export function scoreV2(pp, r, needIds, userKey = '', signals = null, up = signals?.profile || null) {
  const isEffect = !NO_EFFECT_CATEGORIES.has(String(pp.category || '').toLowerCase());
  const grade = evidenceGrade(pp, r.needId);
  // Nov 6: products that do a simple job (a dark, quiet room) are judged on fit, like pads.
  const E = FIT_JUDGED_RULES.has(pp.health_need_relevance?.[r.needId]?.rule) ? 1 : evidenceFactorFor(pp.category, grade, pp);
  const needFit = strengthOf(pp, r.needId, r.relationship) * E;
  const focus = focusOf(pp, needIds);
  // Existing product-fit modifiers (flow capacity, UTI timing, life-stage design) carry over
  // as the ratio of v1 health to the plain relationship level.
  const base = { direct: 1, strong: 0.8, secondary: 0.55, adjacent: 0.3, weak: 0.1 }[r.relationship] || 1;
  const modifiers = Math.max(0.5, Math.min(1.1, (r.components?.health ?? base) / base));
  const signal = signals?.get(r.needId) || null;
  const weak = Boolean(signal?.weak);
  // Nov 16 (founder, chose "keep the %"): the % she sees never drops for helping more than one thing.
    const focusTerm = 1;
  const weakTerm = weak ? V2.weakFitFactor : 1;
  const health = Math.min(1, needFit * focusTerm * modifiers * weakTerm);
  const pref = Number.isFinite(r.outputs?.preferenceFit) ? r.outputs.preferenceFit : 1;
  // Her product history (v1 experience points, scaled to the cap). Before Oct 24
  // this read components.experience, a 0..1 index with a 0.6 "no history"
  // baseline, so every product got +0.03 and bad history could never push down.
  const experience = health > 0 ? experienceOf(r) : 0;
  // Product-level facts inside this need (capacity, material, price...).
  const pf = health > 0 && up ? productFactors(pp, r, up, { isEffect, grade }) : { parts: [], unknown: [], total: 0 };
  // Shown fit: compressed health + product facts + her history. Floors, bands
  // and the percent use it.
  const shownHealth = kneeOf(health);
  const fit = Math.max(0, Math.min(1, shownHealth + pf.total + experience));
  // Nov 10 (founder: rank products with more reviews and research higher): research is already in
  // the grade above; reviews add a small nudge, rating weighted by how many people rated it.
  const reviews = reviewNudge(pp);
  // Nov 16 (founder): between products that fit about the same, the one with more research for THIS
  // need ranks higher. Order only; the % shown doesn't change.
  const research = researchNudge(pp, r.needId);
  // Nov 16 (founder: "if a product helps two of the things you picked, it should rank higher, and say so"):
  // each other need of hers it also helps (relevance 0.55+) moves it up among close matches. Order only.
  const alsoHelps = Object.entries(pp.health_need_relevance || {}).filter(([id, e]) => id !== r.needId && needIds.has(id) && ((typeof e === 'number' ? e : e?.score) || 0) >= 0.55).length;
  // Her Shop and For you order rank it up (ecosystem.js tieBreakBonus). Her shelves keep their variety: among
  // equal matches there, a product made mainly for that need goes first, so one all-in-one product doesn't fill
  // most people's shelves (release gate: no product in more than 40% of ecosystems).
  const rankFocus = 1 - V2.focusWeight + V2.focusWeight * focus;
  const focusTie = 0.008 * (rankFocus - 1 + V2.focusWeight) / (V2.focusWeight || 1);
  const rankKey = (shownHealth + pf.total) * (1 - V2.prefWeight + V2.prefWeight * pref) + experience + reviews + research + focusTie + hash01(`${userKey}|${pp.product_id}`) * 0.001;
  const band = bandFor(fit, r.confidence ?? 1, { weak });
  // The breakdown (raised / lowered / unknown), from the same numbers: the
  // base parts telescope from "made for this need" to shownHealth, so
  // sum(parts) + experience is exactly the fit before clamping.
  const strength = strengthOf(pp, r.needId, r.relationship);
  const baseParts = health > 0 ? healthParts(pp, r, needIds, { strength, E, grade, isEffect, focusTerm, focus, modifiers, weakTerm, weakReason: signal?.reason || null }) : [];
  const expPart = experience ? [{ factor: 'history', kind: experience > 0 ? 'raised' : 'lowered', delta: round3(experience), text: experience > 0 ? 'You said this or something like it helped' : 'You said this or something like it did not help' }] : [];
  const parts = [...baseParts, ...pf.parts, ...expPart];
  const top = pf.parts.filter((x) => x.kind === 'raised' && x.reason).sort((a, b) => REASON_ORDER.indexOf(a.factor) - REASON_ORDER.indexOf(b.factor) || b.delta - a.delta)[0] || null;
  const reason = top?.reason || null;
  return { health: round3(health), fit: round3(fit), experience: round3(experience), needFit: round3(needFit), focus: round3(focus), grade, pref: round3(pref), rankKey: round3(rankKey), band, bandLabel: BAND_LABEL[band] || null, alsoHelps, needTier: signal?.tier || null, ...(weak ? { weakNeed: signal.reason } : {}), factorTotal: round3(pf.total), parts, unknown: pf.unknown, reason, reasonFactor: top?.factor || null };
}

/** Health fit as shown: unchanged under the knee, half as steep above it. */
export function kneeOf(health) {
  const h = Math.max(0, Math.min(1, Number(health) || 0));
  return h <= V2.knee ? h : V2.knee + (h - V2.knee) * V2.kneeSlope;
}

const FREE_WORDS = {
  latex: 'Latex-free', fragrance: 'Fragrance-free', dyes: 'Dye-free', parabens: 'Paraben-free', sulfates: 'Sulfate-free',
  phthalates: 'Phthalate-free', synthetic_materials: 'No synthetic materials', animal_derived: 'No animal-derived ingredients',
  added_sugar: 'No added sugar', artificial_sweeteners: 'No artificial sweeteners', adhesives: 'No adhesives', nickel: 'Nickel-free',
  essential_oils: 'No essential oils',
};
const ATTR_WORDS = {
  latex: 'latex', fragrance: 'fragrance', dyes: 'dyes', parabens: 'parabens', sulfates: 'sulfates', phthalates: 'phthalates',
  synthetic_materials: 'synthetic materials', animal_derived: 'animal-derived ingredients', added_sugar: 'added sugar',
  artificial_sweeteners: 'artificial sweeteners', adhesives: 'adhesives', nickel: 'nickel', essential_oils: 'essential oils',
};
// The reason line names the most specific product fact that raised the
// match (a measured capacity before a material, before price), not the
// biggest number: "reusable" is true of every cup, its mL is not.
const REASON_ORDER = ['capacity', 'material', 'reusable', 'evidence', 'values', 'price', 'fsaHsa'];
const FLOW_WORDS = { very_light: 'very light', light: 'light', moderate: 'moderate', heavy: 'heavy', very_heavy: 'very heavy' };
const ml = (n) => `${Math.round(n * 10) / 10} mL`;
const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
const orList = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}` : xs[0] || '');
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/** The base of the match, split into parts that add up to kneeOf(health). */
function healthParts(pp, r, needIds, x) {
  const phrase = needPhrase(r.needId) || 'this need';
  const steps = [
    { factor: 'need', value: 1 },
    { factor: 'strength', value: Math.min(1, x.strength) },
    { factor: 'evidence', value: Math.min(1, x.strength * x.E) },
    { factor: 'focus', value: Math.min(1, x.strength * x.E * x.focusTerm) },
    { factor: 'details', value: Math.min(1, x.strength * x.E * x.focusTerm * x.modifiers) },
    { factor: 'need_signal', value: Math.min(1, x.strength * x.E * x.focusTerm * x.modifiers * x.weakTerm) },
  ];
  const out = [{ factor: 'need', kind: 'raised', delta: round3(kneeOf(1)), text: x.strength >= 1 ? `Made for the ${phrase} you told ayna about` : `Matches the ${phrase} you told ayna about` }];
  for (let i = 1; i < steps.length; i += 1) {
    const delta = round3(kneeOf(steps[i].value) - kneeOf(steps[i - 1].value));
    if (!delta) continue;
    const kind = delta > 0 ? 'raised' : 'lowered';
    let text = '';
    if (steps[i].factor === 'strength') text = `A secondary option for your ${phrase}, not made mainly for it`;
    else if (steps[i].factor === 'evidence') text = `Evidence for your ${phrase}: ${({ A: 'strong research', B: 'some research', C: 'early research' })[x.grade] || `grade ${x.grade}`}`; // Nov 9 (founder): information, not caveats
    else if (steps[i].factor === 'focus') {
      const others = Object.entries(pp.health_need_relevance || {}).filter(([id, e]) => !needIds.has(id) && ((typeof e === 'number' ? e : e?.score) || 0) >= 0.55).length;
      // Founder, Nov 2: the old wording read as a penalty for helping more. It is a
      // ranking choice: products made mainly for her need come first, so one
      // all-in-one product doesn't fill everyone's ecosystem.
      text = others ? `Also made for ${others} other ${others === 1 ? 'thing' : 'things'}, so products made only for ${phrase} rank above it` : `Made for several things, so products made only for ${phrase} rank above it`;
    } else if (steps[i].factor === 'details') {
      if (delta > 0) text = r.contextUsed?.phrase ? `Designed for ${r.contextUsed.phrase}` : `Suits the details you gave about your ${phrase}`;
      else text = MENSTRUAL_PRODUCT_NEEDS.has(r.needId) && r.flowFit != null && r.flowFit < 1 ? 'Its absorbency is not the best fit for the flow you described' : `Less suited to the details you gave about your ${phrase}`;
    } else if (steps[i].factor === 'need_signal') text = x.weakReason === 'contradicts_life_stage' ? 'This need does not fit the life stage you shared' : 'A need you did not pick yourself';
    out.push({ factor: steps[i].factor, kind, delta, text });
  }
  return out;
}

/**
 * Product-level factors for one product and need. Returns the parts that
 * moved the fit (each { factor, kind, delta, text, reason? }), what ayna does
 * not know yet ({ factor, text }), and the total change.
 */
export function productFactors(pp, r, up, { isEffect = false, grade = null } = {}) {
  const W = FACTOR_WEIGHTS;
  const parts = [];
  const unknown = [];
  const add = (factor, delta, text, reason = null) => parts.push({ factor, kind: delta > 0 ? 'raised' : 'lowered', delta, text, ...(reason ? { reason } : {}) });
  const cat = String(pp.category || '').toLowerCase();
  const shopping = up.shopping || {};

  // Capacity vs her flow (cups, discs, period underwear).
  if (MENSTRUAL_PRODUCT_NEEDS.has(r.needId) && pp.menstrual && ['cup', 'disc', 'period-underwear'].includes(cat)) {
    const flow = up.physiology?.flow || null;
    const cap = pp.menstrual.capacity_ml;
    const sized = cap?.sizes?.filter((s) => s.label) || [];
    if (sized.length > 1 && cat !== 'period-underwear') unknown.push({ factor: 'size', text: `Which size fits you (${orList(sized.map((s) => s.label))})` });
    if (!flow || flow === 'varies') {
      unknown.push({ factor: 'capacity', text: 'Your usual flow, which decides how much it needs to hold' });
    } else if (['moderate', 'heavy', 'very_heavy'].includes(flow)) {
      if (!cap) unknown.push({ factor: 'capacity', text: 'How much it holds (not confirmed on the brand\u2019s own site yet)' });
      else {
        const top = cap.sizes.find((s) => s.ml === cap.max);
        const size = top?.label && cap.sizes.length > 1 ? ` (${top.label} size)` : '';
        const holds = `Holds up to ${ml(cap.max)}${size}`;
        const flowWord = FLOW_WORDS[flow];
        if (flow === 'moderate') {
          if (cap.max >= CAPACITY_ML.moderate) add('capacity', W.capacity.enough, `${holds}, for your moderate flow`, `${holds}, for your moderate flow`);
        } else if (cap.max >= CAPACITY_ML.roomy) add('capacity', W.capacity.roomy, `${holds}, for your ${flowWord} flow`, `${holds}, for your ${flowWord} flow`);
        else if (cap.max >= CAPACITY_ML.enough) {
          if (flow === 'heavy') add('capacity', W.capacity.enough, `${holds}, for your heavy flow`, `${holds}, for your heavy flow`);
          else add('capacity', W.capacity.midForVeryHeavy, `${holds}, a mid-size capacity for a very heavy flow`);
        } else add('capacity', W.capacity.small, `${holds}; you said your flow is ${flowWord}`);
      }
    }
  }

  // Material: free of what she is allergic to or wants left out.
  const attrs = new Set([...(up.safety?.allergies || []).map((a) => a.attr), ...(shopping.leaveOut || []).map((l) => l.attr)].filter((a) => a && FREE_WORDS[a]));
  if (attrs.size) {
    const free = [];
    const contains = [];
    for (const a of attrs) {
      const st = pp.safety?.[a];
      if (st === 'not_applicable') continue;
      if (st === 'no') free.push(a);
      else if (st === 'yes') contains.push(a);
      else unknown.push({ factor: 'material', text: `Whether it contains ${ATTR_WORDS[a]}` });
    }
    if (contains.length) add('material', W.material.contains, `Contains ${contains.map((a) => ATTR_WORDS[a]).join(' and ')}, which you want to avoid`);
    else if (free.length) {
      const words = free.slice(0, 2).map((a, i) => (i ? lowerFirst(FREE_WORDS[a]) : FREE_WORDS[a])).join(' and ');
      add('material', W.material.free, `${words}, which you asked for`, `${words}, which you asked for`);
    }
  }

  // Nov 9 (founder: "why are LOLA pads and Always pads the same match %"). Pads, tampons, liners and
  // period underwear sit against the vulva for hours, so what they are made of counts even when she
  // named no preference: added fragrance can irritate the vulva (MedlinePlus, vaginal itching: avoid
  // scented products), and organic cotton with no fragrance is what most people ask us for.
  // Unknown is neutral. Her own stated preferences (above and below) still decide when she gave them.
  const BODY_CONTACT = new Set(['pad', 'tampon', 'liner', 'panty-liner', 'period-underwear']);
  if (MENSTRUAL_PRODUCT_NEEDS.has(r.needId) && BODY_CONTACT.has(cat) && !attrs.has('fragrance')) {
    const fragranced = pp.safety?.fragrance === 'yes' || pp.values?.unscented === 'no';
    if (fragranced) add('material', W.material.fragranced, 'Has added scent, which can irritate the vulva');
    else if (pp.values?.organic === 'yes' && (pp.safety?.fragrance === 'no' || pp.values?.unscented === 'yes')) add('material', W.material.organicPlain, 'Organic cotton with no added scent');
  }

  // Price vs her budget (upfront price, US dollars).
  // Focus group, Nov 16 (Alyssa: "what I'd spend on tampons and pads is very different than on a supplement"):
  // her budget is for bigger buys, so everyday period basics are never scored against it.
  const EVERYDAY = new Set(['pad', 'tampon', 'liner', 'panty-liner']);
  const priceScored = shopping.budget && !shopping.priceNotImportant && !EVERYDAY.has(cat) && !(up.contradictions || []).some((c) => (c.affects || []).includes('price'));
  if (priceScored) {
    const price = pp.price || {};
    if (price.is_free) add('price', W.price.within, 'Free, fits your budget', 'Free, fits your budget');
    else if (price.amount == null || (price.currency && price.currency !== 'USD')) unknown.push({ factor: 'price', text: 'Its current price in US dollars' });
    else {
      const fit = budgetFit(price.amount, shopping.budget);
      if (price.amount <= shopping.budget.max) add('price', W.price.within, `${money(price.amount)} fits your budget`, `${money(price.amount)} fits your budget`);
      else if (fit >= 0.85) add('price', W.price.slightlyOver, `${money(price.amount)}, a little over your budget`);
      // Nov 9 (founder): the further over her budget, the lower it ranks. Just over: -0.05;
      // 3x her budget or more: -0.15. A $300 item on a $25 budget sinks; a $35 one barely moves.
      else {
        const times = price.amount / Math.max(1, shopping.budget.max);
        const pen = Math.round((W.price.over + Math.min(1, Math.max(0, (times - 1.15) / 1.85)) * (W.price.farOver - W.price.over)) * 100) / 100; // whole points, so the Why rows add up
        add('price', pen, times >= 2 ? `${money(price.amount)}, about ${Math.round(times)}x your budget` : `${money(price.amount)}, over your budget`);
      }
    }
  }

  // Reusable, and the other things she asked for.
  const asked = new Set((shopping.shouldBe || []).map((v) => v.id));
  if (asked.has('reusable')) {
    const v = pp.values?.reusable;
    if (v === 'yes' || pp.pricing?.reusable || pp.reusable_by_brand) add('reusable', W.reusable.yes, 'Reusable, like you asked', 'Reusable, like you asked');
    else if (v === 'no') add('reusable', W.reusable.no, 'Single use; you asked for reusable');
    else unknown.push({ factor: 'reusable', text: 'Whether it is reusable' });
  }
  let valueRaise = 0;
  const met = [];
  for (const id of asked) {
    if (id === 'reusable' || !VALUE_BY_ID[id]) continue;
    const v = pp.values?.[id];
    if (v === 'not_applicable') continue;
    const phrase = VALUE_BY_ID[id].phrase;
    if (v === 'yes') { if (valueRaise < W.values.max) { valueRaise = round3(valueRaise + W.values.each); met.push(phrase); } }
    else if (v === 'no') add('values', W.values.miss, `Not ${phrase}, which you asked for`);
    else unknown.push({ factor: 'values', text: `Whether it is ${phrase}` });
  }
  if (valueRaise) {
    const words = met.join(' and ');
    add('values', valueRaise, `${words.charAt(0).toUpperCase()}${words.slice(1)}, like you asked`, `${words.charAt(0).toUpperCase()}${words.slice(1)}, like you asked`);
  }

  // FSA / HSA, when she uses one.
  if (['fsa', 'hsa', 'both'].includes(shopping.fsaHsa)) {
    const acct = shopping.fsaHsa === 'both' ? 'FSA or HSA' : shopping.fsaHsa.toUpperCase();
    if (pp.fsa_hsa === 'yes') add('fsaHsa', W.fsaHsa.yes, `Eligible for your ${acct}`, `Eligible for your ${acct}`);
    else if (pp.fsa_hsa === 'no') add('fsaHsa', W.fsaHsa.no, `Not eligible for your ${acct}`);
    else unknown.push({ factor: 'fsaHsa', text: `Whether it is eligible for your ${acct}` });
  }

  // Evidence: only a clinician-reviewed A grade raises (draft grades only lower, in health).
  if (isEffect && grade === 'A' && CLINICIAN_REVIEWED.get(`${pp.product_id}|${r.needId}`)?.grade === 'A') {
    add('evidence', W.evidence.reviewedA, 'Clinician-reviewed evidence for this need', 'Clinician-reviewed evidence for this need');
  }

  const total = round3(parts.reduce((s, p) => s + p.delta, 0));
  return { parts, unknown, total };
}

/** The key that ties her v2 ecosystem order to one user (stable tie-break). */
export function userKeyOf(up) {
  return String(up.userKey || up.id || up.healthIntent.needs.map((n) => n.id).join(','));
}

/**
 * One v1 per-need result re-scored by v2: score (the shown percent) and tier
 * come from v2; v1Score keeps the old number for comparison. Safety, relevance,
 * explanations and every other field stay v1's (safety runs first).
 */
export function withV2Score(pp, r, needIds, userKey = '', signals = null, up = signals?.profile || null) {
  if (!r || !r.safety?.eligible || !(r.relevance > 0)) return { ...r, v1Score: r?.score ?? 0, score: 0, tier: 'browse', v2: null };
  const v2 = scoreV2(pp, r, needIds, userKey, signals, up);
  const score = v2Percent(v2);
  return { ...r, v1Score: r.score, score, tier: score > 0 ? BAND_TIER[v2.band] : 'browse', v2 };
}

/**
 * scoreProduct (score.js) with every need scored by v2. Same output shape,
 * so getProductMatchDetailsForProduct and every screen work unchanged.
 * @param {object} pp buildProductProfile() result
 */
export function scoreProductV2(pp, up) {
  const v1 = scoreProduct(pp, up);
  const needIds = new Set(up.healthIntent.needs.map((n) => n.id));
  const key = userKeyOf(up);
  const signals = needSignals(up);
  const needs = v1.needs
    .map((r) => withV2Score(pp, r, needIds, key, signals, up))
    .sort((a, b) => b.score - a.score || (b.v2?.rankKey ?? 0) - (a.v2?.rankKey ?? 0) || b.relevance - a.relevance);
  const best = needs.find((r) => r.relevance > 0) || null;
  return { ...v1, needs, best, engine: 'v2' };
}

function typeKey(pp, needId) {
  const cat = String(pp.category || '').toLowerCase();
  // Nov 9 (founder: "for cramps it gives me 3 heating pads"): heat and TENS are different kinds
  // even when the catalog files both under one category, so a shelf mixes them.
  const n = String(pp.name || '').toLowerCase();
  // Nov 10 (live cramps shelf: Elaris, Beurer and Pixie were three TENS units): the tags count too,
  // so a TENS unit whose name doesn't say "TENS" is still one.
  const tags = (pp.tags || []).map((t) => String(t).toLowerCase());
  if (/\btens\b|elaris|livia/.test(n) || tags.includes('tens')) return 'tens';
  // A plug-in heating pad and a stick-on heat patch or wrap are different kinds of help.
  if (/patch|heatwrap|wrap|thermacare|self-heating|air-activated/.test(n) && /heat|warm|thermacare/.test(n)) return 'heat:patch';
  if (/heat(ing)?\b|warm(ing)? pad/.test(n)) return 'heat:pad';
  return cat === 'supplement' || cat === 'menopause' ? `supplement:${needId}` : cat || 'other';
}
const round3 = (x) => Math.round(x * 1000) / 1000;
/** Rating above or below 4 stars, scaled by log10 of the number of ratings (unknown count counts as 10). Max about +/-0.03. */
/** Research on file for this need (product studies count most, then guidelines, then ingredient studies), capped small. */
export function researchNudge(pp, needId) {
  const c = pp?.passport?.claim_evidence?.[needId] || pp?.claim_evidence?.[needId] || null;
  if (!c) return 0;
  const n = (Number(c.product_specific) || 0) * 0.01 + (Number(c.guideline) || 0) * 0.006 + (Number(c.ingredient_level) || 0) * 0.003;
  return Math.min(0.03, n);
}

export function reviewNudge(pp) {
  const r = Number(pp?.rating);
  if (!Number.isFinite(r) || r <= 0) return 0;
  const n = Number(pp?.ratingCount) > 0 ? Number(pp.ratingCount) : 10;
  const weight = Math.min(1, Math.log10(n + 1) / 4); // 10 ratings ~0.26, 10,000 ~1
  return Math.max(-0.03, Math.min(0.03, (r - 4) * 0.03 * weight));
}

/**
 * v2 ecosystem: the same output shape as buildEcosystem (so every screen
 * works unchanged), with picks chosen by marginal coverage.
 */
export function buildEcosystemV2(up, products, options = {}) {
  // v1 still provides the per-need scaffolding (care bundles, held-back counts, empty reasons).
  // Picks per need: what she chose ("How many picks per area"), else 3.
  const perNeed = options.picksPerNeed ?? up.shopping?.picksPerNeed ?? V2.perNeed;
  const scaffold = buildEcosystem(up, products, { ...options, picksPerNeed: perNeed });
  const needs = up.healthIntent.needs;
  const needIds = new Set(needs.map((n) => n.id));
  // Health-data trends can strengthen a need she chose (never create one): see src/health/matchContext.js.
  const signals = needSignals(up);
  const baseWeight = (n, i) => (['legacy', 'inferred', 'life_stage'].includes(n.source) || signals.get(n.id)?.weak ? V2.needWeight.inferred : i === 0 ? V2.needWeight.first : V2.needWeight.picked);
  const weight = new Map(needs.map((n, i) => [n.id, Math.min(1, baseWeight(n, i) + (n.corroborated ? V2.corroborationBoost : 0))]));
  const userKey = userKeyOf(up);
  const isWeak = (needId) => Boolean(signals.get(needId)?.weak);
  const hasStrongNeed = needs.some((n) => !isWeak(n.id));
  const needCap = (needId) => (hasStrongNeed && isWeak(needId) ? Math.min(perNeed, V2.weakPerNeed) : perNeed);
  // History she can undo (forYou.js historyState): "Not relevant" for this
  // need, or tried without help, keeps a product off that shelf.
  const skipForHistory = (pp, needId) => NOT_RECOMMENDED_AGAIN.has(historyState(up, pp.product_id, needId));

  const priceRule = defaultPriceRule(up);
  // Optional decision trace (brand benchmark tooling): why a relevant product
  // never reached a shelf. Recording only: nothing below reads it, so passing
  // a trace never changes a pick, an order or a percent (v2.test.js checks).
  const trace = options.trace instanceof Map ? options.trace : null;
  const note = (pp, code, needId) => { if (trace && pp?.product_id && !trace.has(pp.product_id)) trace.set(pp.product_id, { code, needId: needId ?? null }); };
  const candidates = []; // { pp, results: Map(needId -> { r, v2 }) }
  const discoveryPool = []; // { pp, needId, x }: secondary fits under the shelf bar
  const seen = new Set();
  const profileById = new Map();
  for (const p of products || []) {
    const pp = buildProductProfile(p);
    if (!pp?.product_id || seen.has(pp.product_id)) continue;
    seen.add(pp.product_id);
    profileById.set(pp.product_id, pp);
    // Catalog eligibility (eligibility.js): accessories and listings that
    // failed validation are not recommendations.
    if (!isRecommendable(p, pp)) { if (needs.some((n) => pp.health_need_relevance?.[n.id])) note(pp, 'not_recommendable'); continue; }
    const relevant = needs.filter((n) => pp.health_need_relevance?.[n.id]);
    if (!relevant.length) continue;
    const safety = evaluateSafety(pp, up);
    if (!safety.eligible) { note(pp, 'safety'); continue; }
    const results = new Map();
    for (const n of relevant) {
      if (skipForHistory(pp, n.id)) { note(pp, 'history', n.id); continue; }
      const r = scoreProductForNeed(pp, up, n.id, { safety });
      if (!r.safety.eligible || r.filtered || r.restricted || !r.explainable) { note(pp, 'not_scored', n.id); continue; }
      // v1's ingested-product floors stay as a safety net (e.g. "PMS" in a name alone never qualifies).
      const q = qualificationForEcosystem(r, pp, 50);
      if (q.effectiveScore < q.floor) {
        // Below the shelf bar but a real, safe, secondary fit: kept only for "something different to try".
        if (q.effectiveScore >= V2.discoveryFloor) {
          const scored = withV2Score(pp, r, needIds, userKey, signals, up);
          if (scored.v2.fit >= V2.partialFloor) discoveryPool.push({ pp, needId: n.id, x: { r: scored, v2: scored.v2, partial: true } });
        }
        note(pp, 'below_shelf_bar', n.id);
        continue;
      }
      const scored = withV2Score(pp, r, needIds, userKey, signals, up);
      const { v2 } = scored;
      if (v2.fit < V2.partialFloor) { note(pp, 'below_fit_floor', n.id); continue; }
      results.set(n.id, { r: scored, v2, partial: v2.fit < V2.ecosystemFloor });
    }
    if (results.size) candidates.push({ pp, results });
  }
  // A partial fit (e.g. a secondary option with B-grade evidence) only counts
  // for a need where nothing clears the full bar, so she still sees the best
  // evidence-backed option instead of an empty shelf.
  const fullNeeds = new Set();
  for (const c of candidates) for (const [needId, x] of c.results) if (!x.partial) fullNeeds.add(needId);
  for (const c of candidates) for (const [needId, x] of [...c.results]) if (x.partial && fullNeeds.has(needId)) c.results.delete(needId);
  for (let i = candidates.length - 1; i >= 0; i -= 1) if (!candidates[i].results.size) { note(candidates[i].pp, 'partial_superseded'); candidates.splice(i, 1); }
  // Formats she picked (founder, Nov 4: "gummies only" must mean gummies): for each need where at
  // least one fitting product comes in a format she picked, products in other formats leave that
  // shelf. Apps, services and tests are not a format choice and stay. Where nothing comes in her
  // formats, the shelf keeps the other options (formatFallback) so it is never empty for that reason.
  const prefFormats = up.shopping?.formats?.noPreference ? [] : (up.shopping?.formats?.preferred || []);
  const formatExempt = (pp) => !(pp.formats || []).length || (pp.formats || []).some((f) => f === 'app_service' || f === 'test_kit');
  const inFormat = (pp) => (pp.formats || []).some((f) => prefFormats.includes(f));
  const formatFallbackNeeds = new Set();
  if (prefFormats.length) {
    for (const n of needs) {
      const any = candidates.some((c) => c.results.has(n.id) && !formatExempt(c.pp) && inFormat(c.pp));
      if (!any) { formatFallbackNeeds.add(n.id); continue; }
      // Nov 6 (founder: "always give at least 1-2 products in a format they didn't choose unless they
      // are totally against that format, we want product discovery"): the best-fitting product in
      // another format stays (one per need), unless she disliked that format or made her formats strict.
      const disliked = up.shopping?.formats?.disliked || [];
      const strict = (up.shopping?.formats?.strict || []).length > 0;
      const others = candidates.filter((c) => c.results.has(n.id) && !formatExempt(c.pp) && !inFormat(c.pp))
        .sort((a, b) => (b.results.get(n.id).v2?.fit || 0) - (a.results.get(n.id).v2?.fit || 0));
      const keep = strict ? null : others.find((c) => !(c.pp.formats || []).some((f) => disliked.includes(f)));
      for (const c of others) if (c !== keep) c.results.delete(n.id);
      if (keep) keep.discovery = true;
    }
    for (let i = candidates.length - 1; i >= 0; i -= 1) if (!candidates[i].results.size) { note(candidates[i].pp, 'format'); candidates.splice(i, 1); }
  }
  // No budget answer: nothing physical over the splurge ceiling (founder, Nov 4). Removed after the
  // partial-fit rule so a dropped splurge never lets a below-the-bar product in.
  if (priceRule) for (let i = candidates.length - 1; i >= 0; i -= 1) if (priceRule.overMax(candidates[i].pp)) { note(candidates[i].pp, 'over_budget'); candidates.splice(i, 1); }
  // Nov 14 (50-profile check: "Under $25" got an $89.99 heat pod as a cramp pick; only a skipped budget
  // had a cap). A budget she chose: nothing physical over twice her top price, and one pick per shelf
  // over her top price at most (below), the same shape as the skipped-budget rule.
  const chosenBudget = up.shopping?.budget && !up.shopping.priceNotImportant && !(up.contradictions || []).some((c) => (c.affects || []).includes('price')) && Number.isFinite(up.shopping.budget.max) ? up.shopping.budget : null;
  const isPhysical = (pp) => !(pp?.formats || []).includes('app_service');
  const overChosen = (pp, k = 1) => chosenBudget && isPhysical(pp) && Number.isFinite(pp?.price?.amount) && pp.price.amount > chosenBudget.max * k;
  if (chosenBudget) for (let i = candidates.length - 1; i >= 0; i -= 1) if (overChosen(candidates[i].pp, 2)) { note(candidates[i].pp, 'over_budget'); candidates.splice(i, 1); }
  // Selection pass: the last reason each remaining candidate was passed over (trace only).
  const skipped = trace ? new Map() : null;
  const skip = (c, code) => { if (skipped) skipped.set(c.pp.product_id, code); };

  const cover = new Map(needs.map((n) => [n.id, 0]));
  const chosen = [];
  const typesByNeed = new Map();
  const brandCount = new Map();
  let universal = 0;
  // She chose more picks per need than the default: honour it for every need
  // (12 slots cut a 5-per-need choice short at three needs). The stop rules
  // below still keep shelves short when nothing else fits.
  const slots = options.slots ?? (perNeed > V2.perNeed
    ? Math.max(3, needs.length * perNeed)
    : Math.min(V2.slots, Math.max(3, needs.length * perNeed)));
  // One option beats another: more value, and within V2.nearTie the curated
  // discovery value (forYou.js) and then the stable per-user rankKey.
  const beats = (a, b) => {
    if (!b) return true;
    if (Math.abs(a.value - b.value) > V2.nearTie) return a.value > b.value;
    if (Math.abs(a.disc - b.disc) > 1e-9) return a.disc > b.disc;
    if (Math.abs(a.value - b.value) > 1e-9) return a.value > b.value;
    return a.home.v2.rankKey > b.home.v2.rankKey;
  };
  while (chosen.length < slots) {
    let best = null; // best pick on coverage gain
    let wide = null; // best breadth pick, used once the gain is too small
    for (const c of candidates) {
      if (chosen.some((x) => x.pp.product_id === c.pp.product_id)) continue;
      const brand = c.pp.brand?.key;
      const trusted = brand && up.shopping?.trustedBrands?.some((t) => t.key === brand);
      if (brand && !trusted && (brandCount.get(brand) || 0) >= V2.maxPerBrand) { skip(c, 'brand_cap'); continue; }
      const isUniversal = UNIVERSAL_CATEGORIES.has(String(c.pp.category || '').toLowerCase())
        && Object.keys(c.pp.health_need_relevance || {}).length >= V2.universalNeedCount;
      if (isUniversal && universal >= V2.maxUniversal) { skip(c, 'universal_cap'); continue; }
      // Home need: where it fits best.
      let home = null;
      for (const [needId, x] of c.results) if (!home || x.v2.fit > home.v2.fit) home = { needId, ...x };
      if ((typesByNeed.get(home.needId) || new Set()).has(typeKey(c.pp, home.needId))) { skip(c, 'same_type'); continue; }
      const homeCount = chosen.filter((x) => x.home.needId === home.needId).length;
      if (homeCount >= needCap(home.needId)) { skip(c, 'shelf_full'); continue; }
      // No budget answer: one item over $25 per shelf, the rest $25 or less (founder, Nov 4).
      if (priceRule?.pricey(c.pp) && chosen.some((x) => x.home.needId === home.needId && priceRule.pricey(x.pp))) { skip(c, 'one_pricey'); continue; }
      if (overChosen(c.pp) && chosen.some((x) => x.home.needId === home.needId && overChosen(x.pp))) { skip(c, 'one_pricey'); continue; }
      skip(c, 'outscored');
      let gain = 0;
      for (const [needId, x] of c.results) {
        const before = cover.get(needId) || 0;
        gain += (weight.get(needId) || 0) * ((1 - (1 - before) * (1 - x.v2.fit)) - before);
      }
      const option = { c, home, value: gain * (1 - V2.prefWeight + V2.prefWeight * home.v2.pref), isUniversal, disc: discoveryValue(c.pp, options.commodityIds || null) };
      if (beats(option, best)) best = option;
      // Breadth (team direction 59): another type of good fit for a need with
      // fewer picks than she asked for. Never partial, never a weak need.
      if (!home.partial && home.v2.fit >= V2.breadthFloor && !isWeak(home.needId) && homeCount < perNeed && beats(option, wide)) wide = option;
    }
    if (best && best.value < V2.stopGain) best = wide;
    if (!best) break;
    take(best);
  }
  // Minimum fill: a need under min(minPerNeed, her picks) takes the best
  // remaining real fit of a type it does not have yet.
  const minFor = (needId) => Math.min(needCap(needId), perNeed, V2.minPerNeed);
  for (let guard = 0; guard < slots * 2 && chosen.length < Math.max(slots, needs.length * V2.minPerNeed); guard += 1) {
    let best = null;
    for (const c of candidates) {
      if (chosen.some((x) => x.pp.product_id === c.pp.product_id)) continue;
      const brand = c.pp.brand?.key;
      const trusted = brand && up.shopping?.trustedBrands?.some((t) => t.key === brand);
      if (brand && !trusted && (brandCount.get(brand) || 0) >= V2.maxPerBrand) continue;
      const isUniversal = UNIVERSAL_CATEGORIES.has(String(c.pp.category || '').toLowerCase())
        && Object.keys(c.pp.health_need_relevance || {}).length >= V2.universalNeedCount;
      if (isUniversal && universal >= V2.maxUniversal) continue;
      for (const [needId, x] of c.results) {
        if (x.partial || x.v2.fit < V2.ecosystemFloor || isWeak(needId)) continue;
        const have = chosen.filter((y) => y.home.needId === needId).length;
        if (have >= minFor(needId)) continue;
        if ((typesByNeed.get(needId) || new Set()).has(typeKey(c.pp, needId))) continue;
        const option = { c, home: { needId, ...x }, isUniversal, short: minFor(needId) - have };
        if (!best || option.short > best.short || (option.short === best.short && x.v2.rankKey > best.home.v2.rankKey)) best = option;
      }
    }
    if (!best) break;
    take(best);
  }
  // Repeat fill: a need still under her picks, with no new type left, may
  // take a second product of a type it has (V2.maxPerTypePerNeed), strong
  // fits only (fit >= strongFloor, never partial, never a weak need). A
  // different format, then a different brand, from what the shelf already
  // holds goes first, then the higher fit. Never lowers a bar and never
  // changes a percent.
  while (chosen.length < slots) {
    let best = null;
    for (const c of candidates) {
      if (chosen.some((x) => x.pp.product_id === c.pp.product_id)) continue;
      const brand = c.pp.brand?.key;
      const trusted = brand && up.shopping?.trustedBrands?.some((t) => t.key === brand);
      if (brand && !trusted && (brandCount.get(brand) || 0) >= V2.maxPerBrand) continue;
      const isUniversal = UNIVERSAL_CATEGORIES.has(String(c.pp.category || '').toLowerCase())
        && Object.keys(c.pp.health_need_relevance || {}).length >= V2.universalNeedCount;
      if (isUniversal && universal >= V2.maxUniversal) continue;
      let home = null;
      for (const [needId, x] of c.results) if (!home || x.v2.fit > home.v2.fit) home = { needId, ...x };
      // Nov 4 (founder: 3 to 5 per need by default; 50-profile run: acne showed only Differin while
      // patches, benzoyl peroxide and a salicylic cleanser all qualified). Until a shelf has
      // V2.minShelf picks, any full fit (never a partial, never a weak need) may fill it, a third
      // of a type is allowed, and a brand already on that shelf waits; past that, strong fits only.
      const homeHave = chosen.filter((x) => x.home.needId === home.needId);
      const filling = homeHave.length < V2.minShelf;
      if (home.partial || home.v2.fit < (filling ? V2.ecosystemFloor : V2.strongFloor) || isWeak(home.needId)) continue;
      if (homeHave.length >= needCap(home.needId)) continue;
      if (filling && brand && homeHave.some((x) => x.pp.brand?.key === brand)) continue;
      const tk = typeKey(c.pp, home.needId);
      const same = chosen.filter((x) => x.home.needId === home.needId && typeKey(x.pp, home.needId) === tk);
      // One heat product per shelf (founder, Nov 9 prep call: "one heating pad and then something
      // different"; earlier the same day: "always these and the ThermaCare").
      if (same.length >= (tk.startsWith('heat') ? 1 : filling ? V2.minShelf : V2.maxPerTypePerNeed)) continue;
      // Nov 10 (founder: "variety, discovery"): a second of a kind only when no new kind qualifies.
      if (same.length && newTypeLeft(home.needId)) continue;
      const fmt = (c.pp.formats || []).join();
      const varied = (same.every((x) => (x.pp.formats || []).join() !== fmt) ? 2 : 0) + (same.every((x) => x.pp.brand?.key !== brand) ? 1 : 0);
      const option = { c, home, isUniversal, varied };
      const better = !best || varied > best.varied || (varied === best.varied
        && (home.v2.fit > best.home.v2.fit + 1e-9 || (Math.abs(home.v2.fit - best.home.v2.fit) <= 1e-9 && home.v2.rankKey > best.home.v2.rankKey)));
      if (better) best = option;
    }
    if (!best) break;
    take(best);
  }
  // Something different to try (founder, Nov 10: "these are all machines, I want options of different
  // cool things"): each need she picked herself gets one more pick of a kind its shelf doesn't have,
  // when one is safe for her and fits at least partly. It shows as a partial match, never a strong one.
  for (const n of needs) {
    if (isWeak(n.id) || ['legacy', 'inferred', 'life_stage'].includes(n.source)) continue;
    const have = chosen.filter((x) => x.home.needId === n.id);
    // Never past the picks she asked for (one chosen means one shown).
    if (!have.length || have.length >= needCap(n.id)) continue;
    const types = typesByNeed.get(n.id) || new Set();
    let pick = null;
    const pool = [...candidates, ...discoveryPool.filter((d) => d.needId === n.id).map((d) => ({ pp: d.pp, results: new Map([[n.id, d.x]]) }))];
    for (const c of pool) {
      if (chosen.some((x) => x.pp.product_id === c.pp.product_id)) continue;
      const x = c.results.get(n.id);
      if (!x || types.has(typeKey(c.pp, n.id))) continue;
      if ((x.v2?.fit ?? 0) < V2.discoveryMinFit) continue;
      // Only something our research ties to this need (a primary or secondary use on file).
      const row = REVIEWED.get(`${c.pp.product_id}|${n.id}`);
      if (!row || !['primary', 'secondary'].includes(row.strength)) continue;
      const brand = c.pp.brand?.key;
      if (brand && have.some((y) => y.pp.brand?.key === brand)) continue;
      if (!pick || x.v2.fit > pick.home.v2.fit) pick = { c, home: { needId: n.id, ...x }, isUniversal: false, discovery: true };
    }
    if (pick) take(pick);
  }
  // Is there still a full-fit candidate of a kind this need doesn't have yet?
  function newTypeLeft(needId) {
    const have = typesByNeed.get(needId) || new Set();
    return candidates.some((c) => {
      if (chosen.some((x) => x.pp.product_id === c.pp.product_id)) return false;
      const x = c.results.get(needId);
      return x && !x.partial && x.v2.fit >= V2.ecosystemFloor && !have.has(typeKey(c.pp, needId));
    });
  }
  function take(pick) {
    chosen.push({ pp: pick.c.pp, home: pick.home, results: pick.c.results });
    for (const [needId, x] of pick.c.results) cover.set(needId, 1 - (1 - (cover.get(needId) || 0)) * (1 - x.v2.fit));
    const set = typesByNeed.get(pick.home.needId) || new Set();
    set.add(typeKey(pick.c.pp, pick.home.needId));
    typesByNeed.set(pick.home.needId, set);
    if (pick.c.pp.brand?.key) brandCount.set(pick.c.pp.brand.key, (brandCount.get(pick.c.pp.brand.key) || 0) + 1);
    if (pick.isUniversal) universal += 1;
  }

  if (trace) {
    const picked = new Set(chosen.map((x) => x.pp.product_id));
    for (const c of candidates) if (!picked.has(c.pp.product_id)) note(c.pp, skipped.get(c.pp.product_id) || 'outscored');
  }
  const shelves = scaffold.shelves.map((shelf) => {
    let homed = chosen.filter((x) => x.home.needId === shelf.needId);
    // Nov 16: picks are chosen for variety, but shown strongest first, so a higher % never sits below a lower one.
    homed = homed.map((x, i) => ({ x, i })).sort((a, b) => ((b.x.home.v2?.fit || 0) - (a.x.home.v2?.fit || 0)) || a.i - b.i).map(({ x }) => x);
    // A need already covered by a pick that lives on another shelf shows that
    // pick here too ("Also covers"), instead of looking empty.
    if (!homed.length) {
      homed = chosen.filter((x) => x.results.has(shelf.needId))
        .map((x) => ({ ...x, home: { needId: shelf.needId, ...x.results.get(shelf.needId) } }));
    }
    // Nothing evidence-graded fits this need: keep v1's safe picks (already
    // through every safety rule) rather than an empty shelf, minus anything
    // the research says does not fit this need. Labelled as partial fits.
    if (!homed.length && Array.isArray(shelf.picks) && shelf.picks.length) {
      // Fallbacks are candidates like any other (audit H): the central gate,
      // catalog eligibility and the partial floor all apply again here.
      const fallback = shelf.picks
        .filter((r) => { const row = REVIEWED.get(`${r.productId}|${shelf.needId}`); return !row || row.strength !== 'none'; })
        .filter((r) => { const pp = profileById.get(r.productId); return pp && !skipForHistory(pp, shelf.needId); })
        .filter((r) => {
          const pp = profileById.get(r.productId);
          const raw = (products || []).find((p) => p?.id === r.productId);
          if (!raw || !isRecommendable(raw, pp)) return false;
          const gate = recommendationEligibilityForUser(pp, up, { surface: 'ecosystem_fallback' });
          if (gate.decision !== 'eligible') return false;
          const scored = withV2Score(pp, r, needIds, userKey, signals, up);
          return (scored.v2?.fit ?? 0) >= V2.partialFloor;
        })
        .slice(0, V2.fallbackPerNeed)
        .map((r) => {
          // The shown percent is still v2's for this need (same number as the product page).
          const pp = profileById.get(r.productId);
          const scored = pp ? withV2Score(pp, r, needIds, userKey, signals, up) : { ...r, v1Score: r.score, score: 0, tier: 'browse', v2: null };
          return { ...scored, v2: { ...(scored.v2 || {}), band: 'partial', bandLabel: BAND_LABEL.partial || null, fallback: true }, alsoCovers: [] };
        });
      if (fallback.length) {
        return { ...shelf, picks: fallback, shortBy: Math.max(0, perNeed - fallback.length), coverage: round3(cover.get(shelf.needId) || 0), emptyReason: null, fallback: true };
      }
    }
    // Nov 9 (founder: three heating pads in a row): the best of each type leads, then the rest,
    // so the first cards she sees are different kinds of help. Same picks, same percents.
    const ranked = homed.sort((a, b) => b.home.v2.rankKey - a.home.v2.rankKey);
    const seenTypes = new Set();
    const leads = ranked.filter((x) => { const k = typeKey(x.pp, shelf.needId).split(':')[0]; if (seenTypes.has(k)) return false; seenTypes.add(k); return true; });
    const picks = [...leads, ...ranked.filter((x) => !leads.includes(x))]
      .map((x) => ({
        ...x.home.r,
        v2: x.home.v2,
        alsoCovers: [...x.results.entries()].filter(([n, y]) => n !== shelf.needId && !y.partial).map(([n]) => n),
      }));
    return {
      ...shelf,
      picks,
      shortBy: Math.max(0, perNeed - picks.length),
      coverage: round3(cover.get(shelf.needId) || 0),
      emptyReason: picks.length ? null : shelf.emptyReason || 'no_product_meets_quality_bar',
    };
  });
  // Nov 5 (founder): only real fits are recommended. A pick under 50% never sits on a shelf; the
  // product keeps its percent everywhere else (browse, search, its page).
  const MIN_PICK = 50;
  const firm = shelves.map((sh) => {
    const picks = (sh.picks || []).filter((p) => (p.score ?? 0) >= MIN_PICK);
    if (picks.length === (sh.picks || []).length) return sh;
    const phrase = String(sh.label || 'this').toLowerCase();
    return { ...sh, picks, shortBy: Math.max(0, perNeed - picks.length), fallback: false,
      ...(picks.length ? {} : { emptyReason: sh.restrictedCount ? 'needs_safety_details' : 'no_product_meets_quality_bar', quality: 'none', qualityNote: sh.restrictedCount ? sh.qualityNote : `Nothing for ${phrase} is backed well enough to recommend yet. You can still see every option in Shop.` }) };
  });
  const marked = prefFormats.length ? firm.map((sh) => (formatFallbackNeeds.has(sh.needId) ? { ...sh, formatFallback: true } : sh)) : firm;
  return { ...scaffold, shelves: marked, engine: 'v2', coverage: Object.fromEntries(cover) };
}
