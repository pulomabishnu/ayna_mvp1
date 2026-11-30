import { describe, it, expect } from 'vitest';
import { scopeCatalog } from './access.js';

describe('scopeCatalog listing text', () => {
  it('keeps listing text only on the brand’s own products', () => {
    const cat = [
      { id: 'a', brand: 'Mine', facts: {}, listing: { summary: 'Ours.' } },
      { id: 'b', brand: 'Other', facts: {}, listing: { summary: 'Theirs.' } },
    ];
    const out = scopeCatalog(cat, ['Mine'], { min: 0, cohort: () => 0 });
    expect(out[0].listing).toEqual({ summary: 'Ours.' });
    expect(out[1].listing).toBeUndefined();
  });
});
