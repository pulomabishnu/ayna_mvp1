// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { cleanTerm, unrecognizedAllergyTerms, unrecognizedMedicationTerms, reportAllergyTerms } from './allergyTerms.js';
import { normalizeMedication } from '../matching/medications.js';
import { canonicalize } from '../matching/ontology.js';
import { LEARNED_ALLERGEN_SYNONYMS, LEARNED_MEDICATION_SYNONYMS } from '../matching/learnedAllergens.js';

describe('typed allergy words', () => {
  it('keeps only a short clean word, never anything identifying', () => {
    expect(cleanTerm('  Chamomile ')).toBe('chamomile');
    expect(cleanTerm('Beeswax')).toBe('beeswax');
    expect(cleanTerm('jane@x.com')).toBeNull();
    expect(cleanTerm('call 555 1234')).toBeNull();
    expect(cleanTerm('https://x.co')).toBeNull();
    expect(cleanTerm('my name is jane and i react to everything')).toBeNull();
    expect(cleanTerm('none')).toBeNull();
    expect(cleanTerm('ab')).toBeNull();
  });
  it('finds only words the matcher could not place', () => {
    const intake = { allergyStatus: 'Yes', allergyItems: ['Latex', 'perfume', 'Chamomile', 'chamomile', 'jane@x.com'] };
    expect(unrecognizedAllergyTerms(intake)).toEqual(['chamomile']);
    expect(unrecognizedAllergyTerms({ allergyStatus: 'No', allergyItems: ['Chamomile'] })).toEqual([]);
  });
  it('sends each word once per device, only when switched on, and never after Keep off or GPC', async () => {
    const fetcher = vi.fn(async () => ({ ok: true }));
    const intake = { allergyStatus: 'Yes', allergyItems: ['Chamomile', 'Beeswax'] };
    expect(reportAllergyTerms(intake, { fetcher, enabled: false })).toBeNull();
    window.localStorage.clear();
    expect(reportAllergyTerms(intake, { fetcher, enabled: true, blocked: () => true })).toBeNull();
    expect(fetcher).not.toHaveBeenCalled();
    await reportAllergyTerms(intake, { fetcher, enabled: true, blocked: () => false });
    expect(JSON.parse(fetcher.mock.calls[0][1].body)).toEqual({ terms: ['chamomile', 'beeswax'], medications: [] });
    expect(reportAllergyTerms(intake, { fetcher, enabled: true, blocked: () => false })).toBeNull();
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
  it('a word the team mapped is matched for future shoppers', () => {
    expect(canonicalize('chamomile', { kinds: ['allergen'] }).canonical_id).toBeNull();
    LEARNED_ALLERGEN_SYNONYMS.chamomile = 'topical_ingredients';
    try {
      expect(canonicalize('Chamomile', { kinds: ['allergen'] })).toMatchObject({ canonical_id: 'topical_ingredients', confidence: 0.95, method: 'learned' });
      expect(unrecognizedAllergyTerms({ allergyStatus: 'Yes', allergyItems: ['Chamomile'] })).toEqual([]);
    } finally { delete LEARNED_ALLERGEN_SYNONYMS.chamomile; }
  });
  it('finds medicine names ayna does not know, with doses removed', () => {
    const intake = { takesCurrent: 'Yes', currentMedicationItems: ['Zoloft 50mg', 'Veozah 45 mg daily', 'my doctor jane 555'] };
    expect(unrecognizedMedicationTerms(intake)).toEqual(['veozah']);
    expect(unrecognizedMedicationTerms({ takesCurrent: 'No', currentMedicationItems: ['Veozah'] })).toEqual([]);
  });
  it('a medicine the team mapped is recognized, with its interaction classes', () => {
    expect(normalizeMedication('Veozah').recognized).toBe(false);
    LEARNED_MEDICATION_SYNONYMS.veozah = 'sertraline'; // mechanics only: any known generic
    try {
      expect(normalizeMedication('Veozah')).toMatchObject({ recognized: true, generic: 'sertraline', matched_as: 'learned' });
    } finally { delete LEARNED_MEDICATION_SYNONYMS.veozah; }
  });
});
