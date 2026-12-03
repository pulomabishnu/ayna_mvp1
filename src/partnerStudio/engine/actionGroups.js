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
function nameMissing(a, cats, brand) {
  const m = /^info-(boundary-)?(.+)$/.exec(a.id);
  const c = m && (cats || []).find((x) => x.id === m[2]);
  if (!c) return a;
  const by = {};
  for (const s of c.skus || []) for (const [k, n] of Object.entries(s.missing || {})) by[k] = (by[k] || 0) + n;
  const codes = Object.keys(by).sort((x, y) => by[y] - by[x]);
  if (!codes.length) return a;
  const text = codes.map((k) => missingFact(k).toLowerCase()).join(' and ');
  const heldSkus = (c.skus || []).filter((s) => s.missing && Object.keys(s.missing).length);
  const strip = (n) => (brand && String(n).toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? String(n).slice(String(brand).length + 1) : n);
  const held = heldSkus.map((s) => s.name);
  const ayna = codes.every((k) => !brandCanFix(k));
  const where = heldSkus.length === 1 ? ` for ${strip(heldSkus[0].name)}` : heldSkus.length > 1 ? ` for ${heldSkus.length} products` : '';
  return {
    ...a,
    // The SKU and field to open in Update product information, so the action is one click from the fix.
    sku: heldSkus[0]?.sku || null,
    field: codes[0],
    title: ayna ? 'ayna review pending' : `Add ${text}${where}`,
    issue: `Needed to match shoppers with allergies, pregnancy or medicines.${held.length > 1 ? ` Products: ${held.map(strip).join(', ')}.` : ''} Open the product to add it, with the label or another source.`,
    action: ayna ? 'No action needed.' : 'Add it on the Products page.',
  };
}
export function groupActions(input, cats, brand) {
  const list = (input || []).map((a) => nameMissing(a, cats, brand));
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
  // ISO dates from the data feed read as "Oct 13, 2026" for brands.
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const nice = (t) => (typeof t === 'string' ? t.replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (m, y, mo, d) => (MON[Number(mo) - 1] ? `${MON[Number(mo) - 1]} ${Number(d)}, ${y}` : m)) : t);
  // Older snapshots carry engine wording; rewrite it in plain words until the next data run regenerates it.
  const plain = (t) => {
    if (typeof t !== 'string') return t;
    const sh = (n) => `${n} test ${Number(n) === 1 ? 'shopper' : 'shoppers'}`;
    return nice(t)
      .replace(/Add ingredient or materials details for rule-checked (.+?) scenarios/g, 'Add ingredients or materials so ayna can check $1 safety rules')
      .replace(/(\d+) simulated scenarios? include a configured product rule \(for example ([^)]+)\)\. The engine can’t check your product against the rule without this information\./g, (m, n, ex) => `${sh(n)} ${Number(n) === 1 ? 'has' : 'have'} a safety rule, for example ${ex}. ayna can’t check your product against it without this information.`)
      .replace(/Complete product information: (\d+) (.+?) scenarios? on hold/g, (m, n, cat) => `Add missing product information: ${sh(n)} on hold in ${cat}`)
      .replace(/In (\d+) of (\d+) simulated scenarios, the matching engine needed a product attribute it couldn’t find \(often ingredients or materials\)\./g, 'For $1 of $2 test shoppers, ayna’s matching needed a product fact it couldn’t find, usually ingredients or materials.')
      .replace(/Your products were eligible in (\d+) of (\d+) simulated scenarios and not selected in (\d+)\. This was the most common reason you can act on\./g, 'Your products matched $1 of $2 test shoppers and weren’t selected for $3. This is the most common reason you can act on.')
      .replace(/not selected in (\d+) (.+?) scenarios?\b/g, (m, n, cat) => `not selected for ${sh(n)} in ${cat}`)
      .replace(/(\d+) unselected scenarios/g, '$1 test shoppers not selected')
      .replace(/(\d+) of (\d+) simulated scenarios/g, '$1 of $2 test shoppers')
      .replace(/(\d+) simulated scenarios?\b/g, (m, n) => sh(n))
      .replace(/the scenario budget/g, 'the test shopper’s budget')
      .replace(/Same engine and competitors, price changed/g, 'Same matching and competitors, only the price changed');
  };
  return [...out.filter((a) => !isReview(a)), ...review].map((a) => ({ ...a, title: plain(a.title), issue: plain(a.issue), trace: plain(a.trace), action: plain(a.action), confidence: plain(a.confidence) }));
}
