/**
 * Brand-diverse top lists (matching research pass, Nov 11).
 *
 * Research: Ziegler et al., "Improving Recommendation Lists Through Topic Diversification"
 * (WWW 2005, online study with 2,125 participants): re-ranking a top-N list toward variety
 * lowered precision and recall but raised how satisfied people said they were with the list,
 * up to a moderate amount of diversification (satisfaction peaked around a 0.4 diversification
 * factor for item-based filtering and fell at 0.9). https://archives.iw3c2.org/www2005/proceedings/docs/p22.pdf
 *
 * So a moderate rule: keep the order the matcher gave, but within the first `n` show one
 * product per brand before a brand's second product. Nothing is removed and #1 never moves.
 */
export function diversifyByBrand(products = [], n = 5) {
  const list = (products || []).filter(Boolean);
  if (list.length <= 1) return list;
  const key = (p) => String(p.brand || p.name || p.id || '').trim().toLowerCase();
  const seen = new Set();
  const first = [];
  const later = [];
  for (const p of list) {
    if (first.length < n && !seen.has(key(p))) { seen.add(key(p)); first.push(p); } else later.push(p);
  }
  return [...first, ...later];
}

/**
 * Top picks that aren't all the same kind of product (Dec 14, team screenshot: the top 3 were three heat
 * products). Same research as above, applied to product kind: greedy re-rank where the next pick is the best
 * one of a kind not shown yet, as long as it is within `maxGap` points of the best remaining pick. #1 never
 * moves, nothing is removed, and a much better match of a repeated kind still wins (fit beats variety).
 * items: [{ ...any, score: number }], kindOf(item) -> string.
 */
export function diversifyTop(items = [], kindOf, n = 3, maxGap = 12) {
  const rest = [...(items || [])].filter(Boolean);
  const out = [];
  const seen = new Set();
  while (out.length < n && rest.length) {
    const best = rest[0];
    let pick = best;
    if (out.length) {
      const fresh = rest.find((it) => !seen.has(kindOf(it)) && (best.score ?? 0) - (it.score ?? 0) <= maxGap);
      if (fresh) pick = fresh;
    }
    out.push(pick);
    seen.add(kindOf(pick));
    rest.splice(rest.indexOf(pick), 1);
  }
  return [...out, ...rest];
}

/** Product kind for variety: the mechanism (heat, TENS, supplement...). A heat patch and a heating pad are
 *  the same kind here, so the top 3 can't be three heat products when something else fits nearly as well. */
export function productKind(product, mech = '') {
  return mech || String(product?.category || product?.type || 'other').toLowerCase();
}
