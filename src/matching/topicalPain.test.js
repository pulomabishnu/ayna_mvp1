// Dec 1 2026: Puloma-approved topical pain relievers (Voltaren gel, menthol and lidocaine rubs) are
// recommendable; pills stay out, and the Voltaren label's pregnancy and medicine warnings still apply.
import { describe, it, expect } from 'vitest';
import { ALL_PRODUCTS } from '../data/products.js';
import { EMPTY } from '../mobile/data/intakeModel.js';
import { buildUserProfile } from './userProfile.js';
import { buildEcosystem } from './ecosystem.js';
import { evaluateSafety } from './score.js';
import { buildProductProfile } from './productProfile.js';
import { isPainkiller, recommendationEligibility } from './eligibility.js';

const user = (over) => buildUserProfile({ ...EMPTY, ...over }, { catalog: ALL_PRODUCTS });
const P = (id) => ALL_PRODUCTS.find((p) => p.id === id);
const VOLT = 'p-voltaren-arthritis-pain-gel';

describe('Puloma-approved topical pain relievers', () => {
  it('Voltaren gel is recommendable; Advil, Aleve and urinary pain pills are not', () => {
    expect(isPainkiller(P(VOLT))).toBe(false);
    expect(recommendationEligibility(P(VOLT)).eligible).toBe(true);
    for (const id of ['p-advil-ibuprofen-200', 'p-aleve-naproxen-220', 'p-winx-uti-pain-relief', 'p-cystex']) {
      const p = P(id);
      if (p) expect(recommendationEligibility(p).code, id).toBe('painkiller');
    }
    expect(isPainkiller({ id: 'x', name: 'Ibuprofen gel' })).toBe(true);
  });
  it('Voltaren is not recommended to someone who is pregnant', () => {
    const up = user({ age: '31', lifeStageSelections: ['I am pregnant'], supportSelections: ['Joint aches'] });
    const sh = buildEcosystem(up, ALL_PRODUCTS, { picksPerNeed: 10 }).shelves.find((s) => s.needId === 'pain.joint');
    expect((sh?.picks || []).map((p) => p.productId)).not.toContain(VOLT);
  });
  it('someone who listed a medicine sees the label line to ask a doctor or pharmacist first', () => {
    const up = user({ age: '55', lifeStageSelections: ['I am post-menopause'], supportSelections: ['Joint aches'], takesCurrent: 'Yes', currentMedicationItems: ['Levothyroxine'] });
    const r = evaluateSafety(buildProductProfile(P(VOLT)), up);
    expect(r.eligible).toBe(true);
    const texts = (r.cautions || []).map((c) => c.code);
    expect(texts).toContain('medication_label_ask');
  });
});
