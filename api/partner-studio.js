/* global process */
/**
 * GET /api/partner-studio?brand=<name>
 *
 * ayna Partner Studio, Phase 1 (behind a feature flag). Returns one brand's
 * precomputed rollup: counts, denominators, versions and source references
 * from public catalog facts, ayna's matching rules read against each listing
 * and claim research, plus aggregate per-product activity counts (no people). There is no
 * consumer-data endpoint here and none should ever be added (Phase 1 plan,
 * pp.13 and 17).
 *
 * Gates, all on the server:
 * - PARTNER_STUDIO_ENABLED=1, otherwise 404 (feature flag).
 * - A confirmed @aynahealth.co admin (isAdminUser) sees every brand. A brand
 *   member sees only their own brands, and only when
 *   PARTNER_STUDIO_BRAND_ACCESS=1 (see _partnerStudio/access.js). Until then
 *   no brand account can call this.
 * - brand must be a partner brand or a brand in the catalog.
 * - Brand view: every product by name with aggregate counts (no combined rows). The
 *   minimum-people rule (_partnerStudio/cohorts.js) is off since Nov 29, 2026.
 *   The team can preview the brand view with ?as=brand.
 *
 * Local design QA only: with no VERCEL_ENV (never set off Vercel) and
 * PARTNER_STUDIO_LOCAL_DEMO=1, the admin check is skipped. Vercel always sets
 * VERCEL_ENV, so this cannot open on a preview or production deploy.
 */
import snapshot from './_partnerStudio/snapshot.js';
import { verifyUser } from './_usageLimit.js';
import { ADMIN_DOMAIN } from './_admin.js';
import { accessFor, brandAccessOn, canOpen, privacyFor, scopeCatalog, scopeCategories, submissionsOn } from './_partnerStudio/access.js';
import { DISCOVERY, DISC_FROM, DISC_TO } from './_partnerStudio/discovery.js';
import { TRAFFIC } from './_partnerStudio/traffic.js';
import { ENG_FROM as ENG_FROM_SRV, ENG_TO as ENG_TO_SRV } from './_partnerStudio/engagement.js';
import { searchesFor } from './_partnerStudio/searches.js';
import { MONTHLY } from './_partnerStudio/monthly.js';
import { answerAi } from './_partnerStudio/ai.js';
import { livePerformance, liveConfigured, liveCatalog } from './_partnerStudio/live.js';
import { messagesOn, alertsOn } from './partner-messages.js';
import { allergyAsks, collectOn } from './allergy-terms.js';
import { reviewFor, applyReview, reviewsOn } from './claim-reviews.js';
import { subscriptionFor, billingEnforced, ASK_MONTHLY_LIMIT } from './_partnerStudio/billing.js';
import { rateLimit, getClientIp } from './_rateLimit.js';
import { sendTeamAlert, joinedAlert } from './_partnerStudio/teamAlert.js';
import { recordVisit } from './_partnerStudio/usage.js';

function headers(res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'");
}

export function brandList(snap = snapshot) {
  const out = Object.entries(snap.brands).map(([name, b]) => ({
    name,
    skus: b.skus?.length || 0,
    inScope: (b.skus || []).filter((s) => s.inScope).length,
    empty: Boolean(b.empty),
    partner: true,
  }));
  // Every other brand in the catalog gets a general view built from public facts and aggregate activity.
  const known = new Set(out.map((b) => b.name));
  const counts = new Map();
  for (const p of snap.catalog || []) if (!known.has(p.brand)) counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
  for (const [name, n] of [...counts].sort((a, b) => a[0].localeCompare(b[0]))) out.push({ name, skus: n, inScope: 0, empty: false, partner: false });
  return out;
}

/** A catalog-only brand: no benchmark rollup, just the shape the screens expect. */
/** Every catalog product with its shopper activity: live from PostHog (app and website, Aug 29 to
 *  today) when `live` is given, otherwise the Nov 27 export. */
function catalogWithActivity(live) {
  return (snapshot.catalog || []).map((p) => {
    if (live) {
      const { eng: _old, ...rest } = p;
      return { ...rest, ...(live.products[p.id] ? { eng: live.products[p.id] } : {}), ...(live.sources[p.id] ? { src: live.sources[p.id] } : {}), ...(live.months[p.id] ? { months: live.months[p.id] } : {}) };
    }
    return { ...p, ...(DISCOVERY.has(p.id) ? { src: DISCOVERY.get(p.id) } : {}), ...(MONTHLY.has(p.id) ? { months: MONTHLY.get(p.id) } : {}) };
  });
}

/** Live activity, or null if PostHog isn't set up, slow (8s) or down; callers then use the export. */
async function liveActivity() {
  if (!liveConfigured()) return null;
  const r = await Promise.race([liveCatalog().catch(() => null), new Promise((res) => setTimeout(() => res(null), 8000))]);
  return r?.available ? r : null;
}

/**
 * What one brand sees, built the same way as the brand view of the dashboard (for the weekly email,
 * which runs on a schedule with nobody signed in). db: a service client, or null.
 */
export async function brandViewData(name, db = null) {
  const claimReview = db ? await reviewFor(db, name).catch(() => null) : null;
  const live = await liveActivity();
  const full = catalogWithActivity(live);
  return {
    run: snapshot.run,
    categories: scopeCategories(snapshot.categories, [name]),
    history: snapshot.history || [],
    catalog: scopeCatalog(applyReview(full, name, claimReview), [name]),
    traffic: live?.traffic || TRAFFIC,
    searches: searchesFor((snapshot.catalog || []).filter((p) => p.brand === name).map((p) => p.id)),
    brand: { name, ...(Object.hasOwn(snapshot.brands, name) ? snapshot.brands[name] : catalogBrand(name)) },
  };
}

export function catalogBrand(name) {
  return { brand: name, skus: [], categories: [], competitors: [], simulations: [], feed: [], actions: [], catalogOnly: true };
}

const recallCache = new Map(); // brand -> { at, body }; public data, 6 hours
const RECALL_TTL = 6 * 60 * 60 * 1000;

/** openFDA recall check for up to 15 of a brand's products, 5 at a time. Never says "no recalls" for a failed check. */
export async function recallsFor(brand, { check, now = Date.now() } = {}) {
  const hit = recallCache.get(brand);
  if (!check && hit && now - hit.at < RECALL_TTL) return hit.body;
  const checker = check || (await import('./fda-recall.js')).checkRecallsForProduct;
  const items = (snapshot.catalog || []).filter((p) => p.brand === brand).slice(0, 15);
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(5, items.length) }, async () => {
    while (next < items.length) {
      const i = next; next += 1;
      const p = items[i];
      let r;
      try { r = await checker({ name: p.name, brand, category: p.category }); } catch { r = { status: 'failed', recalls: [], historicalRecalls: [] }; }
      const pick = (x) => ({ date: x.date, reason: x.reason, classification: x.classification, recallNumber: x.recallNumber, status: x.status, description: x.description });
      out[i] = { id: p.id, name: p.name, category: p.category, status: r.status, active: (r.recalls || []).map(pick), historical: (r.historicalRecalls || []).map(pick), failedDatasets: (r.failedDatasets || []).map((f) => f.dataset) };
    }
  }));
  const body = { brand, checkedAt: new Date(now).toISOString(), source: 'openFDA', products: out, total: (snapshot.catalog || []).filter((p) => p.brand === brand).length };
  if (!check && out.every((x) => x.status !== 'failed' && x.status !== 'partial')) recallCache.set(brand, { at: now, body });
  return body;
}

export default async function handler(req, res) {
  if (process.env.PARTNER_STUDIO_ENABLED !== '1') return res.status(404).json({ error: 'not_found' });
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  headers(res);

  const localDemo = !process.env.VERCEL_ENV && process.env.PARTNER_STUDIO_LOCAL_DEMO === '1';
  let access = { team: true, brands: [] };
  let who = getClientIp(req);
  let db = null;
  if (!localDemo) {
    const { user, error, admin } = await verifyUser(req);
    db = admin;
    if (error || !user || !admin) {
      return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
    }
    access = await accessFor(admin, user);
    who = user.id || who;
    if (!access.team && !access.brands.length) {
      // Tell the signed-in person why, about their own account only (never the allowlist itself).
      const email = String(user.email || '').toLowerCase();
      const reason = !user.email_confirmed_at ? 'unconfirmed' : !email.endsWith(ADMIN_DOMAIN) ? (brandAccessOn() ? 'no_brand_access' : 'not_team_domain') : 'not_listed';
      return res.status(403).json({ error: 'forbidden', reason, email: user.email || null });
    }
    // First visit by an invited brand person: mark them joined, so Brand access shows "Joined", not "Invited".
    if (!access.team) {
      try {
        const who = String(user.email || '').toLowerCase();
        const { data: joined } = await admin.from('partner_brand_members').update({ joined_at: new Date().toISOString() }).eq('email', who).is('joined_at', null).is('revoked_at', null).select('brand, role');
        // Tell the ayna team the first time someone opens their brand's Studio.
        for (const j of joined || []) await sendTeamAlert(joinedAlert({ brand: j.brand, email: who, role: j.role }), { admin, replyTo: who });
      } catch { /* never blocks the page */ }
    }
  }

  if (!snapshot.run) return res.status(503).json({ error: 'no_snapshot' });
  // Brand members only ever see their own brands in the picker and payload.
  const brands = brandList().filter((x) => access.team || canOpen(access, x.name));
  if (!brands.length) return res.status(403).json({ error: 'forbidden', reason: access.team ? 'not_listed' : 'no_brand_access' });
  // Vercel fills req.query; the local dev proxy may not, so fall back to the URL. POST (Ask ayna) sends brand and as in the body.
  const body = req.method === 'POST' ? (typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {}) : null;
  let query = body ? { brand: body.brand, as: body.as } : req.query;
  if (!query && typeof req.url === 'string') {
    try { query = Object.fromEntries(new URL(req.url, 'http://local').searchParams); } catch { query = {}; }
  }
  const wanted = typeof query?.brand === 'string' ? query.brand : '';
  if (wanted && !brands.some((b) => b.name === wanted)) return res.status(404).json({ error: 'unknown_brand' });
  const name = wanted || brands.filter((b) => b.partner).sort((a, b) => b.inScope - a.inScope)[0]?.name;
  // Paid access (off until BRAND_STUDIO_BILLING_ENFORCED=1): brand accounts need an active subscription. The team is never blocked.
  if (!access.team && billingEnforced()) {
    const sub = await subscriptionFor(name);
    if (!sub.active) return res.status(402).json({ error: 'subscription_required', brand: name, status: sub.status });
  }
  // Recalls & safety: a live, public openFDA check of this brand's own products.
  if (query?.recalls === '1') return res.status(200).json(await recallsFor(name));
  // Performance: live PostHog counts for this brand's own products (server-side key, 15-minute cache).
  if (query?.perf === '1') {
    // Optional ?ids= narrows to some of the brand's own products (dashboard filters); anything else is ignored.
    const ownRows = (snapshot.catalog || []).filter((p) => p.brand === name);
    const want = new Set(String(query.ids || '').split(',').filter(Boolean));
    const rows = want.size && ownRows.some((p) => want.has(p.id)) ? ownRows.filter((p) => want.has(p.id)) : ownRows;
    const own = rows.map((p) => p.id);
    const cats = [...new Set(rows.map((p) => p.category))];
    const out = await livePerformance({ brand: rows.length === ownRows.length ? name : `${name}|${own.join(',')}`, productIds: own, categoryIds: cats, from: String(query.from || ''), to: String(query.to || '') });
    return res.status(200).json(out);
  }
  // Brand accounts always get the brand view. The ayna team can preview it with ?as=brand.
  const brandView = !access.team || query?.as === 'brand';
  const scopeTo = access.team ? [name] : access.brands;

  // Allergy words enough shoppers typed and the ayna team reviewed (counts only; off until collection is on).
  const asks = body ? [] : await allergyAsks(db);
  // The ayna team's sign-off on this brand's claim research, when stored (otherwise the file's draft stands).
  const claimReview = await reviewFor(db, name);
  // Live shopper activity for every catalog product (15-minute cache). If PostHog is slow or down,
  // the page keeps the last export, labeled as such, rather than waiting or showing zeros.
  const live = await liveActivity();
  const payload = {
    allergyAsks: asks,
    claimReview: claimReview ? { ...claimReview, by: access.team ? claimReview.by : null } : null,
    run: snapshot.run,
    categories: brandView ? scopeCategories(snapshot.categories, scopeTo) : snapshot.categories,
    // Earlier comparable runs (slot counts only) for trends; empty until run history is stored.
    history: snapshot.history || [],
    // Every catalog product with public facts and aggregate app activity, for whole-catalog comparisons.
    // Website discovery source per product (search, browse, other) and per-month activity (period filter) ride along.
    // Brand accounts see every product by name with aggregate counts; discovery sources stay with their own products.
    catalog: (() => {
      // Live counts (app and website, Aug 29 to today) replace the Nov 27 export when PostHog answers.
      const full = catalogWithActivity(live);
      const reviewed = applyReview(full, name, claimReview);
      return brandView ? scopeCatalog(reviewed, scopeTo) : reviewed;
    })(),
    discoveryRange: live ? { from: live.range.from, to: live.range.to } : { from: DISC_FROM, to: DISC_TO },
    // Which window the activity counts cover, and whether they are live (the page labels follow this).
    engRange: live ? { ...live.range, live: true, refreshedAt: live.refreshedAt } : { from: ENG_FROM_SRV, to: ENG_TO_SRV, live: false },
    // Platform-wide ayna traffic (no brand split, no people), shown on the Overview.
    traffic: live?.traffic || TRAFFIC,
    // Search topics (fixed buckets, never typed text) and searches that matched this brand's own products.
    searches: searchesFor((snapshot.catalog || []).filter((p) => p.brand === name).map((p) => p.id)),
    access: access.team ? 'team' : 'brand',
    // Minimum-people rule: what the brand view shows (and, for the team, what a brand would see).
    privacy: { ...privacyFor(scopeTo), view: brandView ? 'brand' : 'team' },
    features: { submissions: submissionsOn(), brandAccess: access.team && brandAccessOn(), livePerformance: liveConfigured(), billingEnforced: billingEnforced(), messages: messagesOn(), alerts: messagesOn() && alertsOn(), allergyTerms: access.team && collectOn(), claimReviews: access.team && reviewsOn() },
    outOfScope: snapshot.outOfScope,
    brands,
    brand: { name, ...(Object.hasOwn(snapshot.brands, name) ? snapshot.brands[name] : catalogBrand(name)) },
  };
  if (!body) {
    // Count one Brand Studio visit for this company (works without cookies; see _partnerStudio/usage.js).
    if (!localDemo) await recordVisit({ userId: who, brand: name, viewer: !access.team ? 'brand' : brandView ? 'team_preview' : 'team' });
    return res.status(200).json(payload);
  }

  // Ask ayna / Analyze: the model sees only this brand-view payload (aggregate counts) and the page text.
  const limit = await rateLimit(`partner-studio-ai:${who}`, { max: 40, windowSec: 3600 });
  if (!limit.ok) return res.status(429).json({ error: 'rate_limited', retryAfterSec: limit.retryAfterSec });
  // Plan limit: ASK_MONTHLY_LIMIT questions per brand per calendar month, shared by its people. The ayna team is not limited.
  if (!access.team) {
    const month = new Date().toISOString().slice(0, 7);
    const plan = await rateLimit(`partner-studio-ai-month:${name}:${month}`, { max: ASK_MONTHLY_LIMIT, windowSec: 366 * 86400 });
    if (!plan.ok) return res.status(429).json({ error: 'monthly_limit', limit: ASK_MONTHLY_LIMIT });
  }
  const aiPayload = brandView ? payload : { ...payload, catalog: scopeCatalog(payload.catalog, scopeTo), categories: scopeCategories(payload.categories, scopeTo) };
  const out = await answerAi(body, aiPayload);
  return res.status(out.status).json(out.body);
}
