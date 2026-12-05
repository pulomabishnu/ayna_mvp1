/* Answers to the suggested Ask ayna questions, computed from the dashboard's own
   aggregate numbers. Used when the AI isn't available, so the suggestions always work.
   Format matches the AI: a bold headline, short bullets, then "Do next:". */
import { compareSet } from './compare.js';
import { marketRollup } from './market.js';
import { groupActions } from './actionGroups.js';
import { missingFact } from './definitions.js';
import { brandQuality } from './listingQuality.js';

const pct = (v) => (v == null ? '–' : `${Math.round(v)}%`);
const short = (name, brand) => (String(name).toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? String(name).slice(String(brand).length + 1) : String(name));
const plural = (n, w) => `${n} ${n === 1 ? w : w.endsWith('y') ? `${w.slice(0, -1)}ies` : `${w}s`}`;
const fmt = (head, bullets, next) => [`**${head}**`, ...bullets.filter(Boolean).map((x) => `- ${x}`), next ? `Do next: ${next}` : null].filter(Boolean).join('\n');
const small = (n) => (n < 30 ? `Small numbers (${n} product views), so treat this as a direction, not a result.` : null);

function catAvgCtr(products, category) {
  const ps = products.filter((p) => !p.you && p.category === category);
  const o = ps.reduce((a, p) => a + p.opened, 0);
  return o ? Math.round((ps.reduce((a, p) => a + p.buy, 0) / o) * 1000) / 10 : null;
}

function activity(data, b) {
  const brand = b.brand || b.name;
  const x = compareSet(data.catalog, brand);
  return { brand, x, mine: x.mine.map((p) => ({ ...p, label: short(p.name, brand), catCtr: catAvgCtr(x.products, p.category) })) };
}

const ANSWERS = {
  'How am I doing this period?': (data, b) => {
    const { x } = activity(data, b);
    return fmt(`${x.tot.opened} product views and ${plural(x.tot.buy, 'click')} to retailer`, [
      x.avg.opened != null ? `Average competitor: ${x.avg.opened} product views. You are ${x.tot.opened >= x.avg.opened ? 'above' : 'below'} average.` : null,
      `Click-through rate ${pct(x.ctr)} vs ${pct(x.avg.ctr)} for other brands.`,
      x.rank ? `Rank #${x.rank} of ${x.activeBrands} brands with views.` : 'No product views yet.',
      small(x.tot.opened),
    ], x.ctr != null && x.avg.ctr != null && x.ctr < x.avg.ctr ? 'Views are strong; work on click-through (price, photos, description).' : 'Keep listings complete and current.');
  },
  'Who is beating me, and why?': (data, b) => {
    const { x, brand } = activity(data, b);
    const cats = new Set(x.mine.map((p) => p.category));
    const local = compareSet(data.catalog.filter((p) => cats.has(p.category)), brand);
    const ahead = local.brands.filter((r) => !r.you && r.opened > local.me.opened).slice(0, 3);
    const overall = x.brands.find((r) => r.opened > x.me.opened);
    if (!ahead.length) return fmt('No brand has more product views in your categories', [`You: ${local.me.opened} product views, ${pct(local.me.share)} of your categories.`, overall ? `Across all of ayna, ${overall.brand} has more (${overall.opened}).` : null], 'Protect the lead: keep facts current.');
    return fmt(`${ahead.length === 1 ? ahead[0].brand : `${ahead.length} brands`} ahead of you in your categories`, [
      ...ahead.map((r) => `${r.brand}: ${r.opened} product views from ${plural(r.products, 'product')}, ${pct(r.ctr)} click-through.`),
      `You: ${local.me.opened} product views from ${plural(local.me.products, 'product')}.`,
    ], 'Compare listings side by side on Competitors, Compare products.');
  },
  'What should I fix first?': (data, b) => {
    const a = groupActions(b.actions || [], b.categories, b.brand || b.name)[0];
    if (!a) return fmt('Nothing urgent to fix', ['No open actions.'], 'Keep facts current.');
    return fmt(a.title, [a.issue, a.affected ? `Affects ${a.affected} test shoppers.` : null], a.action);
  },
  'Which product should I push?': (data, b) => {
    const { mine } = activity(data, b);
    const best = mine.filter((p) => p.opened).sort((p, q) => (q.ctr ?? 0) - (p.ctr ?? 0) || q.opened - p.opened)[0];
    if (!best) return fmt('No product has views yet', [], 'Name the need each product is for in its listing.');
    return fmt(`${best.label}: best click-through rate`, [`${pct(best.ctr)} click-through from ${best.opened} product views (${plural(best.buy, 'click')}).`, best.catCtr != null ? `Category average: ${pct(best.catCtr)}.` : null, small(best.opened)], `Feature ${best.label} first; it turns views into clicks best.`);
  },
  // Listing questions: answered from the listing score, so they work with no shopper traffic.
  'Which listing should I fix first?': (data, b) => {
    const brand = b.brand || b.name;
    const r = brandQuality(data.catalog, brand).rows[0];
    if (!r) return fmt('No listings to score yet', [], null);
    const f = r.fixes[0];
    return fmt(`${short(r.name, brand)} (score ${r.score})`, [f ? `${f.text}: +${f.gain} points.` : 'Nothing missing.', f?.detail ? `Missing: ${f.detail}.` : null], f ? `${f.text} in Your products.` : null);
  },
  'What is holding back my lowest-scoring product?': (data, b) => {
    const brand = b.brand || b.name;
    const r = brandQuality(data.catalog, brand).rows[0];
    if (!r) return fmt('No listings to score yet', [], null);
    return fmt(`${short(r.name, brand)} scores ${r.score} of 100`, r.fixes.slice(0, 3).map((f) => `${f.text}${f.detail ? ` (${f.detail})` : ''}: +${f.gain}.`), r.fixes[0] ? `${r.fixes[0].text} first.` : null);
  },
  'Which safety facts are missing, and why do they matter?': (data, b) => {
    const brand = b.brand || b.name;
    const rows = brandQuality(data.catalog, brand).rows.filter((r) => r.fixes.some((f) => f.part === 'safety'));
    return fmt(rows.length ? `${plural(rows.length, 'product')} missing label facts` : 'No label facts missing', [...rows.slice(0, 4).map((r) => `${short(r.name, brand)}: ${r.fixes.find((f) => f.part === 'safety').detail}.`), rows.length ? 'Shoppers with these allergies or preferences are held back until each fact is confirmed.' : null], rows.length ? 'Mark each one as contains or free, using the label.' : null);
  },
  'How do my listings compare with my category?': (data, b) => {
    const q = brandQuality(data.catalog, b.brand || b.name);
    if (q.average == null) return fmt('No listings to score yet', [], null);
    const gap = q.categoryAverage == null ? null : q.average - q.categoryAverage;
    return fmt(`Your listings average ${q.average} of 100`, [q.categoryAverage != null ? `Your categories average ${q.categoryAverage}, so you are ${gap > 0 ? `${gap} above` : gap < 0 ? `${-gap} below` : 'level with'} them.` : null, `${q.rows.filter((r) => r.score < 70).length} of ${q.rows.length} listings are under 70.`], 'Start with the lowest score in Your products.');
  },
  'Which product has the best click-through rate, and why?': (data, b) => {
    const { mine } = activity(data, b);
    const rows = mine.filter((p) => p.opened).sort((p, q) => (q.ctr ?? 0) - (p.ctr ?? 0));
    if (!rows.length) return fmt('No product views yet', [], null);
    const [top] = rows;
    return fmt(`${top.label}: ${pct(top.ctr)} click-through`, [
      `${plural(top.buy, 'click')} from ${top.opened} product views.`,
      top.catCtr != null ? `Category average: ${pct(top.catCtr)}.` : null,
      ...rows.slice(1).map((p) => `${p.label}: ${pct(p.ctr)} (${p.buy} of ${p.opened}).`),
      'ayna doesn’t measure why a shopper clicks; compare price, photos and description with the others.',
      small(top.opened),
    ], null);
  },
  'Which products get views but no clicks?': (data, b) => {
    const { mine } = activity(data, b);
    const none = mine.filter((p) => p.opened && !p.buy);
    if (!none.length) return fmt('Every product with views has at least one click', mine.filter((p) => p.opened).map((p) => `${p.label}: ${p.buy} of ${p.opened}.`), null);
    return fmt(`${plural(none.length, 'product')} with views but no clicks`, none.map((p) => `${p.label}: ${p.opened} product views, 0 clicks.`), 'Check price, photos and the first lines of the description.');
  },
  'How do my products compare with the category average?': (data, b) => {
    const { mine } = activity(data, b);
    return fmt('Your products vs the category average', mine.map((p) => `${p.label}: ${pct(p.ctr)} click-through vs ${pct(p.catCtr)} category average (${p.opened} product views).`), null);
  },
  'What would move my click-through rate?': (data, b) => {
    const { mine } = activity(data, b);
    const low = mine.filter((p) => p.opened && p.catCtr != null && (p.ctr ?? 0) < p.catCtr).sort((p, q) => q.opened - p.opened)[0];
    if (!low) return fmt('Your products are at or above their category click-through', [], 'Keep listings current.');
    return fmt(`${low.label} has the most room`, [`${pct(low.ctr)} click-through vs ${pct(low.catCtr)} category average.`, `${low.opened} product views: the most traffic below average.`], `Review ${low.label}’s price, photos and description against products that get clicks.`);
  },
  'Which category should I grow in?': (data, b) => {
    const brand = b.brand || b.name;
    const mine = marketRollup(data.catalog, brand).filter((r) => r.mine && r.opened);
    if (!mine.length) return fmt('No category with views yet', [], null);
    const r = mine.sort((p, q) => (p.myShare || 0) - (q.myShare || 0))[0];
    return fmt(`${r.label}: ${pct(r.myShare)} of product views`, [`${r.opened} product views in the category across ${plural(r.brandCount, 'brand')}.`, r.leaders[0] ? `Most viewed: ${r.leaders[0].brand} (${r.leaders[0].opened}).` : null], 'Compare listings with the leader.');
  },
  'Who leads my categories and by how much?': (data, b) => {
    const brand = b.brand || b.name;
    const mine = marketRollup(data.catalog, brand).filter((r) => r.mine);
    return fmt('Leaders in your categories', mine.map((r) => { const l = r.leaders[0]; return l ? `${r.label}: ${l.brand}${l.brand === brand ? ' (you)' : ''}, ${l.opened} of ${r.opened} product views. You: ${r.myOpened}.` : `${r.label}: no views yet.`; }), null);
  },
  'Is there a category I should enter?': (data, b) => {
    const brand = b.brand || b.name;
    const all = marketRollup(data.catalog, brand).filter((r) => r.opened);
    const per = all.map((r) => r.perProduct).sort((p, q) => p - q);
    const med = per[Math.floor(per.length / 2)] || 0;
    const open = all.filter((r) => !r.mine && r.perProduct >= med && r.products >= 2).slice(0, 3);
    return fmt(open.length ? `${plural(open.length, 'category')} with above-median views per product` : 'No open category stands out', open.map((r) => `${r.label}: ${r.perProduct} views per product, ${plural(r.brandCount, 'brand')}.`), open.length ? 'One input for a product decision, not a forecast.' : null);
  },
  'How does my share compare with the average competitor?': (data, b) => {
    const brand = b.brand || b.name;
    const mine = marketRollup(data.catalog, brand).filter((r) => r.mine);
    return fmt('Your share of product views by category', mine.map((r) => `${r.label}: ${pct(r.myShare)} vs ${pct(r.brandCount > 1 && r.opened ? Math.round(((100 - (r.myShare || 0)) / (r.brandCount - 1)) * 10) / 10 : null)} for the average competitor.`), null);
  },
};

function simAnswers(b) {
  const c = (b.categories || [])[0];
  if (!c) return {};
  const f = c.funnel || {};
  const reasons = f.reasons || [];
  const brand = b.displayName || b.brand || b.name;
  const missing = {};
  for (const s of c.skus || []) for (const [k, n] of Object.entries(s.missing || {})) missing[k] = Math.max(missing[k] || 0, n);
  const missText = Object.keys(missing).map((k) => missingFact(k).toLowerCase()).join(' and ');
  const top3 = reasons.slice(0, 3).map((r) => `${r.label}: ${r.n} (${r.share}%).`);
  return {
    'What is the quickest fix?': () => (f.insufficient_info ? fmt(`Add ${missText || 'the missing safety fact'}`, [`${f.insufficient_info} test shoppers couldn’t be matched to your products because it’s missing.`, 'Needed to match shoppers with allergies, pregnancy or medicines.'], 'Add it on the Products page.') : fmt('No product is on hold', top3, null)),
    'Why is my match score too low?': () => { const r = reasons.find((x) => x.id === 'below_cutoff'); return fmt(r ? `Match score too low for ${r.n} test shoppers` : 'Match score isn’t a main reason', [r ? 'Another product matched the shopper’s answers more closely.' : null], r?.action || null); },
    'What are shelf variety rules?': () => fmt('Shelf variety rules', ['Each top 3 mixes brands and kinds of product, so one brand can’t fill every spot.', ...(reasons.find((x) => x.id === 'shelf_rules') ? [`Applied in ${reasons.find((x) => x.id === 'shelf_rules').n} of your misses.`] : [])], 'Nothing to fix.'),
    'Which product loses the most?': () => { const s = [...(c.skus || [])].sort((p, q) => q.eligible_lost - p.eligible_lost)[0]; return s ? fmt(`${short(s.name, brand)}: matched but not selected for ${s.eligible_lost} test shoppers`, Object.entries(s.reasons || {}).sort((p, q) => q[1] - p[1]).slice(0, 3).map(([k, n]) => `${(reasons.find((r) => r.id === k) || { label: k }).label}: ${n}.`), null) : null; },
    'Why am I not in more top 3s?': () => fmt(`Selected for ${f.placed} of ${f.eligible} eligible test shoppers`, top3, reasons.find((r) => r.action && !/^Nothing/.test(r.action))?.action || null),
    'Which shopper needs am I winning?': () => { const w = (c.byNeed || []).filter((n) => n.brandSlots).sort((p, q) => q.slotShare - p.slotShare); return fmt(w.length ? `Selected for ${plural(w.length, 'need')}` : 'Not selected for any need yet', w.map((n) => `${n.need}: ${pct(n.slotShare)} of spots.`), null); },
    'Would a lower price help?': () => { const sims = (b.simulations || []).filter((s) => s.change?.field === 'price'); return fmt(sims.some((s) => s.after.inclusion.num > s.before.inclusion.num) ? 'A lower price adds selections for some products' : 'A lower price doesn’t change selections', [...sims.map((s) => `${short(s.name, brand)} at ${String(s.changeLabel).split(' ')[0]}: ${s.before.inclusion.num} → ${s.after.inclusion.num} test shoppers.`), 'Simulated: same matching and test shoppers, only the price changes.'], null); },
    'Who gets picked when I don’t?': () => fmt('Most selected brands in your category', (c.field?.rows || []).filter((r) => !r.you).slice(0, 4).map((r) => `${r.label}: ${r.share}% of spots.`), null),
  };
}

/** Answer a suggested question from dashboard numbers, or null. */
export function quickAnswer(question, data, b) {
  const fn = ANSWERS[question] || simAnswers(b)[question];
  if (!fn) return null;
  try { return fn(data, b) || null; } catch { return null; }
}
