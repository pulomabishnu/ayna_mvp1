import { useEffect, useMemo, useState } from 'react';
import { withResearch } from './products';

/* The gap-filling research (productResearch.js, about 700KB) is only needed on
   a product page, so it loads there on demand instead of with the site. It is
   page reading only: matching and scores never see it. */
/** Later layers only add fields an earlier layer doesn't have for that product. */
export function mergeResearchLayers(...layers) {
  const out = {};
  for (const layer of layers) {
    for (const [id, entry] of Object.entries(layer || {})) {
      const base = out[id] || {};
      const add = Object.fromEntries(Object.entries(entry || {}).filter(([k]) => base[k] == null));
      out[id] = { ...base, ...add };
    }
  }
  return out;
}

let pending = null;
let loaded = null;
export function loadResearch() {
  if (loaded) return Promise.resolve(loaded);
  if (!pending) {
    pending = Promise.all([import('./productResearch.js'), import('./productResearchNov16.js')])
      .then(([m, n]) => { loaded = mergeResearchLayers(m.PRODUCT_RESEARCH || {}, n.PRODUCT_RESEARCH_NOV16 || {}); return loaded; })
      .catch(() => { pending = null; return {}; });
  }
  return pending;
}

/** The product with research filled in once it has loaded (the team's text always wins). */
export function useResearch(product) {
  const [research, setResearch] = useState(loaded);
  useEffect(() => {
    if (research) return undefined;
    let live = true;
    loadResearch().then((r) => { if (live) setResearch(r); });
    return () => { live = false; };
  }, [research]);
  return useMemo(() => (research && product ? withResearch(product, research) : product), [product, research]);
}

/** Same as useResearch, plus whether the research has arrived (for a skeleton while it loads). */
export function useResearchState(product) {
  const [research, setResearch] = useState(loaded);
  useEffect(() => {
    if (research) return undefined;
    let live = true;
    loadResearch().then((r) => { if (live) setResearch(r); });
    return () => { live = false; };
  }, [research]);
  const filled = useMemo(() => (research && product ? withResearch(product, research) : product), [product, research]);
  return { product: filled, loaded: Boolean(research) };
}
