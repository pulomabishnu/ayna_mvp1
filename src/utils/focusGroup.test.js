import { describe, it, expect } from 'vitest';
import { focusGroupWhen } from './focusGroup.js';

describe('focus group time', () => {
  it('shows Monday 8 PM in New York time', () => {
    expect(focusGroupWhen('2026-12-08T01:00:00.000Z')).toBe('Mon, Dec 7, 8 PM ET');
    expect(focusGroupWhen('2026-12-08T01:30:00.000Z')).toBe('Mon, Dec 7, 8:30 PM ET');
    expect(focusGroupWhen('')).toBe('');
  });
});
