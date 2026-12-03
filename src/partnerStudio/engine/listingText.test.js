import { describe, it, expect } from 'vitest';
import { listingText, listingString } from './listingText.js';

describe('listingText', () => {
  it('reads ingredients from safety.materials when the top-level field is empty', () => {
    const t = listingText({ summary: 'Pads.', safety: { materials: 'Organic cotton.', allergens: 'Fragrance-free.' } });
    expect(t.ingredients).toBe('Organic cotton.');
    expect(t.allergen_info).toBe('Fragrance-free.');
  });
  it('keeps steps and lists, and drops empty fields', () => {
    const t = listingText({ howToUse: { intro: 'Per the brand:', steps: ['Open.', 'Use.'] }, whoItsFor: ['A', 'B'], warnings: [] });
    expect(listingString(t.howToUse)).toBe('Per the brand:\n1. Open.\n2. Use.');
    expect(listingString(t.whoItsFor)).toBe('A\nB');
    expect(t.warnings).toBeUndefined();
    expect(t.price).toBeUndefined();
  });
});
