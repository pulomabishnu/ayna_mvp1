import { describe, it, expect, afterEach } from 'vitest';
import { setEngRange, ENG_RANGE } from './engagement.js';
import { monthlyTrend, applyDates, lastMonthKey } from './scope.js';

describe('live date range', () => {
  afterEach(() => setEngRange({ to: '2026-11-27', live: false }));

  it('moves labels and months to the live end date, Jan 2027 after Dec 2026', () => {
    setEngRange({ to: '2027-01-10', live: true });
    expect(ENG_RANGE).toContain('Jan 10');
    expect(lastMonthKey()).toBe('1');
    const t = monthlyTrend([{ months: { 11: { seen: 1 }, 12: { seen: 2 }, 1: { seen: 3 } } }]);
    expect(t.map((p) => p.key)).toEqual(['11', '12', '1']);
    expect(t[1].label).toBe('Dec');
    expect(t[2].label).toBe('Jan 1 to 10');
  });

  it('a December date filter uses the live December counts', () => {
    setEngRange({ to: '2026-12-31', live: true });
    const data = { catalog: [{ id: 'a', months: { 11: { seen: 1, opened: 1 }, 12: { seen: 4, opened: 2 } } }] };
    const out = applyDates(data, { from: '2026-12-01', to: '2026-12-31' });
    expect(out.coverage.kind).toBe('some');
    expect(out.data.catalog[0].eng.seen).toBe(4);
  });
});
