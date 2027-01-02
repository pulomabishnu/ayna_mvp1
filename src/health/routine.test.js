// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { saveActivity, recordActivity } from './dayPlan.js';
import { routineFor, autoTickWalks, blockOf, stepsToday } from './routine.js';
import { localDay } from './medications.js';

const day = (n) => { const d = new Date(2026, 11, 28); d.setDate(d.getDate() + n); return localDay(d); };
const NOW = new Date(2026, 11, 28, 10, 0);

describe('routine (Dec 27 ayna sync)', () => {
  beforeEach(() => localStorage.clear());
  it('splits her own plan into Morning / Afternoon / Night and counts today', () => {
    const a = saveActivity({ title: 'Magnesium', time: '08:00' }).activity;
    saveActivity({ title: '30 min walk', time: '14:00' });
    saveActivity({ title: 'Heat pad', time: '21:00' });
    recordActivity({ activityId: a.id, day: day(0), status: 'done', now: NOW });
    const r = routineFor(day(0), { now: NOW });
    expect(r.blocks.map((b) => b.name)).toEqual(['Morning', 'Afternoon', 'Night']);
    expect(r).toMatchObject({ done: 1, total: 3 });
    expect(r.week).toHaveLength(7);
    expect(blockOf('11:59')).toBe('Morning'); expect(blockOf('12:00')).toBe('Afternoon'); expect(blockOf('17:00')).toBe('Night'); expect(blockOf(null)).toBe('Any time');
  });
  it('nothing planned: no routine card', () => {
    expect(routineFor(day(0), { now: NOW })).toBeNull();
  });
  it('a planned walk ticks itself off at 7,000 steps today, never below, never twice', () => {
    saveActivity({ title: 'Evening walk', time: '18:00' });
    saveActivity({ title: 'Stretch', time: '21:00' });
    expect(autoTickWalks({ day: day(0), steps: 6999, now: NOW })).toEqual([]);
    expect(autoTickWalks({ day: day(0), steps: 7200, now: NOW })).toEqual(['Evening walk']);
    expect(autoTickWalks({ day: day(0), steps: 9000, now: NOW })).toEqual([]);
    expect(stepsToday([{ metric: 'steps', day: day(0), value: 4100 }], day(0))).toBe(4100);
  });
  it('nudges about a step she skipped 5 or more of the last 7 days', () => {
    const s = saveActivity({ title: 'Stretch', time: '09:00' }).activity;
    for (let n = 1; n <= 5; n += 1) recordActivity({ activityId: s.id, day: day(-n), status: 'skipped', now: NOW });
    expect(routineFor(day(0), { now: NOW }).nudge).toEqual({ title: 'Stretch', days: 7 });
  });
});
