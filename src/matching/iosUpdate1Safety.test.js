// iOS Update #1 matching safety (Dec 14). Real Dec 9 feedback, synthetic profiles, real catalog.
import { describe, it, expect } from 'vitest';
import { ALL_PRODUCTS } from '../data/products.js';
import { EMPTY } from '../mobile/data/intakeModel.js';
import { buildUserProfile } from './userProfile.js';
import { recommendationEligibilityForUser } from './gate.js';

const byId = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.id, p]));
const user = (over) => buildUserProfile({ ...EMPTY, ...over }, { catalog: ALL_PRODUCTS, now: Date.parse('2026-12-14T12:00:00Z') });
const base = { allergyStatus: 'No', takesCurrent: 'No', safetyConcern: 'No' };
const gate = (id, up) => recommendationEligibilityForUser(byId[id], up);

describe('Pomelo Care only for the stages it serves', () => {
  it('PCOS on hormonal birth control: excluded', () => {
    const up = user({ ...base, diagnosisSelections: ['PCOS'], lifeStageSelections: ['I use hormonal birth control'], supportSelections: ['Irregular periods'] });
    expect(gate('d-pomelo-care', up).decision).toBe('excluded');
  });
  it('regular periods, anxiety: excluded', () => {
    const up = user({ ...base, diagnosisSelections: ['None that I know of'], lifeStageSelections: ['I get periods regularly'], supportSelections: ['Anxiety or stress'] });
    expect(gate('d-pomelo-care', up).decision).toBe('excluded');
  });
  it.each([['I am pregnant'], ['I am trying to conceive'], ['I am postpartum'], ['I am in perimenopause']])('%s: not excluded', (stage) => {
    const up = user({ ...base, diagnosisSelections: ['None that I know of'], lifeStageSelections: [stage], supportSelections: ['Anxiety or stress'] });
    expect(gate('d-pomelo-care', up).decision).not.toBe('excluded');
  });
});

describe('Wholesome Story inositol (the other product in the Dec 9 report) is a PCOS product, not a stage product', () => {
  it('PCOS: not excluded on life stage', () => {
    const up = user({ ...base, diagnosisSelections: ['PCOS'], lifeStageSelections: ['I use hormonal birth control'], supportSelections: ['Irregular periods'] });
    expect(gate('p-inositol-wholesome', up).decision).not.toBe('excluded');
  });
  it('pregnant or in menopause: never pulled in by a stage rule', async () => {
    const { STAGE_SCOPE } = await import('../data/matching/stageScope.js');
    expect(STAGE_SCOPE['p-inositol-wholesome']).toBeUndefined();
  });
});

import { leadWithAffordable } from './ecosystem.js';
describe('a big-ticket item never leads or fills a shelf alone when something affordable qualifies', () => {
  const prof = new Map([['pod', { price: { amount: 2245 } }], ['mask', { price: { amount: 45 } }], ['app', { price: { is_free: true } }], ['ring', { price: { amount: 349 } }]]);
  const r = (id) => ({ productId: id });
  it('moves the affordable pick in front of the $2,245 pod', () => {
    const picks = [r('pod'), r('ring'), r('mask')];
    leadWithAffordable(picks, picks.slice(), prof, { shopping: {} });
    expect(picks.map((p) => p.productId)).toEqual(['mask', 'pod', 'ring']);
  });
  it('pulls in a qualified affordable option when the pod is the only pick', () => {
    const picks = [r('pod')];
    leadWithAffordable(picks, [r('pod'), r('app')], prof, { shopping: {} });
    expect(picks.map((p) => p.productId)).toEqual(['app', 'pod']);
  });
  it('leaves it alone when her budget covers it', () => {
    const picks = [r('pod'), r('mask')];
    leadWithAffordable(picks, picks.slice(), prof, { shopping: { budget: { min: 0, max: Infinity } } });
    expect(picks[0].productId).toBe('pod');
  });
  it('leaves it alone when nothing affordable qualifies', () => {
    const picks = [r('pod'), r('ring')];
    leadWithAffordable(picks, picks.slice(), prof, { shopping: {} });
    expect(picks.map((p) => p.productId)).toEqual(['pod', 'ring']);
  });
});

describe('Pomelo still shows when she asks for what it serves', () => {
  it('no periods, asks for ovulation support: not excluded', () => {
    const up = user({ ...base, diagnosisSelections: ['None that I know of'], lifeStageSelections: ['I do not currently get periods'], supportSelections: ['Ovulation tracking or support'] });
    expect(gate('d-pomelo-care', up).decision).not.toBe('excluded');
  });
});
