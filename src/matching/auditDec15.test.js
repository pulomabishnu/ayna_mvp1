// Dec 15 full audit: regressions for the three matching fixes.
import { describe, it, expect } from 'vitest';
import { ALL_PRODUCTS, getProductMatchDetailsForProduct, getEcosystemSeedFromQuiz } from '../data/products.js';
import { buildProductProfile } from './productProfile.js';

const quiz = (fh) => ({ personalizationCompleted: true, fullHealthIntake: { personalizationCompleted: true, ...fh } });
const picks = (q) => getEcosystemSeedFromQuiz(q, null, { engine: 'v2' }).shelves.flatMap((s) => s.picks || []).map((p) => p.productId);

describe('Dec 15 audit', () => {
  it('a brand saying "stress" is not an anxiety claim (Embr Wave 2 stays secondary)', () => {
    const embr = ALL_PRODUCTS.find((p) => p.id === 'p-embr-labs-embr-wave-2');
    expect(buildProductProfile(embr).health_need_relevance['mood.general_anxiety'].relationship).toBe('secondary');
  });
  it('MiraLAX carries its label cautions for IBS and diarrhea', () => {
    const miralax = ALL_PRODUCTS.find((p) => /MiraLAX/.test(p.name));
    const d = getProductMatchDetailsForProduct(miralax, quiz({ lifeStageSelections: ['I get periods regularly'], supportSelections: ['Diarrhea', 'Constipation'], diagnosisSelections: ['IBS or another digestive condition'], age: 28 }), null, { engine: 'v2' });
    const text = (d.considerations || []).map((c) => c.text).join(' ');
    expect(text).toMatch(/irritable bowel syndrome/);
    expect(text).toMatch(/stop use and ask a doctor if you get diarrhea/);
  });
  it('Twentyeight Health birth control is not shown to someone in menopause who asked for a telehealth provider', () => {
    const ids = picks(quiz({ lifeStageSelections: ['I am post-menopause'], supportSelections: ['Finding a telehealth provider'], age: 66 }));
    expect(ids).not.toContain('d-twentyeight-health-birth-control-emergency-contr');
  });
  it('...but is when she asks for contraception', () => {
    const ids = picks(quiz({ lifeStageSelections: ['I get periods regularly'], supportSelections: ['Contraception'], age: 24 }));
    expect(ids).toContain('d-twentyeight-health-birth-control-emergency-contr');
  });
  it('a ginkgo supplement is held back for someone on warfarin (NCCIH bleeding risk)', () => {
    const q = quiz({ lifeStageSelections: ['I am in menopause'], supportSelections: ['Hot flashes'], age: 56, takesCurrent: 'Yes', currentMedicationItems: ['Warfarin'] });
    const ginkgo = ALL_PRODUCTS.filter((p) => /ginkgo/i.test(JSON.stringify(p.ingredients || '') + p.name));
    const ids = picks(q);
    for (const p of ginkgo) expect(ids).not.toContain(p.id);
  });
});
