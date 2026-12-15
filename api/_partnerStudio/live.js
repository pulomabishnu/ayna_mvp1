/* global process */
/**
 * Live shopper activity for Brand Studio, read from PostHog on the server with
 * a read-only personal API key (POSTHOG_PERSONAL_API_KEY, scope: query read).
 *
 * What it returns for one brand and one date range:
 * - totals: different people who saw, opened, went to a store from, or were
 *   recommended any of the brand's products. Each person counts once across
 *   the brand (the old per-product sum counted a person once per product).
 * - products: the same counts per product.
 * - sources: website opens by where they came from.
 * - recommendation share inputs: people who saw this brand on a recommendation
 *   shelf, and people who saw any recommendation in the same categories.
 *
 * Exclusions match the original export: ayna team accounts (on the event or
 * the person) and detected bots. Only counts leave this file: no person ids,
 * no properties, no health answers. Results are cached for 15 minutes.
 *
 * Without the key it reports { available: false, reason: 'not_configured' }
 * and the page falls back to the last export, labeled as such. Unavailable is
 * never shown as zero.
 */

const TTL = 15 * 60 * 1000;
const cache = new Map();
const ID = /^[a-z0-9][a-z0-9-]{0,120}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export const liveConfigured = () => Boolean(String(process.env.POSTHOG_PERSONAL_API_KEY || '').trim());

// Real shoppers only: the live website and the iPhone and Android apps (capacitor://localhost on iOS,
// https://localhost on Android). Vercel previews and local dev are the team testing, so they're left out.
const PAGE_URL = `coalesce(toString(properties.$current_url), '')`;
const WEB = `${PAGE_URL} LIKE '%aynahealth.co%'`;
const APP = `(${PAGE_URL} LIKE 'capacitor://%' OR ${PAGE_URL} LIKE 'https://localhost%')`;
const EXCLUDE = `coalesce(properties.is_internal, false) != true
    AND coalesce(person.properties.is_internal, false) != true
    AND coalesce(properties.$virt_is_bot, false) != true
    AND (${WEB} OR ${APP})
    AND ${PAGE_URL} NOT LIKE '%/brand-studio%'`;
const PID = `coalesce(nullIf(toString(properties.product_id), ''), nullIf(toString(properties.productId), ''))`;

const spanDays = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000) + 1;

/** Builds the HogQL for one brand and range. Inputs are validated, so nothing user-typed reaches the query. */
export function buildQueries({ productIds, categoryIds, from, to }) {
  const ids = (productIds || []).filter((x) => ID.test(x));
  const cats = (categoryIds || []).filter((x) => ID.test(x));
  if (!ids.length || !DAY.test(from) || !DAY.test(to)) return null;
  const list = (xs) => xs.map((x) => `'${x}'`).join(',');
  const window = `timestamp >= toDateTime('${from} 00:00:00') AND timestamp < toDateTime('${to} 00:00:00') + INTERVAL 1 DAY`;
  const events = `'product_card_viewed','product_card_opened','product_buy_now_clicked','pdp_retailer_clicked','recommendation_viewed'`;
  return {
    totals: `SELECT uniqIf(person_id, event = 'product_card_viewed') AS saw,
  uniqIf(person_id, event = 'product_card_opened') AS opened,
  uniqIf(person_id, event IN ('product_buy_now_clicked', 'pdp_retailer_clicked')) AS store,
  uniqIf(person_id, event = 'recommendation_viewed') AS rec,
  uniqIf(person_id, event = 'product_card_opened' AND toString(properties.source) = 'search_results') AS search,
  uniqIf(person_id, event = 'product_card_opened' AND toString(properties.source) IN ('explore', 'browse', 'category')) AS browse
FROM events WHERE event IN (${events}) AND ${window} AND ${EXCLUDE} AND ${PID} IN (${list(ids)})`,
    products: `SELECT pid, uniqIf(person_id, event = 'product_card_viewed') AS saw,
  uniqIf(person_id, event = 'product_card_opened') AS opened,
  uniqIf(person_id, event IN ('product_buy_now_clicked', 'pdp_retailer_clicked')) AS store,
  uniqIf(person_id, event = 'recommendation_viewed') AS rec
FROM (SELECT event, person_id, properties, ${PID} AS pid FROM events WHERE event IN (${events}) AND ${window} AND ${EXCLUDE})
WHERE pid IN (${list(ids)}) GROUP BY pid ORDER BY pid LIMIT 500`,
    // Trend: different people per week (ranges up to 45 days) or per month, across the brand.
    trend: `SELECT ${spanDays(from, to) <= 45 ? 'toStartOfWeek(timestamp, 1)' : 'toStartOfMonth(timestamp)'} AS bucket,
  uniqIf(person_id, event = 'product_card_viewed') AS saw,
  uniqIf(person_id, event = 'product_card_opened') AS opened,
  uniqIf(person_id, event IN ('product_buy_now_clicked', 'pdp_retailer_clicked')) AS store
FROM events WHERE event IN (${events}) AND ${window} AND ${EXCLUDE} AND ${PID} IN (${list(ids)}) GROUP BY bucket ORDER BY bucket LIMIT 60`,
    category: cats.length ? `SELECT uniq(person_id) AS people FROM events WHERE event = 'recommendation_viewed' AND ${window} AND ${EXCLUDE} AND toString(properties.category) IN (${list(cats)})` : null,
  };
}

async function hogql(query, { fetchImpl = fetch } = {}) {
  const host = String(process.env.POSTHOG_API_HOST || 'https://us.posthog.com').replace(/\/$/, '');
  const project = String(process.env.POSTHOG_PROJECT_ID || '434946').trim();
  const res = await fetchImpl(`${host}/api/projects/${encodeURIComponent(project)}/query/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${String(process.env.POSTHOG_PERSONAL_API_KEY).trim()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: { kind: 'HogQLQuery', query } }),
  });
  if (!res.ok) throw new Error(`posthog_${res.status}`);
  const j = await res.json();
  const cols = j.columns || [];
  return (j.results || []).map((row) => Object.fromEntries(cols.map((c, i) => [c, row[i]])));
}

/**
 * @param {{ brand: string, productIds: string[], categoryIds?: string[], from: string, to: string }} q
 * @param {{ fetchImpl?: typeof fetch, now?: number }} [opts]
 */
export async function livePerformance(q, { fetchImpl, now = Date.now() } = {}) {
  if (!liveConfigured()) return { available: false, reason: 'not_configured' };
  const queries = buildQueries(q);
  if (!queries) return { available: false, reason: 'bad_request' };
  const key = JSON.stringify([q.brand, q.from, q.to, (q.productIds || []).length]);
  const hit = cache.get(key);
  if (hit && now - hit.at < TTL) return hit.body;
  try {
    const [totals, products, category, trend] = await Promise.all([
      hogql(queries.totals, { fetchImpl }),
      hogql(queries.products, { fetchImpl }),
      queries.category ? hogql(queries.category, { fetchImpl }) : Promise.resolve([]),
      hogql(queries.trend, { fetchImpl }).catch(() => []),
    ]);
    const num = (v) => (v == null ? 0 : Number(v));
    const t = totals[0] || {};
    const body = {
      available: true,
      source: 'ayna app and website (PostHog)',
      refreshedAt: new Date(now).toISOString(),
      range: { from: q.from, to: q.to },
      totals: { saw: num(t.saw), opened: num(t.opened), store: num(t.store), rec: num(t.rec) },
      products: products.map((r) => ({ id: r.pid, saw: num(r.saw), opened: num(r.opened), store: num(r.store), rec: num(r.rec) })),
      sources: { search: num(t.search), browse: num(t.browse), other: Math.max(0, num(t.opened) - num(t.search) - num(t.browse)) },
      recommendation: { brandPeople: num(t.rec), categoryPeople: category[0] ? num(category[0].people) : null },
      trend: { unit: spanDays(q.from, q.to) <= 45 ? 'week' : 'month', points: trend.map((r) => ({ start: String(r.bucket).slice(0, 10), saw: num(r.saw), opened: num(r.opened), store: num(r.store) })) },
    };
    cache.set(key, { at: now, body });
    return body;
  } catch (e) {
    return { available: false, reason: 'unavailable', detail: String(e?.message || e).slice(0, 60) };
  }
}

/** Tests only. */
export const _clearLiveCache = () => cache.clear();

/* ── Live catalog activity (founder, Dec 14: "make sure the PostHog data is live, app and website").
   The same four counts the old export held per product (saw, opened, product page, store click), plus
   per-month counts, how website shoppers found each product, and platform-wide traffic, read live
   from PostHog for Aug 29 to today. The API swaps these in for the export rows, so every page
   (Overview, Your products, Competitors, Matching, the product panel) shows the same live numbers.
   The website and both apps count; previews and Brand Studio itself don't. Counts only, cached 15 minutes. */
export const LIVE_FROM = '2026-08-29';
const CATALOG_EVENTS = `'product_card_viewed','product_card_opened','pdp_viewed','product_buy_now_clicked','pdp_retailer_clicked'`;
const COUNTS = `uniqIf(person_id, event = 'product_card_viewed') AS seen,
  uniqIf(person_id, event = 'product_card_opened') AS opened,
  uniqIf(person_id, event = 'pdp_viewed') AS detail,
  uniqIf(person_id, event IN ('product_buy_now_clicked', 'pdp_retailer_clicked')) AS buy`;

export function buildCatalogQueries({ from, to }) {
  if (!DAY.test(from) || !DAY.test(to)) return null;
  const window = `timestamp >= toDateTime('${from} 00:00:00') AND timestamp < toDateTime('${to} 00:00:00') + INTERVAL 1 DAY`;
  const base = `SELECT event, person_id, properties, timestamp, ${PID} AS pid FROM events WHERE event IN (${CATALOG_EVENTS}) AND ${window} AND ${EXCLUDE}`;
  return {
    products: `SELECT pid, ${COUNTS} FROM (${base}) WHERE pid IS NOT NULL GROUP BY pid LIMIT 5000`,
    months: `SELECT pid, toMonth(timestamp) AS m, ${COUNTS} FROM (${base}) WHERE pid IS NOT NULL GROUP BY pid, m LIMIT 20000`,
    sources: `SELECT pid, uniqIf(person_id, toString(properties.source) = 'search_results') AS search,
  uniqIf(person_id, toString(properties.source) IN ('explore', 'browse', 'category')) AS browse,
  uniq(person_id) AS total
FROM (${base}) WHERE event = 'product_card_opened' AND pid IS NOT NULL GROUP BY pid LIMIT 5000`,
    traffic: `SELECT uniq(person_id) AS people,
  uniqIf(person_id, ${WEB}) AS web,
  uniqIf(person_id, ${APP}) AS app,
  uniqIf(person_id, event = 'product_card_opened') AS openers,
  countIf(event = '$pageview' AND ${WEB}) AS pageviews
FROM events WHERE ${window} AND ${EXCLUDE} AND event NOT LIKE 'partner_studio%' AND event NOT LIKE 'brand_studio%'`,
  };
}

const catalogCache = new Map();

/** @returns {Promise<{available: boolean, range?: {from: string, to: string}, refreshedAt?: string, products?: Record<string, object>, months?: Record<string, object>, sources?: Record<string, object>, traffic?: object, reason?: string}>} */
export async function liveCatalog({ from = LIVE_FROM, to } = {}, { fetchImpl, now = Date.now() } = {}) {
  if (!liveConfigured()) return { available: false, reason: 'not_configured' };
  const today = to || new Date(now).toISOString().slice(0, 10);
  const qs = buildCatalogQueries({ from, to: today });
  if (!qs) return { available: false, reason: 'bad_request' };
  const key = `${from}|${today}`;
  const hit = catalogCache.get(key);
  if (hit && now - hit.at < TTL) return hit.body;
  try {
    const [products, months, sources, traffic] = await Promise.all([
      hogql(qs.products, { fetchImpl }),
      hogql(qs.months, { fetchImpl }),
      hogql(qs.sources, { fetchImpl }).catch(() => []),
      hogql(qs.traffic, { fetchImpl }).catch(() => []),
    ]);
    const n = (v) => (v == null ? 0 : Number(v));
    const four = (r) => ({ seen: n(r.seen), opened: n(r.opened), detail: n(r.detail), buy: n(r.buy) });
    const byId = {};
    for (const r of products) if (ID.test(String(r.pid))) byId[r.pid] = four(r);
    const byMonth = {};
    for (const r of months) {
      if (!ID.test(String(r.pid))) continue;
      (byMonth[r.pid] ||= {})[String(n(r.m))] = four(r);
    }
    const src = {};
    for (const r of sources) {
      if (!ID.test(String(r.pid))) continue;
      const s = n(r.search); const b = n(r.browse);
      src[r.pid] = { search: s, browse: b, other: Math.max(0, n(r.total) - s - b) };
    }
    const t = traffic[0] || null;
    const body = {
      available: true,
      range: { from, to: today },
      refreshedAt: new Date(now).toISOString(),
      products: byId,
      months: byMonth,
      sources: src,
      traffic: t ? { from, to: today, people: n(t.people), web: n(t.web), app: n(t.app), openers: n(t.openers), pageviews: n(t.pageviews), live: true } : null,
    };
    catalogCache.set(key, { at: now, body });
    return body;
  } catch (e) {
    return { available: false, reason: 'unavailable', detail: String(e?.message || e).slice(0, 60) };
  }
}

/** Tests only. */
export const _clearCatalogCache = () => catalogCache.clear();
