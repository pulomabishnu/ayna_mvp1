/**
 * Brand intelligence: everything the Brand Studio pages show, computed from
 * the brand-scoped payload. Pure and deterministic, so the dashboard, the
 * report, the CSV export, the weekly digest and Ask ayna all agree.
 *
 * Sources, all real:
 * - catalog[].match     ayna's matching rules read against each listing (eligibility.js)
 * - catalog[].safety    label facts ayna holds (yes / no / unknown)
 * - catalog[].research  claim research from the product's own page (draft until reviewed)
 * - catalog[].facts     price, stores, which listing fields are filled
 * No simulated shoppers, no invented comparisons. Wording lives here, at the
 * source, so pages never rewrite engine text at display time.
 */
import { brandEligibility } from './eligibility.js';
import { ALLERGEN_BY_ID } from '../../matching/ontology.js';

const ALLERGEN_ATTR = Object.fromEntries(Object.entries(ALLERGEN_BY_ID).map(([id, a]) => [id, a.attr]));

/** Allergens and ingredients counted as "label facts" (yes or no answers). */
export const FACT_KEYS = ['fragrance', 'essential_oils', 'latex', 'dyes', 'preservatives', 'adhesives', 'nickel', 'parabens', 'sulfates', 'phthalates', 'synthetic_materials', 'animal_derived', 'hormones'];
const known = (v) => v === 'yes' || v === 'no';

export const shortName = (name, brand) => {
  const n = String(name || '');
  const b = String(brand || '');
  return b && n.toLowerCase().startsWith(`${b.toLowerCase()} `) ? n.slice(b.length + 1) : n;
};
const list = (xs, max = 3) => {
  const a = xs.filter(Boolean);
  if (a.length <= max) return a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '';
  return `${a.slice(0, max).join(', ')} and ${a.length - max} more`;
};
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const verb = (n, one, many) => (n === 1 ? one : many);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 2026-12-03 -> Dec 3, 2026 */
export const niceDate = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? `${MON[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}` : String(s || ''); };
const median = (xs) => { const v = xs.filter((x) => Number.isFinite(x)).sort((a, b) => a - b); if (!v.length) return null; const m = Math.floor(v.length / 2); return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };

/** How many of the label facts ayna holds a yes or no answer for. */
export function factCount(p) {
  const s = p?.safety || {};
  const keys = FACT_KEYS.filter((k) => k in s);
  return { known: keys.filter((k) => known(s[k])).length, total: FACT_KEYS.length };
}

/** The products most similar to one of yours: same category, other brands, nearest in price. */
export function closestProducts(product, catalog, n = 8) {
  const price = product?.facts?.price;
  return (catalog || [])
    .filter((p) => p.id !== product.id && p.brand !== product.brand && p.category === product.category)
    .map((p) => ({ p, d: price != null && p.facts?.price != null ? Math.abs(Math.log((p.facts.price + 1) / (price + 1))) : 9 }))
    .sort((a, b) => a.d - b.d || String(a.p.name).localeCompare(String(b.p.name)))
    .slice(0, n)
    .map(({ p }) => p);
}

/** Price position, fact coverage and store reach for one product against its category. */
export function positionOf(product, catalog) {
  const cat = (catalog || []).filter((p) => p.category === product.category);
  const prices = cat.map((p) => p.facts?.price).filter((x) => x != null);
  const med = median(prices);
  const peers = closestProducts(product, catalog);
  const mine = factCount(product).known;
  const peerFacts = peers.map((p) => factCount(p).known);
  const peerStores = peers.map((p) => (p.facts?.stores || []).length);
  const price = product.facts?.price ?? null;
  return {
    price,
    categoryMedian: med,
    categorySize: cat.length,
    pricePct: price != null && med ? Math.round(((price - med) / med) * 100) : null,
    facts: mine,
    factsRank: peerFacts.filter((x) => x > mine).length + 1,
    peerFactsMax: peerFacts.length ? Math.max(...peerFacts) : null,
    peerFactsMin: peerFacts.length ? Math.min(...peerFacts) : null,
    stores: (product.facts?.stores || []).length,
    peerStoresMax: peerStores.length ? Math.max(...peerStores) : null,
    peers,
  };
}

const LEVEL_RANK = { robust: 3, fair: 2, limited: 1, none: 0 };
export const LEVEL_LABEL = { robust: 'Robust', fair: 'Fair', limited: 'Limited', none: 'None' };

/** Claim documentation for the brand and the researched products in the same categories. */
export function evidenceSummary(own, catalog) {
  const researched = own.filter((p) => p.research);
  const sum = (k) => researched.reduce((n, p) => n + (p.research[k] || 0), 0);
  const cats = new Set(own.map((p) => p.category));
  const rivals = (catalog || []).filter((p) => p.research && !own.some((o) => o.id === p.id) && cats.has(p.category));
  return {
    researched: researched.length,
    products: own.length,
    claims: sum('claims'),
    productStudy: sum('productStudy'),
    ingredientStudy: sum('ingredientStudy'),
    unnamed: sum('unnamed'),
    none: sum('none'),
    review: researched.some((p) => p.research.review === 'reviewed') && researched.every((p) => p.research.review === 'reviewed') ? 'reviewed' : researched.length ? 'draft' : null,
    checked: researched.map((p) => p.research.checked).filter(Boolean).sort().pop() || null,
    rivals: rivals.map((p) => ({ id: p.id, name: p.name, brand: p.brand, category: p.category, ...p.research })),
    rivalsWithProductStudy: rivals.filter((p) => p.research.productStudy > 0)
      .map((p) => ({ id: p.id, name: p.name, brand: p.brand, ...p.research }))
      .sort((a, b) => b.productStudy / b.claims - a.productStudy / a.claims),
  };
}

/**
 * Ranked opportunities. Each answers: what we found, why it matters, what to
 * do, and what supports it. Severity order: fix (hides a product from the
 * shoppers it is made for), high (holds back some shoppers), evidence, look.
 */
export function opportunities({ own, brand, eligibility, evidence, catalog, asks = [] }) {
  const out = [];
  const name = (p) => shortName(p.name, brand);
  const byCode = Object.fromEntries((eligibility.groups || []).map((g) => [g.code, g]));
  const prodOf = (g) => g.products.map((x) => own.find((p) => p.id === x.id)).filter(Boolean);

  const recall = Object.keys(byCode).find((c) => c.startsWith('status_'));
  if (recall) {
    const ps = prodOf(byCode[recall]);
    out.push({ id: recall, severity: 'fix', products: ps.map((p) => p.id), meta: list(ps.map(name)), title: recall === 'status_recalled' ? 'A recall is on file for your product' : 'A product is listed as not for sale', found: byCode[recall].products[0].effect, why: 'ayna does not recommend a product with an open recall or no place to buy it.', todo: byCode[recall].fix, source: 'FDA recall records and your product links', action: { label: 'Review the listing', view: 'edit', sku: ps[0]?.id } });
  }

  const fv = byCode.fragrance_vulvar;
  if (fv) {
    const ps = prodOf(fv);
    const pageSaysNo = ps.filter((p) => (p.research?.conflicts || []).some((c) => c.attr === 'fragrance' && c.page === 'no'));
    const marketed = ps.some((p) => (p.match?.needs || []).some((n) => ['vaginal.dryness', 'vaginal.irritation', 'vaginal.odor', 'vaginal.discharge', 'pain.sexual'].includes(n.id)));
    out.push({
      id: 'fragrance_vulvar', severity: marketed ? 'fix' : 'high', products: ps.map((p) => p.id),
      meta: `${plural(ps.length, 'product')} · ${list(ps.map(name))}`,
      title: marketed ? `${ps.length === 1 ? 'A product is' : `${ps.length === 2 ? 'Two' : ps.length} products are`} hidden from the shoppers ${ps.length === 1 ? 'it is' : 'they are'} made for` : 'Fragrance keeps a product from shoppers with vulvar symptoms',
      found: pageSaysNo.length ? `ayna lists ${list(ps.map(name))} as containing fragrance. Your product ${pageSaysNo.length === 1 ? 'page says' : 'pages say'} no perfume or synthetic fragrance, but the ingredients include scented plant ingredients, such as floral waters or essential oils. ayna counts natural scents as fragrance.` : `ayna lists ${list(ps.map(name))} as containing fragrance.`,
      why: `Following ACOG advice to avoid scented products on irritated vulvar skin, ayna never shows fragranced intimate products to shoppers who report dryness, irritation, odor, discharge, yeast, BV or pain with sex.${marketed ? ' Those include the needs these products are marketed for.' : ''}`,
      todo: pageSaysNo.length ? 'If a product has no added scent at all, natural or synthetic, send the full ingredient list and ayna will review it. An unscented version would reach these shoppers.' : 'If there is no added fragrance, confirm it on the listing. A fragrance-free version would reach these shoppers.',
      source: `ayna safety rule, based on ACOG guidance${pageSaysNo.length ? ` · your product pages, read ${evidence.checked ? niceDate(evidence.checked) : 'recently'}` : ''}`,
      action: { label: 'Review fragrance', view: 'edit', sku: ps[0]?.id },
    });
  }

  for (const code of ['ingredient_list', 'interaction_info']) {
    const g = byCode[code];
    if (!g) continue;
    const ps = prodOf(g);
    out.push({ id: code, severity: code === 'ingredient_list' ? 'fix' : 'high', products: ps.map((p) => p.id), meta: `${plural(ps.length, 'product')} · ${list(ps.map(name))}`, title: code === 'ingredient_list' ? 'No ingredient list on file' : 'No medicine interaction information', found: `${list(ps.map(name))} ${ps.length === 1 ? 'has' : 'have'} ${code === 'ingredient_list' ? 'no ingredient list' : 'no interaction information'} on ayna.`, why: g.effect, todo: g.fix, source: 'ayna safety rules · your current listings on ayna', action: { label: 'Add it', view: 'edit', sku: ps[0]?.id } });
  }

  const al = byCode.allergen_unknown;
  if (al) {
    const ps = prodOf(al);
    const count = {};
    for (const p of ps) for (const s of p.match.sensitivities) if (s.effect === 'held') count[s.label] = (count[s.label] || 0) + 1;
    const top = Object.entries(count).sort((a, b) => b[1] - a[1]);
    const all = top.filter(([, n]) => n === own.length).map(([l]) => l.toLowerCase());
    const some = top.filter(([, n]) => n < own.length).map(([l, n]) => `${l.toLowerCase()} (${n} of ${own.length})`);
    out.push({
      id: 'allergen_unknown', severity: 'high', products: ps.map((p) => p.id),
      meta: ps.length === own.length ? `All ${plural(own.length, 'product')}` : plural(ps.length, 'product'),
      title: ps.length === own.length && own.length > 1 ? 'Allergy facts are missing on every product' : 'Allergy facts are missing',
      found: `${all.length ? `${own.length === 1 ? 'Your listing does not confirm' : 'No listing confirms'} ${list(all, 4)}.` : ''}${some.length ? ` ${all.length ? 'Also unconfirmed' : 'Unconfirmed'}: ${list(some, 4)}.` : ''}`.trim(),
      why: 'ayna treats an unknown allergen as unsafe. Shoppers who list that allergy do not see the product until it is confirmed.',
      todo: 'Mark each allergen as contains or free, using the label. About two minutes per product.',
      source: 'ayna allergy rules · your current listings on ayna',
      action: { label: 'Review allergens', view: 'matching' },
    });
  }

  if (evidence.researched) {
    const rival = evidence.rivalsWithProductStudy[0];
    const doc = evidence.unnamed;
    if (evidence.productStudy === 0 && evidence.claims > 0) {
      out.push({
        id: 'evidence_product_study', severity: 'evidence', products: own.filter((p) => p.research).map((p) => p.id),
        meta: `${plural(evidence.claims, 'claim')} on ${plural(evidence.researched, 'page')}`,
        title: 'No claim cites a study of your own products',
        found: `${evidence.ingredientStudy ? `${evidence.ingredientStudy} of your ${evidence.claims} claims cite published research on an ingredient. None cite a study of the finished product.` : `None of your ${evidence.claims} claims cite a study, of the product or of an ingredient.`}${doc ? ` ${plural(doc, 'claim')} ${verb(doc, 'refers', 'refer')} to doctors, studies or testing without naming them.` : ''}`,
        why: rival ? `Among researched products in your categories, ${rival.brand} cites a study of its own product for ${rival.productStudy} of ${rival.claims} claims. Shoppers comparing products can see that difference.` : 'Shoppers comparing products look for evidence tied to the product itself, not just its ingredients.',
        todo: 'Name the clinician or test behind unnamed claims, or send any product-level testing for review. Ingredient research stays credited as it is.',
        source: `Claim research from your product pages${evidence.checked ? `, read ${niceDate(evidence.checked)}` : ''} · ${evidence.review === 'reviewed' ? 'reviewed by ayna' : 'draft, not yet reviewed by ayna'}`,
        action: { label: 'Open Evidence & claims', view: 'evidence' },
      });
    } else if (doc > 0) {
      out.push({ id: 'evidence_unnamed', severity: 'evidence', products: own.filter((p) => p.research).map((p) => p.id), meta: plural(doc, 'claim'), title: 'Some claims point to sources the page never names', found: `${plural(doc, 'claim')} ${verb(doc, 'mentions', 'mention')} doctors, studies or testing without naming them.`, why: 'An unnamed source cannot be checked, so ayna counts it as undocumented.', todo: 'Name the source on the page, or send it for review.', source: 'Claim research from your product pages', action: { label: 'Open Evidence & claims', view: 'evidence' } });
    }
  }

  const nn = byCode.no_need;
  if (nn) {
    const ps = prodOf(nn);
    out.push({ id: 'no_need', severity: 'look', products: ps.map((p) => p.id), meta: `${plural(ps.length, 'product')} · ${list(ps.map(name))}`, title: `${ps.length === 1 ? 'A product is' : `${ps.length} products are`} not matched to a health need`, found: `ayna matches ${list(ps.map(name))} to no health need, so ${ps.length === 1 ? 'it only appears' : 'they only appear'} when shoppers browse.`, why: 'Products matched to a need can be recommended. Browsing-only products are not.', todo: 'Send a note on how each should be positioned. The ayna team reviews positioning by hand and never relaxes a safety rule.', source: 'ayna relevance rules · your current listings on ayna', action: { label: 'Send a note', view: 'edit', sku: ps[0]?.id } });
  }

  const pr = byCode.pregnancy_info;
  if (pr) {
    const ps = prodOf(pr);
    out.push({ id: 'pregnancy_info', severity: 'look', products: ps.map((p) => p.id), meta: plural(ps.length, 'product'), title: 'No pregnancy guidance on file', found: `${list(ps.map(name))} ${ps.length === 1 ? 'has' : 'have'} no pregnancy guidance on ayna.`, why: `Pregnant shoppers see ${ps.length === 1 ? 'it' : 'them'} without a pregnancy note, ranked with lower confidence.`, todo: 'If your label or safety review covers pregnancy, send it.', source: 'ayna safety rules · your current listings on ayna', action: { label: 'Add guidance', view: 'edit', sku: ps[0]?.id } });
  }

  const pf = byCode.preference_unknown;
  if (pf) {
    const ps = prodOf(pf);
    const attrs = {};
    for (const p of ps) for (const x of p.match.sensitivities) if (x.effect === 'lower') attrs[x.label.toLowerCase()] = (attrs[x.label.toLowerCase()] || 0) + 1;
    const names = Object.entries(attrs).sort((a, b) => b[1] - a[1]).map(([l]) => l);
    out.push({ id: 'preference_unknown', severity: 'look', products: ps.map((p) => p.id), meta: plural(ps.length, 'product'), title: 'Leave-out preferences are not confirmed', found: `${ps.length === own.length && own.length > 1 ? 'None of your products confirm' : `${plural(ps.length, 'product')} ${verb(ps.length, 'does', 'do')} not confirm`} whether ${ps.length === 1 ? 'it is' : 'they are'} free of ${list(names, 4)}.`, why: 'Shoppers who ask to leave these out see your products ranked lower, never labeled free of them.', todo: 'Say "free of" on the listing where it is true.', source: 'ayna leave-out rules · your current listings on ayna', action: { label: 'Review ingredients', view: 'matching' } });
  }

  const singleStore = own.length && own.every((p) => (p.facts?.stores || []).length <= 1);
  if (singleStore) {
    const peers = [...new Map(own.flatMap((p) => closestProducts(p, catalog)).map((p) => [p.id, p])).values()];
    const multi = peers.filter((p) => (p.facts?.stores || []).length > 1).length;
    if (peers.length && multi / peers.length >= 0.4) out.push({ id: 'stores', severity: 'look', products: own.map((p) => p.id), meta: 'All products', title: 'Every product sells in one place', found: `Each of your products links to a single store. ${multi} of the ${peers.length} most similar products sell in more than one.`, why: 'Shoppers ayna sends must check out on your site. A familiar second store can make that easier.', todo: 'If you sell elsewhere, add the store links to your listings.', source: 'Store links on ayna listings', action: { label: 'Add stores', view: 'edit', sku: own[0]?.id } });
  }

  // Allergy words shoppers typed that ayna did not know, reviewed by the ayna team, typed by enough people.
  const askRows = (asks || []).filter((a) => (a.kind || 'allergy') === 'allergy').map((a) => {
    const attr = a.status === 'mapped' ? ALLERGEN_ATTR[a.mappedTo] : null;
    const ps = attr ? own.filter((p) => !['yes', 'no'].includes(p.safety?.[attr])) : own;
    return { ...a, attr, ps };
  }).filter((a) => a.ps.length);
  if (askRows.length) {
    const ps = [...new Map(askRows.flatMap((a) => a.ps).map((p) => [p.id, p])).values()];
    const words = askRows.map((a) => `${a.term} (${a.people} shoppers)`);
    out.push({ id: 'shopper_allergy_asks', severity: askRows.some((a) => a.attr) ? 'high' : 'look', products: ps.map((p) => p.id), meta: plural(ps.length, 'product'), title: `Shoppers avoid ${list(askRows.map((a) => a.term), 3)}, and your listings do not say`, found: `In the last 90 days, shoppers typed allergies ayna had no answer for: ${list(words, 4)}. ${list(ps.map(name))} ${ps.length === 1 ? 'does' : 'do'} not say whether ${ps.length === 1 ? 'it contains' : 'they contain'} ${askRows.length === 1 ? 'it' : 'them'}.`, why: askRows.some((a) => a.attr) ? 'Some of these now map to an allergy rule, so products that do not confirm are held back for those shoppers.' : 'These shoppers see a "check the label" note on your products until you confirm.', todo: 'Check your labels and mark each one as contains or free on Your products.', source: 'Words shoppers typed in the ayna quiz, counted without names and reviewed by the ayna team', action: { label: 'Confirm on listings', view: 'edit', sku: ps[0]?.id } });
  }

  // Medicines shoppers typed that ayna's list did not know, reviewed by the ayna team.
  const medAsks = (asks || []).filter((a) => a.kind === 'medication');
  const needMeds = own.filter((p) => (p.match?.issues || []).some((i) => i.code === 'interaction_info') || (p.match?.questions || []).some((q) => q.code === 'medications'));
  if (medAsks.length && needMeds.length) {
    const words = medAsks.map((a) => `${a.label} (${a.people} shoppers)`);
    out.push({ id: 'shopper_medication_asks', severity: 'look', products: needMeds.map((p) => p.id), meta: plural(needMeds.length, 'product'), title: `Shoppers take ${list(medAsks.map((a) => a.label), 3)} and want to know about interactions`, found: `In the last 90 days, shoppers named medicines ayna is still learning: ${list(words, 4)}. ${list(needMeds.map(name))} ${needMeds.length === 1 ? 'is' : 'are'} only recommended once ayna can check ${needMeds.length === 1 ? 'it' : 'them'} against what a shopper takes.`, why: 'Swallowed and systemic products are held back for shoppers on medicines until interactions are known.', todo: 'If you have interaction guidance from a pharmacist or your label for these medicines, send it on Your products.', source: 'Medicines shoppers typed in the ayna quiz, counted without names and reviewed by the ayna team', action: { label: 'Send interaction info', view: 'edit', sku: needMeds[0]?.id } });
  }

  const rank = { fix: 0, high: 1, evidence: 2, look: 3 };
  return out.sort((a, b) => rank[a.severity] - rank[b.severity] || b.products.length - a.products.length);
}

const money = (n) => (n == null ? '–' : `$${Number(n).toFixed(n % 1 ? 2 : 0)}`);

/** Plain-language strengths and gaps for one product against its closest products. Never calls a competitor worse. */
export function competitorTakeaways(product, pos, brand) {
  const out = [];
  const nm = shortName(product.name, brand);
  if (pos.peers.length && pos.facts >= pos.peerFactsMax && pos.facts > 0) out.push({ kind: 'Strength', text: `${nm} confirms ${pos.facts} of ${FACT_KEYS.length} label facts, as many as any of the ${pos.peers.length} closest products (they confirm ${pos.peerFactsMin} to ${pos.peerFactsMax}). Shoppers with sensitivities rely on these facts.` });
  else if (pos.peers.length && pos.facts < pos.peerFactsMax) out.push({ kind: 'Gap', text: `${nm} confirms ${pos.facts} of ${FACT_KEYS.length} label facts. The best documented similar product confirms ${pos.peerFactsMax}. Each confirmed fact can only widen who sees it.` });
  const docPeers = pos.peers.filter((p) => p.research && p.research.productStudy > 0);
  if (product.research && product.research.productStudy === 0 && docPeers.length) out.push({ kind: 'Gap', text: `${docPeers.map((p) => p.brand).filter((b, i, a) => a.indexOf(b) === i).slice(0, 2).join(' and ')} cite a study of their own product for some claims. ${nm} cites ${product.research.ingredientStudy ? 'ingredient research only' : 'no research'}.` });
  if (pos.stores <= 1 && pos.peerStoresMax > 1) out.push({ kind: 'Reach', text: `${nm} links to ${pos.stores ? 'one store' : 'no store'}. Similar products sell in up to ${pos.peerStoresMax}. More places to buy gives shoppers ayna sends a familiar checkout.` });
  if (pos.pricePct != null && Math.abs(pos.pricePct) >= 25) out.push({ kind: 'Price', text: `${money(pos.price)} is ${Math.abs(pos.pricePct)}% ${pos.pricePct > 0 ? 'above' : 'below'} the ${String(product.category).replace(/-/g, ' ')} median of ${money(pos.categoryMedian)}. ${pos.pricePct > 0 ? 'Shoppers comparing will look for what the difference buys: size, documentation or ingredients.' : 'Price is a clear advantage when shoppers compare.'}` });
  return out;
}

export const SEVERITY_LABEL = { fix: 'Fix first', high: 'High', evidence: 'Evidence', look: 'Worth a look' };

/** One call that every page uses. */
export function brandIntel(data, brand) {
  const catalog = data?.catalog || [];
  const own = catalog.filter((p) => p.brand === brand);
  const eligibility = brandEligibility(own);
  const evidence = evidenceSummary(own, catalog);
  const conflicts = own.flatMap((p) => (p.research?.conflicts || []).map((c) => ({ ...c, id: p.id, name: p.name })));
  const ops = opportunities({ own, brand, eligibility, evidence, catalog, asks: data?.allergyAsks || [] });
  return {
    brand,
    own,
    eligibility,
    evidence,
    conflicts,
    opportunities: ops,
    headline: {
      fullReach: eligibility.eligible,
      products: own.length,
      claims: evidence.claims,
      productStudy: evidence.productStudy,
      ingredientStudy: evidence.ingredientStudy,
      conflicts: conflicts.length,
    },
  };
}
