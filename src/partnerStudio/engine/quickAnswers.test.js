import { describe, expect, it } from 'vitest';
import { fixtureSnapshot } from './fixture.js';
import { quickAnswer } from './quickAnswers.js';
import { suggestionsFor } from '../askContext.js';

describe('quickAnswer', () => {
  const snap = fixtureSnapshot();
  const [name, raw] = Object.entries(snap.brands).find(([, x]) => (x.categories || []).length);
  const b = { name, ...raw };
  const data = { ...snap, catalog: snap.catalog || [] };
  it('answers every suggested question with a headline and no em dashes', () => {
    for (const view of ['overview', 'products', 'market', 'share', 'losses']) {
      for (const q of suggestionsFor(view)) {
        const a = quickAnswer(q, data, b);
        expect(a, q).toMatch(/^\*\*.+\*\*/);
        expect(a).not.toMatch(/—/);
      }
    }
  });
  it('returns null for questions it does not know', () => {
    expect(quickAnswer('What is the weather?', data, b)).toBeNull();
  });
});
