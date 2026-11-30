/* Merge per-product duplicates (one review or freshness card per product) into one card.
   Claim-review cards are left out: claim benchmarking isn't part of the Basic plan. */
import { missingFact, brandCanFix } from './definitions.js';
const OUT_OF_PLAN = ['review', 'flags'];
const GROUPS = {
  'clin-': (n, names) => ({ tier: 'info', title: `ayna is reviewing ${n} products`, issue: `No action needed. Products: ${names}.`, action: 'Optional: send product documentation to speed it up.', effort: 'none', trace: 'Product passport review record', confidence: 'Open review' }),
  'stale-': (n, names) => ({ tier: 'documentation', title: `Facts on ${n} products are past their review date`, issue: `Products: ${names}.`, action: 'Confirm current prices and facts so ayna matches you on what you sell today.', effort: 'S', trace: 'Product passport freshness', confidence: 'Seen directly' }),
  'fix-': (n, names) => ({ tier: 'safety', title: `Confirm the facts ayna flagged on ${n} products`, issue: `Products: ${names}.`, action: 'Send the official source for each corrected fact.', effort: 'S', trace: 'Product passport check', confidence: 'Draft, AI-assisted check' }),
};
const nameOf = (a) => a.title.replace(/^.* on /, '').replace(/ are .*$/, '');

/* Name the missing fact on "on hold" actions (the snapshot text says "product information"). */
function nameMissing(a, cats) {
  const m = /^info-(boundary-)?(.+)$/.exec(a.id);
  const c = m && (cats || []).find((x) => x.id === m[2]);
  if (!c) return a;
  const by = {};
  for (const s of c.skus || []) for (const [k, n] of Object.entries(s.missing || {})) by[k] = (by[k] || 0) + n;
  const codes = Object.keys(by).sort((x, y) => by[y] - by[x]);
  if (!codes.length) return a;
  const text = codes.map((k) => missingFact(k).toLowerCase()).join(' and ');
  const held = (c.skus || []).filter((s) => s.missing && Object.keys(s.missing).length).map((s) => s.name);
  const ayna = codes.every((k) => !brandCanFix(k));
  return {
    ...a,
    title: ayna ? 'ayna review pending' : `Add ${text}`,
    issue: `Required to match shoppers with allergies, pregnancy or medicines.${held.length ? ` Products: ${held.join(', ')}.` : ''}`,
    action: ayna ? 'No action needed.' : `Add it in Edit product information.`,
  };
}
export function groupActions(input, cats) {
  const list = (input || []).map((a) => nameMissing(a, cats));
  const out = [];
  const seen = {};
  for (const a of list) {
    if (OUT_OF_PLAN.some((k) => a.id === k || a.id.startsWith(`${k}-`))) continue;
    const pre = Object.keys(GROUPS).find((g) => a.id.startsWith(g));
    const same = pre ? list.filter((x) => x.id.startsWith(pre)) : [];
    if (!pre || same.length < 2) { out.push(a); continue; }
    if (seen[pre]) continue;
    seen[pre] = true;
    out.push({ id: `group-${pre.slice(0, -1)}`, affected: null, ...GROUPS[pre](same.length, same.map(nameOf).join(', ')) });
  }
  // ayna's own open reviews go last: they need nothing from the brand.
  const isReview = (a) => /^(group-)?clin/.test(a.id);
  const review = out.filter(isReview).map((a) => (a.id.startsWith('group-') ? a : { ...a, tier: 'info', effort: 'none', title: `ayna is reviewing ${nameOf(a)}`, issue: 'No action needed.', action: 'Optional: send product documentation to speed it up.' }));
  return [...out.filter((a) => !isReview(a)), ...review];
}
