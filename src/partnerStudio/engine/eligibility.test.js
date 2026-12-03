import { describe, it, expect } from 'vitest';
import { eligibilityAudit, brandEligibility, ALLERGY_ATTRS, PREFERENCE_ATTRS } from './eligibility.js';

// A built profile shape (what buildProductProfile returns), so tests pin the rules, not the catalog.
const profile = (over = {}) => ({
  product_id: 'p-x', name: 'X Balm', category: 'intimate-care', formats: ['topical'], ingested: false, herbal: false, is_digital: false,
  health_need_relevance: { 'vaginal.dryness': { relationship: 'strong', rule: 'marketed_for' } },
  status: { state: 'active' },
  safety: { hormones: 'no', details: { fragrance: { status: 'no' }, dyes: { status: 'no' }, latex: { status: 'no' }, essential_oils: { status: 'no' }, preservatives: { status: 'no' }, adhesives: { status: 'no' }, nickel: { status: 'no' }, parabens: { status: 'no' }, sulfates: { status: 'no' }, phthalates: { status: 'no' }, synthetic_materials: { status: 'no' }, animal_derived: { status: 'no' }, gluten: { status: 'not_applicable' }, soy: { status: 'not_applicable' }, dairy: { status: 'not_applicable' }, added_sugar: { status: 'not_applicable' }, artificial_sweeteners: { status: 'not_applicable' } } },
  passport: { known: { ingredients: true, pregnancy: true } },
  pregnancy: { overall: 'safe' },
  ingredient_keys: [], ingredient_classes: [], ingredients: ['shea'],
  access: {},
  ...over,
});
const withSafety = (patch) => { const p = profile(); return profile({ safety: { ...p.safety, details: { ...p.safety.details, ...patch } } }); };

describe('eligibility audit (real rules, no shoppers)', () => {
  it('a fully documented product can be recommended to every shopper', () => {
    const a = eligibilityAudit(profile());
    expect(a.status).toBe('eligible');
    expect(a.issues).toEqual([]);
    expect(a.needs[0]).toMatchObject({ id: 'vaginal.dryness', strengthLabel: 'Strong match' });
  });
  it('fragrance on an intimate product marketed for dryness is a blocker (ACOG rule)', () => {
    const a = eligibilityAudit(withSafety({ fragrance: { status: 'yes', source: 'catalog text' } }));
    expect(a.status).toBe('limited');
    expect(a.issues[0]).toMatchObject({ code: 'fragrance_vulvar', severity: 'blocker' });
    expect(a.issues[0].title).toMatch(/Vaginal dryness/i);
    expect(a.issues[0].source).toMatch(/acog\.org/);
  });
  it('an unknown allergen holds the product back; an unknown preference only ranks it lower', () => {
    const a = eligibilityAudit(withSafety({ dyes: { status: 'unknown' }, parabens: { status: 'unknown' } }));
    expect(a.sensitivities.find((s) => s.attr === 'dyes')).toMatchObject({ effect: 'held', kind: 'allergy' });
    expect(a.sensitivities.find((s) => s.attr === 'parabens')).toMatchObject({ effect: 'lower', kind: 'preference' });
    expect(a.issues.map((i) => i.code)).toEqual(['allergen_unknown', 'preference_unknown']);
  });
  it('a confirmed "contains" leaves the product out for shoppers who avoid it', () => {
    const a = eligibilityAudit(withSafety({ animal_derived: { status: 'yes' } }));
    expect(a.sensitivities.find((s) => s.attr === 'animal_derived').effect).toBe('excluded');
  });
  it('a recall makes the product not recommended', () => {
    expect(eligibilityAudit(profile({ status: { state: 'recalled' } })).status).toBe('not_eligible');
  });
  it('a swallowed herbal product needs the shopper’s medicines first', () => {
    const a = eligibilityAudit(profile({ category: 'supplement', formats: ['pill_capsule'], ingested: true, herbal: true, pregnancy: { overall: 'unknown' } }));
    expect(a.questions.map((q) => q.code)).toEqual(expect.arrayContaining(['medications', 'pregnancy_status']));
  });
  it('carries no shopper or person data', () => {
    const s = JSON.stringify(eligibilityAudit(withSafety({ dyes: { status: 'unknown' } })));
    expect(s).not.toMatch(/user|email|session|scenario|test shopper/i);
  });
  it('allergy and preference lists do not overlap', () => {
    expect(ALLERGY_ATTRS.filter((a) => PREFERENCE_ATTRS.includes(a))).toEqual([]);
  });
});

describe('brand roll-up', () => {
  it('groups issues by code with every affected product, worst first', () => {
    const p1 = { id: 'a', name: 'A', match: eligibilityAudit(withSafety({ dyes: { status: 'unknown' } })) };
    const p2 = { id: 'b', name: 'B', match: eligibilityAudit(withSafety({ dyes: { status: 'unknown' }, fragrance: { status: 'yes' } })) };
    const r = brandEligibility([p1, p2]);
    expect(r).toMatchObject({ total: 2, eligible: 0, limited: 2 });
    expect(r.groups[0].code).toBe('fragrance_vulvar');
    expect(r.groups.find((g) => g.code === 'allergen_unknown').products.map((x) => x.id)).toEqual(['a', 'b']);
  });
});
