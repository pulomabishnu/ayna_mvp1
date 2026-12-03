/* global process */
/**
 * /api/products, serves the curated catalog from product_catalog.
 *
 * Replaces ~5,500 lines of product data that were bundled into the client, so
 * (a) the catalog is no longer downloaded by every visitor as part of the JS
 * bundle, and (b) a price or safety-note correction is a row update rather than
 * a code change and a redeploy.
 *
 * Read-only and public: this is product information, and Discovery is browsable
 * signed-out. Served with the anon key so RLS applies, the service-role key is
 * never needed for a public read.
 *
 * The rows are returned in the CLIENT's historical shape (camelCase, nested
 * safety object), so every existing consumer works unchanged.
 */
import { createClient } from '@supabase/supabase-js';
import { applyCatalogEvidence } from '../src/data/catalogEvidence.js';
import { isListedProduct } from '../src/data/hiddenProducts.js';

let _client = null;
function getClient() {
  if (_client) return _client;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  _client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return _client;
}

/** DB row -> the object shape the app has always consumed. */
export function toClientProduct(row) {
  const p = {
    id: row.id,
    name: row.name,
    category: row.category,
    type: row.product_type,
    tags: row.tags || [],
    healthFunctions: row.health_functions || [],
    whereToBuy: row.where_to_buy || [],
    safety: row.safety || {},
    // Anything without a dedicated column was preserved here by the exporter
    // (ingredients, badges, verificationLinks, integrations, ...).
    ...(row.extra || {}),
  };
  if (row.brand) p.brand = row.brand;
  if (row.summary) p.summary = row.summary;
  if (row.price) p.price = row.price;
  if (row.image) p.image = row.image;
  if (row.url) p.url = row.url;
  if (row.where_to_buy_in_stock && Object.keys(row.where_to_buy_in_stock).length) {
    p.whereToBuyInStock = row.where_to_buy_in_stock;
  }
  if (row.doctor_opinion) p.doctorOpinion = row.doctor_opinion;
  if (row.community_review) p.communityReview = row.community_review;
  if (row.effectiveness) p.effectiveness = row.effectiveness;
  if (row.clinician_opinion_source) p.clinicianOpinionSource = row.clinician_opinion_source;
  if (row.clinician_attribution) p.clinicianAttribution = row.clinician_attribution;
  if (row.internal) p.internal = true;
  if (row.requires_prescription) p.requiresPrescription = true;
  if (row.user_rating !== null && row.user_rating !== undefined) p.userRating = Number(row.user_rating);
  // Provenance travels with the product so the UI can never present a
  // non-curated row with verified-clinician affordances.
  p.source = row.source || 'curated';
  // PRODUCT INTEGRITY (2026-09-22 audit): the DB rows skipped the guardrails
  // the bundled catalog already runs (src/data/catalogEvidence.js), so the
  // live feed — which the iOS app renders directly — showed unsourced star
  // ratings (145 rows), unsourced community-review claims and unlabeled
  // clinician text. Same guardrails, applied at the API boundary.
  return applyCatalogEvidence(p);
}

/**
 * PRODUCT INTEGRITY (2026-09-22 audit): is_active alone is not enough.
 * The live catalog carried ~150 source='discovered' rows written by the AI
 * discovery job — model-written summaries, guessed price ranges, homepage
 * URLs, no images. None of them carry a record of a human reviewing the
 * product facts, so every discovered row is withheld until someone runs
 * `scripts/review-discovered-products.mjs approve <id>`, which stamps
 * discovery_meta.humanReviewedAt. Curated rows are unaffected.
 */
export function isPublishable(row) {
  if (!row || row.is_active === false) return false;
  // A row awaiting review must never reach the public feed or AI grounding,
  // regardless of how it was imported.
  if (row.review_status !== 'approved') return false;
  if ((row.source || 'curated') !== 'discovered') return true;
  return Boolean(row.discovery_meta?.humanReviewedAt);
}

// Supabase (PostgREST) returns at most 1,000 rows per request. The catalog passed 1,000 active
// rows on Dec 1 2026 (1,207), and everything after id ~p-sl... silently dropped off the site and
// the app, so read it in pages. The inactive-id list (1,279 rows) had the same cut-off.
export const PAGE_SIZE = 1000;
export async function readAllRows(buildQuery) {
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await buildQuery().range(from, from + PAGE_SIZE - 1);
    if (error) return { data: null, error };
    rows.push(...(data || []));
    if (!data || data.length < PAGE_SIZE) return { data: rows, error: null };
  }
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  // Nov 14: the iPhone app (origin capacitor://localhost) reads the public catalog too, like /api/pro.
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const client = getClient();
  if (!client) {
    // The client falls back to its bundled copy on a non-200, so this degrades
    // to the pre-migration behaviour rather than an empty catalog.
    console.error('[products] Supabase env not configured');
    return res.status(503).json({ error: 'not_configured', products: [] });
  }

  try {
    const { data, error } = await readAllRows(() => client
      .from('product_catalog')
      .select('*')
      .eq('is_active', true)
      .order('id', { ascending: true }));

    if (error) throw new Error(error.message);

    // Backlog Nov 14 ("hidden and removed products"): a product switched off in Supabase must leave the
    // app too. The app merges this feed over its bundled copy, so it needs the ids that are off, or the
    // bundled entry keeps showing. Ids only; a failure here never blocks the catalog.
    let inactiveIds = [];
    try {
      const off = await readAllRows(() => client.from('product_catalog').select('id').eq('is_active', false).order('id', { ascending: true }));
      inactiveIds = (off.data || []).map((r) => r.id).filter(Boolean);
    } catch { /* ids are optional */ }

    const products = (data || []).filter(isPublishable).map(toClientProduct).filter(isListedProduct);

    if (products.length === 0) {
      // An empty table almost certainly means "not seeded yet", which is very
      // different from "no products". Say so rather than serving an empty
      // catalog the client would render as a working, product-less app.
      console.error('[products] product_catalog is empty, run supabase/seed/product_catalog.sql');
      return res.status(503).json({ error: 'catalog_empty', products: [] });
    }

    // Catalog changes are rare and every visitor needs it, so this is still
    // the single highest-value cache in the app — but s-maxage was 3600
    // (1hr), which combined with the client's own 1hr localStorage cache
    // (see src/utils/productCatalog.js) meant a SQL Editor fix to a bad
    // listing could take up to 2 hours to actually appear on the site. Found
    // live 2026-09-16 when a confirmed-correct DB fix looked like it "did
    // nothing." 300s trades a little origin load during active catalog
    // cleanup for fixes actually being visible within minutes.
    res.setHeader('Cache-Control', 'public, s-maxage=300, must-revalidate');
    return res.status(200).json({ products, count: products.length, inactiveIds, source: 'product_catalog' });
  } catch (e) {
    console.error('[products] query failed:', e?.message);
    return res.status(502).json({ error: 'query_failed', products: [] });
  }
}
