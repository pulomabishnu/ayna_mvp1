/* What a product's listing says on ayna today, field by field, so a brand can see the
   exact text before changing it. Public product content only (from the brand's own pages
   and labels), never anything about shoppers. Used by scripts/partner-studio-benchmark.mjs. */

const MAX = 1500;
const clip = (s, max = MAX) => { const t = String(s ?? '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim(); return t.length > max ? `${t.slice(0, max - 1)}…` : t; };
const lines = (v) => (Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : x?.text || x?.label || '')).filter(Boolean) : []);
const text = (v) => {
  if (v == null || v === false) return '';
  if (typeof v === 'string' || typeof v === 'number') return clip(v);
  if (Array.isArray(v)) return clip(lines(v).join('\n'));
  if (typeof v === 'object') {
    const parts = [v.intro, ...lines(v.steps || v.items), v.note].filter(Boolean);
    return clip(parts.join('\n'));
  }
  return '';
};
const keepLines = (v) => (Array.isArray(v) ? lines(v).map((x) => clip(x)).slice(0, 12) : null);

/** Field text keyed like EDIT_FIELDS and SAFETY_FIELDS. Empty fields are left out. */
export function listingText(p = {}) {
  const s = p.safety || {};
  const out = {
    price: text(p.price),
    summary: text(p.summary),
    whoItsFor: keepLines(p.whoItsFor) || text(p.whoItsFor),
    ingredients: text(p.ingredients) || text(p.materials) || text(s.materials),
    howToUse: keepLines(p.howToUse?.steps) ? { intro: text(p.howToUse.intro), steps: keepLines(p.howToUse.steps) } : text(p.howToUse),
    warnings: keepLines(p.warnings) || text(p.warnings),
    buyLink: text(p.url || p.productUrl),
    stores: (Array.isArray(p.whereToBuy) ? p.whereToBuy : []).map((w) => clip(w)).filter(Boolean).slice(0, 12),
    allergen_info: text(s.allergens),
    // ayna's summary of the research on this product, and who wrote it.
    research: clip(p.doctorOpinion || p.doctorOpinionShort || '', 3000),
    researchBy: clip(p.clinicianAttribution || '', 400),
    image: typeof p.image === 'string' && p.image.startsWith('/') ? p.image : '',
  };
  for (const [k, v] of Object.entries(out)) if (!v || (Array.isArray(v) && !v.length) || (v.steps && !v.steps.length)) delete out[k];
  return out;
}

/** The listing text as one plain string, for showing or copying into a form field. */
export function listingString(v) {
  if (!v) return '';
  if (Array.isArray(v)) return v.join('\n');
  if (typeof v === 'object') return [v.intro, ...(v.steps || []).map((s, i) => `${i + 1}. ${s}`)].filter(Boolean).join('\n');
  return String(v);
}
