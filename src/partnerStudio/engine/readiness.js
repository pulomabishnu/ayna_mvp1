/* Product readiness for ayna's matching engine: which listing facts are on file
   and which ones the engine was missing in the simulation. Pure. */

import { missingFact } from './definitions.js';

/** A product is scored only when ayna could run at least this many checks (price alone isn't a readiness score). */
export const MIN_CHECKS = 3;

/** Short gap names for tables, summaries and the brief. */
export const GAP_NAME = { price: 'Price missing', materials: 'Ingredients missing', instructions: 'Instructions missing', fresh: 'Facts due for re-check', engine: 'Safety facts missing', need: 'No shopper need' };
export const CHECKS = [
  { key: 'price', short: 'Price', label: 'Price on file', fix: 'Send the current price and pack size.' },
  { key: 'materials', short: 'Ingredients', label: 'Ingredients or materials listed', fix: 'Send the full ingredient or materials list from the label.' },
  { key: 'instructions', short: 'Instructions', label: 'Use instructions', fix: 'Send the use instructions from the label or your site.' },
  { key: 'fresh', short: 'Confirmed recently', label: 'Facts confirmed against your product page within ayna’s review window', fix: 'Confirm nothing has changed, or send the changes, in Update product information.' },
  { key: 'engine', short: 'Safety facts', label: 'Every safety fact matching needs (for example allergen information)', fix: 'Send the missing safety facts.' },
  { key: 'need', short: 'Matched to a need', label: 'Listed for at least one shopper need', fix: 'Tell ayna which need the product is made for so it can be matched.' },
];

/**
 * @param {object} b brand rollup (skus, competitors, categories)
 * @param {object[]} [catalog] the catalog; its listing facts win over the review card, so Readiness,
 *   Listing fields and Update product information agree on what is on file.
 * @returns {{ products: object[], score: number|null, gaps: object[] }}
 */
export function readinessFor(b, catalog) {
  const facts = Object.fromEntries((catalog || []).filter((p) => p.facts).map((p) => [p.id, p.facts]));
  const cards = Object.fromEntries((b?.competitors || []).map((c) => [c.sku, c]));
  const engine = {};
  for (const c of b?.categories || []) for (const s of c.skus || []) {
    const e = engine[s.sku] || { missing: 0, inScope: 0, fields: {} };
    e.missing += s.insufficient_info || 0;
    for (const [f, n] of Object.entries(s.missing || {})) e.fields[f] = (e.fields[f] || 0) + n;
    e.inScope += (s.selected || 0) + (s.eligible_lost || 0) + (s.insufficient_info || 0) + (s.excluded || 0);
    engine[s.sku] = e;
  }
  const products = (b?.skus || []).map((s) => {
    const card = cards[s.id];
    const eng = engine[s.id];
    const checks = {
      price: s.price != null || card?.price != null,
      materials: typeof facts[s.id]?.ingredients === 'boolean' ? facts[s.id].ingredients : card ? card.materials === 'complete' : null,
      instructions: typeof facts[s.id]?.howToUse === 'boolean' ? facts[s.id].howToUse : card ? card.instructions === 'present' : null,
      fresh: card ? card.freshness === 'current' : null,
      engine: eng ? eng.missing === 0 : null,
      need: s.inScope ? Boolean(eng && eng.inScope > 0) : null,
    };
    const known = Object.values(checks).filter((v) => v != null);
    const passed = known.filter(Boolean).length;
    return {
      id: s.id,
      name: s.name,
      price: s.price ?? card?.price ?? null,
      completeness: card?.completeness ?? null,
      regulatory: card?.regulatory || null,
      lastVerified: card?.lastVerified || null,
      inScope: Boolean(s.inScope),
      scopeNote: s.scopeNote || null,
      checks,
      missingFields: Object.keys(eng?.fields || {}),
      passed,
      checked: known.length,
      partial: known.length < MIN_CHECKS,
      score: known.length >= MIN_CHECKS ? Math.round((passed / known.length) * 100) : null,
    };
  });
  const gaps = CHECKS.map((c) => {
    const hit = products.filter((p) => p.checks[c.key] === false);
    const fields = c.key === 'engine' ? [...new Set(hit.flatMap((p) => p.missingFields))] : [];
    const fix = fields.length ? `Send ${fields.map((f) => missingFact(f).toLowerCase()).join(' and ')}.` : c.fix;
    return { ...c, fix, fields, products: hit.map((p) => p.name) };
  }).filter((g) => g.products.length);
  const scored = products.filter((p) => p.score != null);
  const score = scored.length ? Math.round(scored.reduce((a, p) => a + p.score, 0) / scored.length) : null;
  return { products, score, gaps };
}
