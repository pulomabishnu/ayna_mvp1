import { describe, it, expect } from 'vitest';
import { milestones } from './milestones.js';

const P = (id, opened, buy = 0) => ({ id, brand: 'A', name: `A ${id}`, category: 'pad', facts: {}, safety: {}, eng: { seen: 0, opened, detail: 0, buy } });

describe('milestones', () => {
  it('lists reached tiers and the next goal with progress', () => {
    const own = [P('a', 20, 1), P('b', 12)];
    const m = milestones({ intel: { brand: 'A', own, headline: { fullReach: 1 } }, catalog: own, edits: [{ status: 'done' }] });
    const keys = m.reached.map((r) => r.key);
    expect(keys).toEqual(expect.arrayContaining(['views-10', 'views-25', 'store-1', 'first-edit-live']));
    expect(keys).not.toContain('views-50');
    expect(keys).not.toContain('full-reach');
    expect(m.next[0]).toMatchObject({ key: 'views-50', have: 32, need: 50 });
    expect(m.next[1]).toMatchObject({ key: 'store-10', have: 1 });
  });
  it('says nothing is reached for a brand with no activity', () => {
    const m = milestones({ intel: { brand: 'A', own: [P('a', 0)], headline: { fullReach: 0 } }, catalog: [P('a', 0)] });
    expect(m.reached).toEqual([]);
    expect(m.next[0]).toMatchObject({ key: 'views-10', have: 0 });
  });
});
