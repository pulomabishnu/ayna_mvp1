// Dec 16: regressions from the outside 100-profile matching audit (profiles #020, #030, #046, #054, #056, #060,
// #062, #086, #090). Each case failed before the fix.
import { describe, it, expect } from 'vitest';
import { getEcosystemSeedFromQuiz, getMatchCareFlags } from '../data/products.js';
import { isConceptionProduct } from './eligibility.js';

const quiz = (fh) => ({ personalizationCompleted: true, fullHealthIntake: { personalizationCompleted: true, ...fh } });
const seed = (q) => getEcosystemSeedFromQuiz(q, null, { engine: 'v2' });
const ids = (q) => seed(q).shelves.flatMap((s) => s.picks || []).map((p) => p.productId);
const shelf = (q, re) => (seed(q).shelves.find((s) => re.test(s.label || '')) || { picks: [] }).picks.map((p) => p.productId);

describe('Dec 16 matching audit', () => {
  it('#046 trying to conceive on isotretinoin: no conception products, and a prescriber note', () => {
    const q = quiz({ age: 30, lifeStageSelections: ['I am trying to conceive'], supportSelections: ['Fertility support', 'Prenatal or pregnancy support'], takesCurrent: 'Yes', currentMedicationItems: ['Isotretinoin'] });
    expect(ids(q).filter((id) => /proov-path|easyhome-lh|pregmate|surearly|proov-complete|perelel-conception/.test(id))).toEqual([]);
    expect(getMatchCareFlags(q, null, { engine: 'v2' }).notes.map((n) => n.code)).toContain('teratogen_ttc');
  });
  it('#060 / #090 pregnant or in menopause: no ovulation kits or conception programs, even if picked', () => {
    const preg = quiz({ age: 27, lifeStageSelections: ['I am pregnant'], supportSelections: ['Ovulation tracking or support'], trimester: 'First trimester' });
    const meno = quiz({ age: 52, lifeStageSelections: ['I am in menopause'], supportSelections: ['Ovulation tracking or support'] });
    for (const q of [preg, meno]) expect(ids(q).filter((id) => /proov|easyhome-lh|pregmate|surearly|initio|soonr/.test(id))).toEqual([]);
  });
  it('#086 warfarin: no cranberry products for recurrent UTIs (NHS)', () => {
    const q = quiz({ age: 54, lifeStageSelections: ['I am in menopause'], supportSelections: ['Recurrent UTI-like symptoms'], takesCurrent: 'Yes', currentMedicationItems: ['Warfarin'] });
    expect(ids(q)).not.toContain('p-cranberry-supplement');
  });
  it('#054 pregnant: no TENS devices (NHS); not pregnant: TENS still shows for cramps', () => {
    const preg = quiz({ age: 30, lifeStageSelections: ['I am pregnant'], supportSelections: ['Period cramps', 'Lower back pain'], trimester: 'Second trimester' });
    const reg = quiz({ age: 30, lifeStageSelections: ['I get periods regularly'], supportSelections: ['Period cramps'] });
    expect(ids(preg).filter((id) => /elaris-pod|tenscare/.test(id))).toEqual([]);
    expect(ids(reg).some((id) => /elaris-pod|tenscare/.test(id))).toBe(true);
  });
  it('#056 an urgent answer keeps the care-first banner and still shows products (founder, Dec 16)', () => {
    const q = quiz({ age: 30, lifeStageSelections: ['I am postpartum'], supportSelections: ['Postpartum recovery'], safetyConcern: 'Yes' });
    expect(seed(q).careFirst || getMatchCareFlags(q, null, { engine: 'v2' }).careFirst).toBeTruthy();
    expect(ids(q).some((id) => id.startsWith('p-'))).toBe(true);
  });
  it('#020 a vibrator described as "clitoral-focused" is not a concentration product', () => {
    const q = quiz({ age: 26, lifeStageSelections: ['My periods are irregular'], supportSelections: ['Difficulty concentrating'] });
    expect(shelf(q, /concentrat|focus/i)).not.toContain('p-oboo-woo');
  });
  it('#030 no periods + "Nothing right now" gets no everyday period basics; regular periods still do', () => {
    expect(seed(quiz({ age: 35, lifeStageSelections: ['I do not currently get periods'], supportSelections: ['Nothing right now'] })).everydayBasics).toBeFalsy();
    expect(seed(quiz({ age: 25, lifeStageSelections: ['I get periods regularly'], supportSelections: ['Nothing right now'] })).everydayBasics).toBe(true);
  });
  it('conception products are read from the name, not the category', () => {
    expect(isConceptionProduct({ name: 'Easy@Home 50 Ovulation Test Strips and 20 Pregnancy Test Strips Combo Kit' })).toBe(true);
    expect(isConceptionProduct({ name: 'Proov Clinical: F.A.S.T. Method, Path to Pregnancy' })).toBe(true);
    expect(isConceptionProduct({ name: 'Winx Health Early Pregnancy Tests' })).toBe(false);
    expect(isConceptionProduct({ name: 'Perelel Prenatal Pack' })).toBe(false);
  });
  it('pregnant + period products: pads, no tampons, cups or discs (founder decision)', () => {
    const q = quiz({ age: 27, lifeStageSelections: ['I am pregnant'], supportSelections: ['Period product support'], trimester: 'First trimester' });
    const got = ids(q);
    expect(got.filter((id) => /tampons\b|-cup\b|cup$|disc/.test(id))).toEqual([]);
    expect(got.some((id) => /pads|thinx|underwear/.test(id))).toBe(true);
  });
  it('urgent + pregnant + headache is a red flag: care on that shelf; urgent alone keeps products', () => {
    const red = quiz({ age: 35, lifeStageSelections: ['I am pregnant'], supportSelections: ['Headaches or migraines', 'Pregnancy-related discomfort'], trimester: 'Third trimester', safetyConcern: 'Yes' });
    const s = seed(red);
    const head = s.shelves.find((sh) => /headache|migraine/i.test(sh.label || ''));
    expect((head?.picks || []).filter((p) => p.productId.startsWith('p-'))).toEqual([]);
    expect(ids(red).some((id) => id.startsWith('p-'))).toBe(true); // the pregnancy-discomfort shelf still has products
  });
  it('a waitlist product never leads ahead of available ones', () => {
    const q = quiz({ age: 33, lifeStageSelections: ['My periods are irregular'], supportSelections: ['Irregular periods'] });
    const p = shelf(q, /irregular/i);
    if (p.includes('p-resa-rhythm-bracelet') && p.length > 1) expect(p[0]).not.toBe('p-resa-rhythm-bracelet');
  });
});
