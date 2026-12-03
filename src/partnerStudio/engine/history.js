/**
 * Benchmark run history (build plan stage 1).
 *
 * Each benchmark run is summarized to slot counts per brand per category,
 * stored in Supabase (partner_studio_runs) by the build, and the most recent
 * runs ride along in the next snapshot. Only runs made with the same scenario
 * set, category set and engine adapter are comparable; anything else is shown
 * as a break in the series, never joined to it.
 *
 * Inputs are the snapshot's synthetic results over public catalog facts. No
 * user data goes in or comes out.
 */

/** Slot counts per brand per category for one run, from the snapshot's compact rows. */
export function summarizeRun(snapshot) {
  const categories = {};
  for (const c of snapshot?.categories || []) {
    const brands = {};
    let slots = 0;
    for (const row of c.rows || []) {
      for (const i of row.p || []) {
        const brand = c.products?.[i]?.brand;
        if (!brand) continue;
        brands[brand] = (brands[brand] || 0) + 1;
        slots += 1;
      }
    }
    categories[c.id] = { slots, scenarios: (c.rows || []).length, brands };
  }
  // Public catalog facts per product (brand, category, price), so the next run can say what changed.
  const products = {};
  for (const p of snapshot?.catalog || []) if (p?.id) products[p.id] = [p.brand || '', p.category || '', p.facts?.price ?? null, p.name || ''];
  return Object.keys(products).length ? { categories, products } : { categories };
}

/**
 * What changed between the last two runs, for one brand: competitor price changes and new
 * or removed products in the brand's categories, and the brand's own selection share moves.
 * Public catalog facts and synthetic results only. Returns [] until there are two runs.
 */
export function alertsFor(history, brand, { categories = [] } = {}) {
  const runs = [...(history || [])].filter((h) => h?.summary).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  if (runs.length < 2) return [];
  const [now, before] = runs;
  const cats = new Set(categories);
  const out = [];
  const nm = (name, br) => (String(name).toLowerCase().startsWith(`${String(br).toLowerCase()} `) ? String(name).slice(String(br).length + 1) : name);
  const A = now.summary.products || {};
  const B = before.summary.products || {};
  if (Object.keys(A).length && Object.keys(B).length) {
    for (const [id, [br, cat, price, name]] of Object.entries(A)) {
      if (!cats.has(cat) || br === brand) continue;
      const was = B[id];
      if (!was) { out.push({ kind: 'new', text: `New similar product: ${br} ${nm(name, br)}`, at: now.createdAt }); continue; }
      if (price != null && was[2] != null && Math.abs(price - was[2]) >= 0.01) {
        out.push({ kind: 'price', text: `${br} ${nm(name, br)}: price ${price < was[2] ? 'lowered' : 'raised'} from $${Number(was[2]).toFixed(2)} to $${Number(price).toFixed(2)}`, at: now.createdAt });
      }
    }
    for (const [id, [br, cat, , name]] of Object.entries(B)) if (cats.has(cat) && br !== brand && !A[id]) out.push({ kind: 'gone', text: `No longer listed: ${br} ${nm(name, br)}`, at: now.createdAt });
  }
  if (comparable(now, before)) {
    for (const [cid, c] of Object.entries(now.summary.categories || {})) {
      const p = before.summary.categories?.[cid];
      if (!p) continue;
      const a = pct1(c.brands?.[brand] || 0, c.slots);
      const b = pct1(p.brands?.[brand] || 0, p.slots);
      if (a != null && b != null && Math.abs(a - b) >= 1) out.push({ kind: 'share', text: `Your simulated selection share ${a > b ? 'rose' : 'fell'} from ${b}% to ${a}%`, at: now.createdAt });
    }
  }
  return out;
}

/** The versions that must match for two runs to be compared. */
export const versionsOf = (run) => ({
  scenarioSetVersion: run?.scenarioSetVersion ?? null,
  categorySetVersion: run?.categorySetVersion ?? null,
  adapterVersion: run?.adapterVersion ?? null,
});

export function comparable(a, b) {
  const x = versionsOf(a);
  const y = versionsOf(b);
  return Boolean(x.scenarioSetVersion) && x.scenarioSetVersion === y.scenarioSetVersion && x.categorySetVersion === y.categorySetVersion && x.adapterVersion === y.adapterVersion;
}

const pct1 = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : null);

/**
 * A brand's slot share in one category across runs, oldest first.
 * history: [{ runId, createdAt, scenarioSetVersion, categorySetVersion, adapterVersion, summary }]
 * Only runs comparable with the latest one are returned; `skipped` counts the rest.
 */
export function shareSeries(history, categoryId, brand) {
  const runs = [...(history || [])].filter((h) => h?.summary?.categories?.[categoryId]).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  if (!runs.length) return { points: [], skipped: 0 };
  const latest = runs[runs.length - 1];
  const same = runs.filter((r) => comparable(r, latest));
  const points = same.map((r) => {
    const cat = r.summary.categories[categoryId];
    return { runId: r.runId, createdAt: r.createdAt, slots: cat.brands?.[brand] || 0, total: cat.slots, value: pct1(cat.brands?.[brand] || 0, cat.slots) };
  });
  return { points, skipped: runs.length - same.length };
}

/** Change in percentage points between the last two comparable runs, or null. */
export function changeSinceLast(series) {
  const p = series?.points || [];
  if (p.length < 2 || p[p.length - 1].value == null || p[p.length - 2].value == null) return null;
  return { pp: Math.round((p[p.length - 1].value - p[p.length - 2].value) * 10) / 10, since: p[p.length - 2].createdAt };
}
