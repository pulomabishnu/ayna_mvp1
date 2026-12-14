import { describe, it, expect } from 'vitest';
import { quizContext } from '../utils/askQuizContext.js';

describe('Ask ayna sees the quiz parts a safe answer needs (Dec 14)', () => {
  it('includes stage, needs, conditions, allergies, medicines and avoided ingredients; drops "none" answers', () => {
    const out = quizContext({ lifeStageSelections: ['I use hormonal birth control'], supportSelections: ['Irregular periods'], diagnosisSelections: ['PCOS'], allergyItems: ['Latex'], takesCurrent: 'Yes', currentMedicationItems: [{ name: 'Metformin' }], avoidIngredients: ['Fragrance'] }).join(' ');
    expect(out).toContain('hormonal birth control');
    expect(out).toContain('PCOS');
    expect(out).toContain('Latex');
    expect(out).toContain('Metformin');
    expect(out).toContain('Fragrance');
    expect(quizContext({ diagnosisSelections: ['None that I know of'], takesCurrent: 'No' }).join(' ')).not.toMatch(/Diagnosed|Medicines/);
  });
  it('says medicines are unknown when she skipped the question', () => {
    expect(quizContext({ takesCurrent: '' })).toContain('Medicines: not answered.');
  });
});
