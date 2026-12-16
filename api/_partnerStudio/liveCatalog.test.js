/* global process */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { liveCatalog, buildCatalogQueries, _clearCatalogCache } from './live.js';

const reply = (rows) => ({ ok: true, json: async () => ({ columns: Object.keys(rows[0] || {}), results: rows.map((r) => Object.values(r)) }) });

describe('liveCatalog', () => {
  beforeEach(() => { process.env.POSTHOG_PERSONAL_API_KEY = 'phx_test'; _clearCatalogCache(); });
  afterEach(() => { delete process.env.POSTHOG_PERSONAL_API_KEY; });

  it('counts the app and the website, and leaves previews and Brand Studio out', () => {
    const q = buildCatalogQueries({ from: '2026-08-29', to: '2026-12-14' });
    expect(q.products).toContain("LIKE '%aynahealth.co%'");
    expect(q.products).toContain("LIKE 'capacitor://%'");
    expect(q.products).toContain("LIKE 'https://localhost%'");
    expect(q.products).toContain("NOT LIKE '%/brand-studio%'");
    expect(q.products).toContain('pdp_viewed');
  });

  it('maps rows to per-product, per-month, sources and traffic', async () => {
    const fetchImpl = async (_u, init) => {
      const sql = JSON.parse(init.body).query.query;
      if (sql.includes('toMonth')) return reply([{ pid: 'p-a', m: 12, seen: 3, opened: 2, detail: 1, buy: 1 }]);
      if (sql.includes('search_results')) return reply([{ pid: 'p-a', search: 1, browse: 1, total: 3 }]);
      if (sql.includes('pageviews')) return reply([{ people: 10, web: 8, app: 3, openers: 4, pageviews: 20 }]);
      return reply([{ pid: 'p-a', seen: 5, opened: 4, detail: 2, buy: 1 }, { pid: "bad'id", seen: 1, opened: 1, detail: 0, buy: 0 }]);
    };
    const out = await liveCatalog({ to: '2026-12-14' }, { fetchImpl, now: Date.parse('2026-12-14T12:00:00Z') });
    expect(out.available).toBe(true);
    expect(out.products['p-a']).toEqual({ seen: 5, opened: 4, detail: 2, buy: 1 });
    expect(out.products["bad'id"]).toBeUndefined();
    expect(out.months['p-a']['12'].opened).toBe(2);
    expect(out.sources['p-a']).toEqual({ search: 1, browse: 1, other: 1 });
    expect(out.traffic).toMatchObject({ people: 10, web: 8, app: 3, live: true, to: '2026-12-14' });
  });

  it('reports unavailable instead of zeros when PostHog fails', async () => {
    const out = await liveCatalog({ to: '2026-12-14' }, { fetchImpl: async () => ({ ok: false, status: 500 }) });
    expect(out.available).toBe(false);
  });

  it('is off without a key', async () => {
    delete process.env.POSTHOG_PERSONAL_API_KEY;
    expect((await liveCatalog()).reason).toBe('not_configured');
  });
});
