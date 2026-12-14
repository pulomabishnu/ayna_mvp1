import { describe, it, expect } from 'vitest';
import { shouldAutoReload } from './skeletonReload.js';
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
describe('stuck loading recovery (AYNA-390)', () => {
  it('reloads once, then not again within a minute, so it can never loop', () => {
    const s = store();
    expect(shouldAutoReload(1000000, s)).toBe(true);
    expect(shouldAutoReload(1030000, s)).toBe(false);
    expect(shouldAutoReload(1070001, s)).toBe(true);
  });
  it('never reloads when storage is blocked', () => {
    expect(shouldAutoReload(1, { getItem() { throw new Error('blocked'); } })).toBe(false);
  });
});
