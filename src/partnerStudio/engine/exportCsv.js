/* CSV export for Brand Studio reports. Uses the same engine as the dashboard. */
import { positionOf, factCount, FACT_KEYS, LEVEL_LABEL } from './intel.js';
import { STATUS_LABEL } from './eligibility.js';
import { listingQuality, relevantFacts } from './listingQuality.js';
import { engagementOf } from './engagement.js';

/** CSV of every number in the report. Pure, so tests can check it matches the dashboard. */
export function intelCsv(intel, catalog) {
  const esc = (v) => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const head = ['product', 'category', 'price_usd', 'matching_status', 'needs_matched', 'allergens_held_back', 'label_facts_confirmed', 'label_facts_total', 'claims', 'claims_citing_product_study', 'claims_citing_ingredient_research', 'documentation_level', 'research_status', 'stores', 'category_median_price_usd', 'listing_quality', 'listing_quality_top_fix', 'list_appearances', 'product_views', 'clicks_to_store'];
  const rel = relevantFacts(catalog);
  const rows = intel.own.map((p) => {
    const pos = positionOf(p, catalog);
    const lq = listingQuality(p, rel.get(p.category));
    const e = engagementOf(p);
    return [p.name, p.category, p.facts?.price ?? '', STATUS_LABEL[p.match?.status] || '', (p.match?.needs || []).map((n) => n.label).join('; '), (p.match?.sensitivities || []).filter((s) => s.effect === 'held').map((s) => s.label).join('; '), factCount(p).known, FACT_KEYS.length, p.research?.claims ?? '', p.research?.productStudy ?? '', p.research?.ingredientStudy ?? '', p.research ? LEVEL_LABEL[p.research.level] : 'Not researched', p.research?.review || '', (p.facts?.stores || []).length, pos.categoryMedian ?? '', lq.score, lq.fixes[0]?.text || '', e.seen, e.opened, e.buy];
  });
  return [head, ...rows].map((r) => r.map(esc).join(',')).join('\n');
}

