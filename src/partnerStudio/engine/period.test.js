import { describe, it, expect } from 'vitest';
import { rangeFor, previousRange, safeRate, safeChange, isIsoDate, rangeLabel, MIN_FOR_RATE } from './period.js';
import { buildDigest } from './digest.js';

describe('date periods', () => {
  it('presets end today and are inclusive', () => {
    expect(rangeFor('7d', '2026-12-03')).toEqual({ from: '2026-11-27', to: '2026-12-03', days: 7 });
    expect(rangeFor('90d', '2026-12-03').from).toBe('2026-09-05');
    expect(rangeFor('month', '2026-12-03')).toEqual({ from: '2026-12-01', to: '2026-12-03', days: 3 });
  });
  it('last month works across the year boundary', () => {
    expect(rangeFor('last_month', '2027-01-15')).toEqual({ from: '2026-12-01', to: '2026-12-31', days: 31 });
    expect(rangeFor('last_month', '2026-03-10')).toEqual({ from: '2026-02-01', to: '2026-02-28', days: 28 });
  });
  it('custom swaps reversed dates, clamps the future and rejects bad input', () => {
    expect(rangeFor('custom', '2026-12-03', { from: '2026-11-20', to: '2026-11-01' })).toEqual({ from: '2026-11-01', to: '2026-11-20', days: 20 });
    expect(rangeFor('custom', '2026-12-03', { from: '2026-11-20', to: '2027-01-01' }).to).toBe('2026-12-03');
    expect(rangeFor('custom', '2026-12-03', { from: '2026-02-30', to: '2026-03-01' })).toBeNull();
    expect(isIsoDate("2026-01-01' OR 1=1")).toBe(false);
  });
  it('previous period has the same length and ends the day before', () => {
    expect(previousRange({ from: '2026-11-27', to: '2026-12-03', days: 7 })).toEqual({ from: '2026-11-20', to: '2026-11-26', days: 7 });
  });
  it('labels read like a person wrote them', () => { expect(rangeLabel({ from: '2026-08-29', to: '2026-11-27' })).toBe('Aug 29 to Nov 27'); });
});

describe('statistical floors', () => {
  it('no rate under 30 shoppers, never a misleading number', () => {
    expect(safeRate(7, 29)).toEqual({ value: null, ok: false, reason: 'too_few' });
    expect(safeRate(10, MIN_FOR_RATE)).toEqual({ value: 33.3, ok: true });
    expect(safeRate(null, 40).ok).toBe(false);
  });
  it('period comparisons need 30 on both sides', () => {
    expect(safeChange(40, 20).ok).toBe(false);
    expect(safeChange(45, 30)).toMatchObject({ ok: true, pct: 50, diff: 15 });
  });
});

describe('weekly summary', () => {
  const intel = { brand: 'Moon', opportunities: [{ id: 'x', severity: 'fix', title: 'Two products are hidden', todo: 'Confirm it.' }] };
  it('a quiet week says so in one line', () => {
    const d = buildDigest({ intel: { brand: 'Moon', opportunities: [] }, weekOf: '2026-12-07' });
    expect(d.empty).toBe(true);
    expect(d.text).toBe('Nothing changed for Moon this week.');
  });
  it('includes only real items, top fix first', () => {
    const d = buildDigest({ intel, edits: [{ title: 'Salve', status: 'done' }], alerts: [{ text: 'Sun Gel: price lowered from $30.00 to $25.00' }], weekOf: '2026-12-07' });
    expect(d.subject).toBe('Brand Studio: two products are hidden');
    expect(d.sections.map((s) => s.title)).toEqual(['Top fixes', 'Your edits', 'In your categories']);
    expect(d.text).not.toMatch(/Shopper activity/);
  });
});
