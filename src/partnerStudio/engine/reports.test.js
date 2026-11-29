import { describe, it, expect } from 'vitest';
import { discoveryFor } from './discovery.js';
import { readinessFor } from './readiness.js';
import { brandSnapshot, marketRollup } from './market.js';
import { buildBrief, briefCsv, briefText } from './brief.js';
import { privacyFor, scopeCatalog, scopeCategories } from '../../../api/_partnerStudio/access.js';

const catalog = [
  { id: 'a1', name: 'Acme Pad', brand: 'Acme', category: 'pad', eng: { seen: 2, opened: 12, detail: 3, buy: 4 }, src: { search: 2, browse: 8, other: 1 } },
  { id: 'a2', name: 'Acme Cup', brand: 'Acme', category: 'cup', eng: { seen: 0, opened: 3, detail: 0, buy: 0 } },
  { id: 'b1', name: 'Beta Pad', brand: 'Beta', category: 'pad', eng: { seen: 1, opened: 20, detail: 5, buy: 2 }, src: { search: 10, browse: 5, other: 0 } },
  { id: 'c1', name: 'Cee Lube', brand: 'Cee', category: 'lube', eng: { seen: 0, opened: 7, detail: 1, buy: 1 }, src: { search: 0, browse: 3, other: 0 } },
];

describe('discoveryFor', () => {
  it('splits search, browse and other for the brand, its category peers and everyone', () => {
    const d = discoveryFor(catalog, 'Acme');
    expect(d.me).toMatchObject({ search: 2, browse: 8, other: 1, total: 11 });
    expect(d.peers).toMatchObject({ search: 10, browse: 5, total: 15 });
    expect(d.everyone.total).toBe(18);
    expect(d.products[0].id).toBe('a1');
  });
});

describe('readinessFor', () => {
  const b = {
    skus: [{ id: 's1', name: 'One', price: 10, inScope: true }, { id: 's2', name: 'Two', inScope: false }],
    competitors: [{ sku: 's1', materials: 'complete', instructions: 'missing', freshness: 'current', completeness: 80 }],
    categories: [{ skus: [{ sku: 's1', selected: 2, insufficient_info: 1 }] }],
  };
  it('marks facts on file, missing or not checked and lists the gaps', () => {
    const r = readinessFor(b);
    const one = r.products[0];
    expect(one.checks).toEqual({ price: true, materials: true, instructions: false, fresh: true, engine: false, need: true });
    expect(one.score).toBe(67);
    expect(r.products[1].checks.materials).toBeNull();
    expect(r.products[1].score).toBeNull();
    expect(r.products[1].partial).toBe(true);
    expect(r.score).toBe(67);
    expect(r.gaps.map((g) => g.key)).toEqual(['price', 'instructions', 'engine']);
  });
  it('handles a brand with nothing on file', () => {
    expect(readinessFor({})).toEqual({ products: [], score: null, gaps: [] });
  });
});

describe('scopeCatalog (brand accounts)', () => {
  // min: 0 isolates the folding logic; the minimum-people rule is tested below.
  const scoped = scopeCatalog(catalog, ['Acme'], { min: 0 });
  it('keeps own activity and removes every other brand’s per-product numbers', () => {
    expect(scoped.find((p) => p.id === 'a1').eng.opened).toBe(12);
    for (const p of scoped.filter((x) => x.brand !== 'Acme' && !x.aggregate)) {
      expect(p.eng).toBeUndefined();
      expect(p.src).toBeUndefined();
    }
  });
  it('folds other brands into one combined row per category so totals still add up', () => {
    const full = marketRollup(catalog, 'Acme');
    const part = marketRollup(scoped, 'Acme');
    const pad = (rows) => rows.find((r) => r.id === 'pad');
    expect(pad(part).opened).toBe(pad(full).opened);
    expect(pad(part).myShare).toBe(pad(full).myShare);
    expect(pad(part).products).toBe(2);
    expect(pad(part).brandCount).toBe(2);
    // Combined rows never carry discovery sources.
    expect(discoveryFor(scoped, 'Acme').peers.total).toBe(0);
  });
  it('hides ranks once competitors are combined', () => {
    const s = brandSnapshot(scoped, 'Acme');
    expect(s.viewRank).toBeNull();
    expect(s.activeBrands).toBeNull();
    expect(s.brandCount).toBe(3);
  });
  it('strips other brands’ activity from benchmark categories', () => {
    const cats = scopeCategories([{ id: 'pad', products: [catalog[0], catalog[2]] }], ['Acme'], { min: 0 });
    expect(cats[0].products[0].eng).toBeDefined();
    expect(cats[0].products[1].eng).toBeUndefined();
  });
});

describe('minimum-people rule for brand accounts (off by default; mechanism kept for min 100)', () => {
  it('hides every activity number when the brand has fewer than 100 people behind it', () => {
    const scoped = scopeCatalog(catalog, ['Acme'], { min: 100, cohort: () => 40 });
    expect(scoped.some((p) => p.eng || p.src)).toBe(false);
    expect(scoped.some((p) => p.aggregate)).toBe(false);
    expect(privacyFor(['Acme'], { min: 100, cohort: () => 40 }).activityHidden).toBe(true);
    expect(scopeCategories([{ id: 'pad', products: [catalog[0]] }], ['Acme'], { min: 100, cohort: () => 40 })[0].products[0].eng).toBeUndefined();
  });
  it('shows a product number only when that number has 100 people behind it', () => {
    const big = [{ id: 'a1', name: 'Acme Pad', brand: 'Acme', category: 'pad', eng: { seen: 250, opened: 120, detail: 30, buy: 0 }, src: { search: 20, browse: 100, other: 0 } }];
    const scoped = scopeCatalog(big, ['Acme'], { min: 100, cohort: () => 500 });
    expect(scoped[0].eng).toEqual({ seen: 250, opened: 120 });
    expect(scoped[0].src).toBeUndefined();
    const p = privacyFor(['Acme'], { min: 100, cohort: (g, m) => (m === 'buy' ? 20 : 500) });
    expect(p.activityHidden).toBe(false);
    expect(p.metrics).toEqual({ seen: true, opened: true, detail: true, buy: false });
  });
  it('drops combined competitor rows for categories under 100 people', () => {
    const scoped = scopeCatalog(catalog, ['Acme'], { min: 100, cohort: (g) => (g === 'cat:pad' ? 150 : g.startsWith('brand:') ? 150 : 10) });
    const rows = scoped.filter((p) => p.aggregate);
    expect(rows.map((r) => r.category)).toEqual(['pad']);
    expect(rows[0].src).toBeUndefined();
  });
  it('with the rule on, fails closed for brands not in the cohort table', () => {
    expect(privacyFor(['BUNI'], { min: 100 }).activityHidden).toBe(true);
    expect(privacyFor(['Some Unknown Brand'], { min: 100 }).activityHidden).toBe(true);
  });
  it('is off by default (Nov 29): brands see their own activity', () => {
    expect(privacyFor(['BUNI'])).toMatchObject({ min: 0, activityHidden: false });
    expect(scopeCatalog(catalog, ['Acme']).find((p) => p.id === 'a1').eng.opened).toBe(12);
  });
});

describe('monthly brief', () => {
  const data = { catalog, categories: [] };
  const b = { brand: 'Acme', name: 'Acme', skus: [], actions: [{ id: 'x', title: 'Send ingredients', action: 'Send the list.' }] };
  it('uses the same numbers in the page model, the text and the CSV', () => {
    const x = buildBrief(data, b);
    expect(x.s.tot).toMatchObject({ opened: 15, buy: 4, detail: 3, seen: 2 });
    expect(x.top.id).toBe('a1');
    const text = briefText(x);
    expect(text).toContain('Product card opens: 15');
    expect(text).toContain('Clicks to retailer: 4 (clicks, not purchases)');
    expect(text).toContain('Product match simulation (synthetic shopping scenarios, not actual activity)');
    expect(text).toContain('1. Send ingredients');
    const csv = briefCsv(x).split('\n');
    expect(csv[0]).toBe('"section","metric","value"');
    expect(csv).toContain('"activity","product_card_opens","15"');
    expect(csv).toContain('"discovery","from_search","2"');
  });
  it('drops actions marked done', () => {
    expect(buildBrief(data, b, { x: 'done' }).actions).toEqual([]);
  });
});

describe('competitive pages', async () => {
  const { infoGaps, retailMatrix, storeOf, advantageRows, needOwnership } = await import('./competitive.js');
  const cat = [
    { id: 'm1', name: 'Mine One', brand: 'Me', category: 'pad', facts: { price: 10, stores: ['Amazon', 'me.com'], ingredients: true, howToUse: false, warnings: true, image: true, summary: true, whoItsFor: false, buyLink: true } },
    { id: 'o1', name: 'Other One', brand: 'Them', category: 'pad', facts: { price: 8, stores: ['Target', 'Amazon'], ingredients: true, howToUse: true, warnings: true, image: true, summary: true, whoItsFor: true, buyLink: true } },
    { id: 'o2', name: 'Other Two', brand: 'Them', category: 'pad', facts: { price: null, stores: ['Target'], ingredients: false, howToUse: true, warnings: false, image: true, summary: true, whoItsFor: true, buyLink: false } },
    { id: 'x1', name: 'Elsewhere', brand: 'Far', category: 'cup', facts: { price: 30, stores: ['Walmart'], ingredients: true, howToUse: true, warnings: true, image: true, summary: true, whoItsFor: true, buyLink: true } },
  ];
  it('compares listing fields only with products in the same categories', () => {
    const g = infoGaps(cat, 'Me');
    expect(g.peerCount).toBe(2);
    expect(g.rows[0].checks.howToUse).toBe(false);
    expect(g.peerRate.howToUse).toBe(100);
    expect(g.gaps[0].key).toBe('howToUse');
  });
  it('groups store names and finds stores that carry similar products but not yours', () => {
    expect(storeOf('amazon.com')).toBe('Amazon');
    expect(storeOf('helloneycher.com')).toBe('Brand site');
    const r = retailMatrix(cat, 'Me');
    expect(r.rows[0].has.Amazon).toBe(true);
    expect(r.openings).toEqual(['Target']);
  });
  it('marks the best value per column and skips columns where every product ties', () => {
    const card = { sku: 'a', name: 'A', brand: 'Me', price: 10, completeness: 80, materials: 'complete', instructions: 'present', freshness: 'stale', peers: [{ sku: 'b', name: 'B', brand: 'X', price: 12, completeness: 60, materials: 'complete', instructions: 'missing', freshness: 'stale' }] };
    const cats = [{ id: 'c', k: 3, products: [{ id: 'a', brand: 'Me' }, { id: 'b', brand: 'X' }], rows: [{ need: 'n', p: [1] }] }];
    const a = advantageRows(card, cats);
    expect(a.best.price).toBe(10);
    expect(a.best.materials).toBeUndefined();
    expect(a.rows[1].selections).toBe(1);
    expect(a.wins).toContain('Price');
    expect(a.behind).toContain('Simulated selections');
  });
  it('works out who leads each shopper need from the simulation rows', () => {
    const cats = [{ id: 'c', label: 'C', k: 3, needs: ['n1', 'n2'], products: [{ id: 'a', brand: 'Me' }, { id: 'b', brand: 'X' }], rows: [{ need: 'n1', p: [0, 1] }, { need: 'n1', p: [1] }, { need: 'n2', p: [] }] }];
    const n = needOwnership(cats, 'Me');
    expect(n[0]).toMatchObject({ need: 'n1', mine: 1, slots: 3, share: 33.3, leader: { brand: 'X', n: 2 } });
    expect(n[1].mine).toBe(0);
  });
});
