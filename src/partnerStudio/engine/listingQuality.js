/* Listing quality: one 0-100 score per product with the parts that make it up and what to fix,
   modelled on Walmart's Listing Quality dashboard (content, offer, ratings) adapted to what ayna
   matches on. Built only from the listing ayna holds; it never judges whether a product works.
   Parts (weights sum to 100):
     Shopper information 35  summary, who it's for, ingredients, how to use, warnings, photo
     Safety facts        35  label facts confirmed, out of the facts that matter in the category
     Where to buy        15  price, buy link, 2+ stores
     Evidence            15  claim sources on the product page (research level)                 */
import { FACT_KEYS } from './intel.js';

const INFO = [
  ['summary', 'Product summary'], ['whoItsFor', 'Who it is for'], ['ingredients', 'Ingredients or materials'],
  ['howToUse', 'How to use'], ['warnings', 'Warnings'], ['image', 'Product photo'],
];
const EVIDENCE = { robust: 1, fair: 0.7, limited: 0.4, none: 0 };
export const PARTS = [
  { key: 'info', label: 'Shopper information', weight: 35 },
  { key: 'safety', label: 'Safety facts', weight: 35 },
  { key: 'buy', label: 'Where to buy', weight: 15 },
  { key: 'evidence', label: 'Evidence', weight: 15 },
];

const has = (f, k) => {
  const v = f?.[k];
  return Array.isArray(v) ? v.length > 0 : Boolean(v);
};

const known = (v) => v === 'yes' || v === 'no';

/** Label facts that matter in a category: those at least one product in it has confirmed (latex for pads, not for supplements). */
export function relevantFacts(catalog) {
  const out = new Map();
  for (const p of catalog || []) {
    const set = out.get(p.category) || new Set();
    for (const k of FACT_KEYS) if (known(p.safety?.[k])) set.add(k);
    out.set(p.category, set);
  }
  return out;
}

/** Score one product. Each part is 0-1; fixes say exactly what is missing, most points first. */
export function listingQuality(p, relevant = null) {
  const f = p?.facts || {};
  const missingInfo = INFO.filter(([k]) => !has(f, k)).map(([, l]) => l);
  const keys = relevant && relevant.size ? [...relevant] : FACT_KEYS;
  const facts = keys.filter((k) => known(p?.safety?.[k])).length;
  const missingFacts = keys.filter((k) => !known(p?.safety?.[k])).map((k) => k.replace(/_/g, ' '));
  const stores = (f.stores || []).length;
  const buyParts = [Boolean(f.price), Boolean(f.buyLink), stores >= 2];
  const level = p?.research?.level;
  const parts = {
    info: (INFO.length - missingInfo.length) / INFO.length,
    safety: facts / keys.length,
    buy: buyParts.filter(Boolean).length / buyParts.length,
    evidence: level ? EVIDENCE[level] ?? 0 : null,
  };
  // Products without claim research yet are scored on the other three parts, scaled to 100.
  const used = PARTS.filter((x) => parts[x.key] != null);
  const weight = used.reduce((n, x) => n + x.weight, 0);
  const score = Math.round(used.reduce((n, x) => n + parts[x.key] * x.weight, 0) * (100 / weight));
  const k = 100 / weight; // points scale up when a part is not scored yet
  const pts = (share, w) => Math.round(share * w * k);
  const fixes = [];
  if (missingFacts.length) fixes.push({ part: 'safety', gain: pts(missingFacts.length / keys.length, 35), text: `Confirm ${missingFacts.length === 1 ? missingFacts[0] : `${missingFacts.length} label facts`}`, detail: missingFacts.join(', ') });
  if (missingInfo.length) fixes.push({ part: 'info', gain: pts(missingInfo.length / INFO.length, 35), text: `Add ${missingInfo.length === 1 ? missingInfo[0].toLowerCase() : `${missingInfo.length} listing details`}`, detail: missingInfo.join(', ') });
  if (!f.price) fixes.push({ part: 'buy', gain: pts(1 / 3, 15), text: 'Add a price' });
  if (!f.buyLink) fixes.push({ part: 'buy', gain: pts(1 / 3, 15), text: 'Add a buy link' });
  if (stores < 2) fixes.push({ part: 'buy', gain: pts(1 / 3, 15), text: stores ? 'List a second store' : 'List where it is sold' });
  if (level && level !== 'robust') fixes.push({ part: 'evidence', gain: pts(1 - (EVIDENCE[level] ?? 0), 15), text: 'Cite a study of the product itself' });
  return { score, parts, fixes: fixes.sort((a, b) => b.gain - a.gain), researched: Boolean(level) };
}

export const qualityLabel = (s) => (s >= 85 ? 'Excellent' : s >= 70 ? 'Good' : s >= 50 ? 'Fair' : 'Needs work');

/** The brand's products scored, with each one's category average for comparison. */
export function brandQuality(catalog, brand) {
  const all = (catalog || []).filter((p) => !p.aggregate);
  const rel = relevantFacts(all);
  const byCat = new Map();
  for (const p of all) {
    const r = byCat.get(p.category) || [];
    r.push(listingQuality(p, rel.get(p.category)).score);
    byCat.set(p.category, r);
  }
  const avg = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
  const rows = all.filter((p) => p.brand === brand).map((p) => ({ id: p.id, name: p.name, category: p.category, ...listingQuality(p, rel.get(p.category)), categoryAvg: avg(byCat.get(p.category) || []) }));
  return { rows: rows.sort((a, b) => a.score - b.score), average: avg(rows.map((r) => r.score)), categoryAverage: avg(rows.map((r) => r.categoryAvg).filter((x) => x != null)) };
}
