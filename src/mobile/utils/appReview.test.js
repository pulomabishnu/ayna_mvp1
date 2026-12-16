import { describe, it, expect } from 'vitest';
import { shouldAsk } from './appReview.js';
const DAY = 86400000; const now = Date.parse('2026-12-20T12:00:00Z');
describe('App Store rating prompt rule', () => {
  it('waits for 3 days of use and 3 days since first open', () => {
    expect(shouldAsk({}, now)).toBe(false);
    expect(shouldAsk({ firstAt: now - DAY, days: ['a', 'b', 'c'] }, now)).toBe(false);
    expect(shouldAsk({ firstAt: now - 5 * DAY, days: ['a', 'b'] }, now)).toBe(false);
    expect(shouldAsk({ firstAt: now - 5 * DAY, days: ['a', 'b', 'c'] }, now)).toBe(true);
  });
  it('asks at most once every 30 days from our side', () => {
    expect(shouldAsk({ firstAt: now - 60 * DAY, days: ['a', 'b', 'c'], askedAt: now - 10 * DAY }, now)).toBe(false);
    expect(shouldAsk({ firstAt: now - 60 * DAY, days: ['a', 'b', 'c'], askedAt: now - 31 * DAY }, now)).toBe(true);
  });
});
