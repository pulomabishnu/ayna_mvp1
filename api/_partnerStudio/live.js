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

const EXCLUDE = `coalesce(properties.is_internal, false) != true
    AND coalesce(person.properties.is_internal, false) != true
    AND coalesce(properties.$virt_is_bot, false) != true`;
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
