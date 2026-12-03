#!/usr/bin/env node
/**
 * Brand Studio snapshot build.
 *
 *   npm run partner:benchmark            # writes api/_partnerStudio/snapshot.js
 *   npm run partner:benchmark -- --check # builds and prints, writes nothing
 *   (build) --if-enabled                  # runs only when PARTNER_STUDIO_ENABLED=1
 *
 * The repo keeps a placeholder snapshot; the build writes the real one so a
 * deploy with the flag on always serves a fresh run. Don't commit the output.
 *
 * Reads the bundled catalog and product passports, reads ayna's real matching
 * rules against every listing (engine/eligibility.js), attaches claim research
 * from brands' own pages, and writes the server-only snapshot for
 * /api/partner-studio. No fictional shoppers or simulated outcomes (Dec 3, 2026).
 * Read-only: no network, no user-level data. Activity counts are aggregate per
 * product (api/_partnerStudio/engagement.js) and are replaced by the live
 * PostHog feed when POSTHOG_PERSONAL_API_KEY is set. The snapshot is served
 * only to signed-in admins and is never bundled into the website.
 */
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { ALL_PRODUCTS } from '../src/data/products.js';
import { buildProductProfile } from '../src/matching/productProfile.js';
import { getPassport, getCompleteness } from '../src/data/passport/index.js';
import { isPartnerBrandItem, PARTNER_BRANDS } from '../src/utils/partnerBrands.js';
import { PHASE1_CATEGORIES, CATEGORY_SET_VERSION, OUT_OF_SCOPE_CATEGORIES, OUT_OF_SCOPE_REASON, universeFor } from '../src/partnerStudio/engine/categories.js';
import { brandOf as appBrandOf } from '../src/mobile/data/brandFallback.js';
import { priceOf } from '../src/partnerStudio/engine/benchmark.js';
import { eligibilityAudit, ELIGIBILITY_VERSION } from '../src/partnerStudio/engine/eligibility.js';
import { productsOf as researchOf, documentationLevel, pageFactConflicts, researchMeta } from '../src/partnerStudio/engine/claimsResearch.js';
import { listingText } from '../src/partnerStudio/engine/listingText.js';
import { evidenceRecord } from '../src/partnerStudio/engine/evidence.js';
import { evidenceRollup } from '../src/partnerStudio/engine/rollup.js';
import { ENGAGEMENT, ENG_FROM, ENG_TO } from '../api/_partnerStudio/engagement.js';
import { summarizeRun } from '../src/partnerStudio/engine/history.js';
import { applyPriceChecks, PRICE_CHECKED } from '../src/partnerStudio/engine/priceChecks.js';

const CHECK = process.argv.includes('--check');
// Real ayna app activity (aggregate counts per product), shown beside the benchmark, never used to rank.
const withEngagement = (c) => ({ ...c, products: c.products.map((p) => (ENGAGEMENT.has(p.id) ? { ...p, eng: ENGAGEMENT.get(p.id) } : p)) });
if (process.argv.includes('--if-enabled') && process.env.PARTNER_STUDIO_ENABLED !== '1') {
  console.log('partner-studio: PARTNER_STUDIO_ENABLED is not 1, keeping the placeholder snapshot.');
  process.exit(0);
}
const OUT = 'api/_partnerStudio/snapshot.js';
const sha = (x) => createHash('sha256').update(typeof x === 'string' ? x : JSON.stringify(x)).digest('hex').slice(0, 16);
// Same brand lookup the app uses (explicit field, else the brand at the start of the product's name).
const brandOf = (p) => appBrandOf(p) || 'Unbranded';
let gitSha = 'unknown';
try { gitSha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { /* not a checkout */ }

const t0 = Date.now();
// Prices re-checked on brands' own pages win over stale catalog prices.
const priceFixed = applyPriceChecks(ALL_PRODUCTS);
if (priceFixed.length) console.log(`partner-studio: ${priceFixed.length} prices updated from brand pages checked ${PRICE_CHECKED}: ${priceFixed.join(', ')}`);
const products = ALL_PRODUCTS.filter((p) => p?.id);
const universeIds = new Map(); // sku -> [category ids]
const universes = [];
for (const category of PHASE1_CATEGORIES) {
  const universe = universeFor(products, category, buildProductProfile);
  for (const p of universe) universeIds.set(p.id, [...(universeIds.get(p.id) || []), category.id]);
  universes.push({ category, universe, catalogVersion: sha(universe.map((p) => p.id)) });
  console.log(`${category.id}: ${universe.length} comparable products`);
}

// Evidence records for every SKU in any universe (peers included).
const evidence = [];
for (const p of products) {
  const cats = universeIds.get(p.id);
  if (!cats) continue;
  let passport = null;
  let completeness = null;
  try { passport = getPassport(p); completeness = getCompleteness(p); } catch { /* product without a passport */ }
  const rec = evidenceRecord(p, passport || {}, completeness || {});
  evidence.push({ ...rec, brand: brandOf(p), categories: cats, productCategory: p.category || 'other', price: priceOf(p) });
}

// Partner brands: the tenants Phase 1 can show. Everyone else is only a peer.
const partnerNames = PARTNER_BRANDS.map((b) => b.name);
const brands = {};
for (const name of partnerNames) {
  const own = products.filter((p) => isPartnerBrandItem(p) && brandOf(p).toLowerCase() === name.toLowerCase());
  if (!own.length) { brands[name] = { brand: name, empty: 'No live products in the catalog.' }; continue; }
  const brandKey = brandOf(own[0]);
  const skus = own.map((p) => {
    const inCats = universeIds.get(p.id) || [];
    const oos = OUT_OF_SCOPE_CATEGORIES.has(String(p.category || '').toLowerCase());
    return { id: p.id, name: p.name, category: p.category || 'other', price: priceOf(p), inScope: inCats.length > 0, categories: inCats, scopeNote: inCats.length ? null : oos ? OUT_OF_SCOPE_REASON : 'Not relevant to a Phase 1 category’s needs.' };
  });

  // Feed: observed passport events for this brand's SKUs.
  const feed = [];
  for (const r of evidence.filter((e) => e.brand === brandKey)) {
    if (r.qa.status === 'needs_correction') feed.push({ type: 'qa_correction', sku: r.sku, name: r.name, date: r.qa.at, title: 'Facts flagged for correction', detail: String(r.qa.by ? `${r.qa.by}: ` : '') + 'a research check found catalog facts that differ from the brand’s current page.' });
    if (r.qa.status === 'needs_clinician_review') feed.push({ type: 'clinician_review', sku: r.sku, name: r.name, date: r.qa.at, title: 'Clinical review open', detail: 'A safety-relevant fact needs a clinician to confirm before it is final.' });
    if (r.freshness?.state === 'stale') feed.push({ type: 'stale', sku: r.sku, name: r.name, date: r.freshness.lastVerified, days: r.freshness.daysOverdue, title: `Facts ${r.freshness.daysOverdue} days past review`, detail: `Last verified ${r.freshness.lastVerified || 'never'}.` });
    for (const c of r.claims) for (const f of c.flags) feed.push({ type: 'claim_flag', sku: r.sku, name: r.name, date: r.verifiedAt, title: f.label, detail: `“${c.text}”` });
  }

  brands[name] = evidenceRollup({ brand: brandKey, evidence, skus, feed });
  brands[name].displayName = name;
  console.log(`  ${name}: ${skus.length} products, ${brands[name].evidence.skus.length} with evidence records`);
}

/** Label facts ayna holds for a product: yes, no or unknown per attribute. Public facts only. */
function safetyFacts(p) {
  const pp = buildProductProfile(p);
  const d = pp?.safety?.details || {};
  return Object.fromEntries(Object.entries(d).filter(([, v]) => v && v.status && v.status !== 'not_applicable').map(([k, v]) => [k, v.status]));
}

/** Claim research summary for one product: documentation level, counts and page-vs-listing conflicts. */
function researchSummary(p) {
  const r = researchOf(brandOf(p)).find((x) => x.sku === p.id);
  if (!r) return null;
  const meta = researchMeta(brandOf(p));
  const count = (b) => r.claims.filter((c) => c.backing === b).length;
  return {
    checked: r.checked || meta?.checked || null, review: meta?.review?.status || 'draft', url: r.url,
    claims: r.claims.length, productStudy: count('product_study'), ingredientStudy: count('ingredient_study'), unnamed: count('unnamed_study'), none: count('none'),
    level: documentationLevel(r.claims).level,
    conflicts: pageFactConflicts(r, buildProductProfile(p)?.safety?.details || {}),
  };
}

/** Public listing facts per catalog product (no user data): which fields are filled, price and stores. */
function listingFacts(p) {
  const has = (v) => (Array.isArray(v) ? v.length > 0 : typeof v === 'object' && v ? Object.keys(v).length > 0 : Boolean(String(v ?? '').trim()));
  const priceNum = Number(String(p.price ?? '').replace(/,/g, '').match(/\d+(\.\d+)?/)?.[0]);
  return {
    price: Number.isFinite(priceNum) ? priceNum : null,
    stores: (Array.isArray(p.whereToBuy) ? p.whereToBuy : []).map((w) => String(w).trim().slice(0, 40)).filter(Boolean).slice(0, 12),
    // Many listings keep the ingredient or materials list under safety.materials.
    ingredients: has(p.ingredients) || has(p.materials) || has(p.safety?.materials),
    howToUse: has(p.howToUse),
    warnings: has(p.warnings),
    image: has(p.image),
    summary: has(p.summary),
    whoItsFor: has(p.whoItsFor),
    buyLink: has(p.url) || has(p.affiliateUrl) || has(p.whereToBuyLinks),
    type: p.type || null,
  };
}

const snapshot = {
  run: {
    runId: `run-${new Date().toISOString().slice(0, 10)}-${sha(universes.map((r) => r.catalogVersion).join(':') + ELIGIBILITY_VERSION).slice(0, 8)}`,
    createdAt: new Date().toISOString(),
    engagement: { from: ENG_FROM, to: ENG_TO, source: 'ayna app (PostHog), aggregate counts per product' },
    eligibilityVersion: ELIGIBILITY_VERSION,
    categorySetVersion: CATEGORY_SET_VERSION,
    engine: 'ayna matching rules (src/matching), read against each listing',
    gitSha,
    seconds: Math.round((Date.now() - t0) / 1000),
  },
  categories: universes.map((r) => ({
    id: r.category.id, label: r.category.label, needs: r.category.needs, catalogVersion: r.catalogVersion,
    universe: r.universe.length, brands: new Set(r.universe.map(brandOf)).size, format: r.category.format,
    productIds: r.universe.map((p) => p.id),
  })),
  outOfScope: OUT_OF_SCOPE_REASON,
  // Whole catalog, for app-activity comparisons across every product (public facts plus aggregate counts).
  catalog: products.filter((p) => p.price || ENGAGEMENT.has(p.id) || isPartnerBrandItem(p)).map((p) => ({
    id: p.id, name: p.name, brand: brandOf(p), category: p.category || 'other', partner: Boolean(isPartnerBrandItem(p)),
    // Public listing facts for the information-gap and retail pages: yes/no flags, the price and where it is sold.
    facts: listingFacts(p),
    // The listing text itself, so the brand sees exactly what ayna shows today (own products only, see access.js).
    listing: listingText(p),
    // Matching intelligence: ayna's real rules read against this listing (no shoppers, no simulation).
    match: eligibilityAudit(p),
    // Label facts ayna holds (yes / no / unknown), for page-vs-listing checks and competitor comparisons.
    safety: safetyFacts(p),
    // Claim research from the product's own page, when researched (draft until reviewed).
    research: researchSummary(p),
    ...(ENGAGEMENT.has(p.id) ? { eng: ENGAGEMENT.get(p.id) } : {}),
  })),
  brands,
};

// Run history (build plan stage 1): store this run's slot counts and carry the
// last 24 runs into the snapshot for trends. Skipped quietly when Supabase isn't
// configured or the partner_studio_runs table hasn't been created yet.
snapshot.history = [];
if (!CHECK && process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    const summary = summarizeRun(snapshot);
    const row = {
      run_id: snapshot.run.runId, created_at: snapshot.run.createdAt,
      scenario_set_version: snapshot.run.eligibilityVersion, category_set_version: snapshot.run.categorySetVersion,
      adapter_version: snapshot.run.eligibilityVersion, engine: snapshot.run.engine, git_sha: snapshot.run.gitSha,
      catalog_versions: Object.fromEntries(snapshot.categories.map((c) => [c.id, c.catalogVersion])), summary,
    };
    const up = await db.from('partner_studio_runs').upsert(row, { onConflict: 'run_id' });
    if (up.error) throw up.error;
    const { data, error } = await db.from('partner_studio_runs').select('run_id, created_at, scenario_set_version, category_set_version, adapter_version, summary').order('created_at', { ascending: false }).limit(24);
    if (error) throw error;
    // Product prices are only needed for the last two runs (alerts); older runs keep slot counts only.
    snapshot.history = (data || []).map((r, i) => ({ runId: r.run_id, createdAt: r.created_at, scenarioSetVersion: r.scenario_set_version, categorySetVersion: r.category_set_version, adapterVersion: r.adapter_version, summary: i < 2 ? r.summary : { categories: r.summary?.categories || {} } }));
    console.log(`partner-studio: stored run, ${snapshot.history.length} runs in history.`);
  } catch (e) {
    console.log(`partner-studio: run history skipped (${e?.message || e}).`);
  }
}

// Eligibility summary in the build log.
const audited = snapshot.catalog.filter((p) => p.match);
console.log(`partner-studio: eligibility ${ELIGIBILITY_VERSION}: ${audited.filter((p) => p.match.status === 'eligible').length} can be recommended, ${audited.filter((p) => p.match.status === 'limited').length} limited, ${audited.filter((p) => p.match.status === 'not_eligible').length} not recommended.`);

// Privacy guard: the snapshot must never carry user or event identifiers.
const serialized = JSON.stringify(snapshot);
if (/"(user_?id|email|distinct_id|session_?id|analytics_id)"\s*:/i.test(serialized) || /@(gmail|aynahealth|icloud|yahoo)\./i.test(serialized)) {
  console.error('partner-studio: snapshot contains a user or event identifier. Not written.');
  process.exit(1);
}

if (CHECK) {
  console.log(`\nChecked ${Object.keys(brands).length} brands in ${snapshot.run.seconds}s. Nothing written.`);
} else {
  mkdirSync('api/_partnerStudio', { recursive: true });
  writeFileSync(OUT, `// Generated by scripts/partner-studio-benchmark.mjs. Do not edit by hand.\n// Public catalog facts, ayna's matching rules read against each listing, claim research and aggregate per-product app activity counts; no user-level data. Served only by api/partner-studio.js.\nexport default ${JSON.stringify(snapshot)};\n`);
  console.log(`\nWrote ${OUT} (${Math.round(JSON.stringify(snapshot).length / 1024)} KB) in ${snapshot.run.seconds}s.`);
}
