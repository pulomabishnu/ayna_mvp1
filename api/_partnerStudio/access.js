/* global process */
/**
 * Who may open Partner Studio, and which brands.
 *
 * - ayna team (isAdminUser): every brand.
 * - Brand members: only the brands listed for their confirmed email in
 *   public.partner_brand_members, and only when PARTNER_STUDIO_BRAND_ACCESS=1.
 *   Until then (and until the migration is run) brand accounts get nothing.
 *
 * Fail closed: any error reading the members table means no brand access.
 */
import { isAdminUser } from '../_admin.js';
import { COHORT_MIN, cohortOf } from './cohorts.js';

export const brandAccessOn = () => process.env.PARTNER_STUDIO_BRAND_ACCESS === '1';
export const submissionsOn = () => process.env.PARTNER_STUDIO_SUBMISSIONS === '1';

/** Pure: the brands a member row list grants, ignoring revoked rows. */
export function brandsFromRows(rows) {
  return [...new Set((rows || []).filter((r) => r && !r.revoked_at && r.brand).map((r) => String(r.brand)))];
}

/**
 * @returns {Promise<{ team: boolean, brands: string[] }>}
 */
export async function accessFor(admin, user) {
  if (isAdminUser(user)) return { team: true, brands: [] };
  if (!brandAccessOn() || !admin || !user?.email || !user.email_confirmed_at || user.is_anonymous) return { team: false, brands: [] };
  try {
    const { data, error } = await admin
      .from('partner_brand_members')
      .select('brand, revoked_at')
      .eq('email', String(user.email).trim().toLowerCase());
    if (error) return { team: false, brands: [] };
    return { team: false, brands: brandsFromRows(data) };
  } catch {
    return { team: false, brands: [] };
  }
}

/** May this access open this brand? */
export const canOpen = (access, brand) => Boolean(access?.team || access?.brands?.includes(brand));

const METRICS = ['seen', 'opened', 'detail', 'buy'];
const SOURCES = ['search', 'browse', 'other'];

/** Keep only the activity numbers with at least `min` different people behind them. */
function keepCounts(obj, keys, ok) {
  if (!obj) return undefined;
  const out = {};
  for (const k of keys) if (Number(obj[k]) > 0 && ok(k, Number(obj[k]))) out[k] = Number(obj[k]);
  return Object.keys(out).length ? out : undefined;
}

/**
 * Pure: the catalog a brand member may see.
 * - Every product, theirs and every competitor's, keeps its name, public facts
 *   and aggregate activity counts (how many people saw, opened or clicked it),
 *   so brands compare against the whole catalog by name. Ameera turned the
 *   combined-row rule off on Nov 29, 2026.
 * - Counts are still people-level aggregates: never individual people,
 *   answers, searches or health data.
 * - When `min` is above 0, a count shows only with at least `min` different
 *   people behind it (the brand's own counts need the brand to reach `min`).
 * - Website discovery sources (search, browse, other) stay with the brand's own products.
 * `cohort(group, metric)` returns different people for 'brand:X' or 'cat:Y'.
 */
export function scopeCatalog(catalog, brands, { min = COHORT_MIN, cohort = cohortOf } = {}) {
  const own = new Set(brands || []);
  const brandOk = (metric) => [...own].some((b) => cohort(`brand:${b}`, metric) >= min);
  return (catalog || []).map((p) => {
    const { eng, src, months, listing, ...facts } = p;
    const ok = own.has(p.brand) ? (k) => brandOk('any') && brandOk(k) : (k) => cohort(`brand:${p.brand}`, k) >= min;
    const keep = (counts) => keepCounts(counts, METRICS, (k, v) => v >= min && ok(k));
    const e = keep(eng);
    const m = months ? Object.fromEntries(Object.entries(months).map(([k, v]) => [k, keep(v)]).filter(([, v]) => v)) : null;
    const out = { ...facts, ...(e ? { eng: e } : {}), ...(m && Object.keys(m).length ? { months: m } : {}) };
    if (!own.has(p.brand)) {
      // Competitors: keep what they publish (needs they are matched to, label facts, claim documentation),
      // never ayna's internal verdict on their reach or the page-vs-listing conflicts on their products.
      if (out.match) out.match = { needs: (out.match.needs || []).slice(0, 4).map((n) => ({ id: n.id, label: n.label })) };
      if (out.research) { const { conflicts: _conflicts, ...r } = out.research; out.research = r; }
      return out;
    }
    if (listing) out.listing = listing;
    const sAll = src && SOURCES.every((k) => !src[k] || src[k] >= min);
    return sAll && brandOk('opened') ? { ...out, src: keepCounts(src, SOURCES, () => true) } : out;
  });
}

/** Pure: benchmark categories with activity removed unless the same rule allows it. */
export function scopeCategories(categories, brands, { min = COHORT_MIN, cohort = cohortOf } = {}) {
  const own = new Set(brands || []);
  const brandOk = (metric) => [...own].some((b) => cohort(`brand:${b}`, metric) >= min);
  return (categories || []).map((c) => ({
    ...c,
    products: (c.products || []).map((p) => {
      const { eng, ...facts } = p;
      if (own.has(p.brand) && !brandOk('any')) return facts;
      const ok = own.has(p.brand) ? brandOk : (k) => cohort(`brand:${p.brand}`, k) >= min;
      const e = keepCounts(eng, METRICS, (k, v) => v >= min && ok(k));
      return e ? { ...facts, eng: e } : facts;
    }),
  }));
}

/** What a brand account is allowed to see, for the page to explain hidden numbers. */
export function privacyFor(brands, { min = COHORT_MIN, cohort = cohortOf } = {}) {
  const own = [...new Set(brands || [])];
  const ok = (metric) => own.some((b) => cohort(`brand:${b}`, metric) >= min);
  return {
    min,
    activityHidden: !ok('any'),
    metrics: Object.fromEntries(METRICS.map((m) => [m, ok('any') && ok(m)])),
    platform: Object.fromEntries([...METRICS, 'any'].map((m) => [m, cohort('all', m) >= min])),
  };
}
