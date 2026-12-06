import { describe, it, expect } from 'vitest';
import { journey, journeyInsight, categoryStanding, standingInsight, peerBenchmark, chartNotes } from './benchmarks.js';

const P = (id, brand, category, opened, buy = 0, seen = 0) => ({ id, brand, name: `${brand} ${id}`, category, eng: { seen, opened, detail: 0, buy } });

describe('journey', () => {
  it('shows rates only from 30+ people and never above 100%', () => {
    const small = journey({ seen: 10, opened: 4, detail: 1, buy: 1 });
    expect(small.every((s) => s.rate == null)).toBe(true);
    expect(small[1].small).toBe(true);
    const big = journey({ seen: 20, opened: 40, detail: 10, buy: 8 });
    expect(big[1].rate).toBeNull(); // opens outnumber appearances (tracked over different dates)
    expect(big[3].rate).toBe(20); // store clicks follow opens
    expect(journeyInsight(big)).toMatch(/product views/);
  });
});

describe('categoryStanding', () => {
  const catalog = [P('a1', 'A', 'pad', 25), P('a2', 'A', 'pad', 5), P('b1', 'B', 'pad', 50), P('c1', 'C', 'pad', 0), P('d1', 'D', 'cup', 5)];
  it('ranks among brands with views and gives share and average competitor', () => {
    const [pad] = categoryStanding(catalog, 'A');
    expect(pad.rank).toBe(2);
    expect(pad.activeBrands).toBe(2);
    expect(pad.share).toBe(37.5);
    expect(pad.avg).toBe(50);
    expect(pad.top.map((t) => t.id)).toEqual(['b1', 'a1', 'a2']);
    expect(standingInsight([pad])).toMatch(/#2 of 2/);
  });
  it('hides rank, share and average under 30 product views', () => {
    const [pad] = categoryStanding([P('a1', 'A', 'pad', 3), P('b1', 'B', 'pad', 13), P('c1', 'C', 'pad', 9)], 'A');
    expect(pad).toMatchObject({ rank: null, share: null, avg: null, early: true, need: 27, mine: 3 });
    expect(standingInsight([pad])).toMatch(/reach 30 product views \(you have 3\)/);
  });
  it('has no rank without views', () => {
    const [cup] = categoryStanding([...catalog, P('z1', 'Z', 'cup', 0)], 'Z');
    expect(cup.rank).toBeNull();
  });
});

describe('peerBenchmark', () => {
  it('waits for 30 views and 5 comparable brands', () => {
    expect(peerBenchmark([P('a', 'A', 'pad', 10, 1)], 'A')).toMatchObject({ ok: false, reason: 'you', need: 20 });
    const few = [P('a', 'A', 'pad', 40, 4), P('b', 'B', 'pad', 40, 4)];
    expect(peerBenchmark(few, 'A')).toMatchObject({ ok: false, reason: 'peers', peers: 1 });
  });
  it('rates by percentile', () => {
    const peers = [1, 2, 3, 4, 5].map((n) => P(`p${n}`, `B${n}`, 'pad', 100, n * 2));
    const r = peerBenchmark([P('a', 'A', 'pad', 100, 9), ...peers], 'A');
    expect(r).toMatchObject({ ok: true, value: 9, percentile: 80, status: 'Excellent', peers: 5 });
  });
});

describe('journey with mixed tracking dates', () => {
  it('gives no rate from appearances when they started later than opens', () => {
    const s = journey({ seen: 37, opened: 8, detail: 5, buy: 1 }, { seenSince: 'Oct 28' });
    expect(s[1].rate).toBeNull();
    expect(s[0].note).toBe('Since Oct 28');
  });
});

describe('chartNotes', () => {
  it('marks months (export) and weeks (live) with edits and research', () => {
    const months = [{ key: '10', label: 'Oct' }, { key: '11', label: 'Nov 1 to 27' }];
    expect(chartNotes(months, { edits: [{ createdAt: '2026-10-05T00:00:00Z', status: 'done' }, { createdAt: '2026-10-09T00:00:00Z', status: 'new' }], evidenceChecked: '2026-11-03' }))
      .toEqual([{ label: 'Oct', text: '2 edits sent, 1 live' }, { label: 'Nov 1 to 27', text: 'claim research added' }]);
    const weeks = [{ start: '2026-11-02', label: 'A' }, { start: '2026-11-09', label: 'B' }];
    expect(chartNotes(weeks, { edits: [{ createdAt: '2026-11-10T10:00:00Z' }] })).toEqual([{ label: 'B', text: '1 edit sent' }]);
  });
});

describe('priceLadder', () => {
  it('places the brand among category prices', async () => {
    const { priceLadder, ladderInsight } = await import('./benchmarks.js');
    const cat = [10, 20, 30, 40].map((v, i) => ({ id: `p${i}`, name: `P${i}`, brand: i === 3 ? 'A' : 'B', category: 'pad', facts: { price: v } }));
    const l = priceLadder(cat, 'A', 'pad');
    expect(l.median).toBe(25);
    expect(l.mine[0].percentile).toBe(75);
    expect(ladderInsight(l)).toMatch(/more than 75% of the 4/);
    expect(priceLadder(cat.slice(0, 2), 'A', 'pad')).toBeNull();
  });
});

describe('overviewInsights', () => {
  it('puts the fix first and a below-category quality score next', async () => {
    const { overviewInsights } = await import('./benchmarks.js');
    const catalog = [{ id: 'a', brand: 'A', category: 'pad', facts: {}, safety: {} }, { id: 'b', brand: 'B', category: 'pad', facts: { summary: 'x', price: 3, buyLink: 'u' }, safety: { latex: 'no' } }];
    const intel = { own: [catalog[0]], opportunities: [{ title: 'Fix this', action: { view: 'edit' } }] };
    const out = overviewInsights({ intel, catalog, brand: 'A' });
    expect(out.map((o) => o.id)).toEqual(['fix', 'quality']);
    expect(out[1].text).toMatch(/below your category/);
  });
});
