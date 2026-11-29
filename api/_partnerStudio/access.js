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
 * - Their own products keep a per-product number only when at least `min`
 *   different people are behind it (team rule: 100), and only while the brand
 *   as a whole reaches `min`.
 * - Other brands keep public facts only. Their activity is folded into one
 *   combined row per category, and only for categories with at least `min`
 *   different people behind that number, so no single competitor's numbers
 *   ever show and small groups never show at all.
 * - Website discovery sources follow the same rule; combined rows carry none.
 * `cohort(group, metric)` returns different people for 'brand:X' or 'cat:Y'.
 */
export function scopeCatalog(catalog, brands, { min = COHORT_MIN, cohort = cohortOf } = {}) {
  const own = new Set(brands || []);
  const brandOk = (metric) => [...own].some((b) => cohort(`brand:${b}`, metric) >= min);
  const out = [];
  const agg = new Map();
  for (const p of catalog || []) {
    const { eng, src, ...facts } = p;
    if (own.has(p.brand)) {
      const e = brandOk('any') ? keepCounts(eng, METRICS, (k, v) => v >= min && brandOk(k)) : undefined;
      const sAll = src && SOURCES.every((k) => !src[k] || src[k] >= min);
      out.push({ ...facts, ...(e ? { eng: e } : {}), ...(sAll && brandOk('opened') ? { src: keepCounts(src, SOURCES, () => true) } : {}) });
      continue;
    }
    out.push(facts);
    const k = p.category || 'other';
    const a = agg.get(k) || { id: `agg-${k}`, name: 'Other brands combined', brand: 'Other brands combined', category: k, partner: false, aggregate: true, members: 0, eng: { seen: 0, opened: 0, detail: 0, buy: 0 } };
    a.members += 1;
    for (const key of METRICS) a.eng[key] += Number(eng?.[key]) || 0;
    agg.set(k, a);
  }
  const combined = [];
  for (const a of agg.values()) {
    const e = keepCounts(a.eng, METRICS, (m) => cohort(`cat:${a.category}`, m) >= min);
    if (e) combined.push({ ...a, eng: e });
  }
  return [...out, ...combined];
}

/** Pure: benchmark categories with activity removed unless the same rule allows it. */
export function scopeCategories(categories, brands, { min = COHORT_MIN, cohort = cohortOf } = {}) {
  const own = new Set(brands || []);
  const brandOk = (metric) => [...own].some((b) => cohort(`brand:${b}`, metric) >= min);
  return (categories || []).map((c) => ({
    ...c,
    products: (c.products || []).map((p) => {
      const { eng, ...facts } = p;
      if (!own.has(p.brand) || !brandOk('any')) return facts;
      const e = keepCounts(eng, METRICS, (k, v) => v >= min && brandOk(k));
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
