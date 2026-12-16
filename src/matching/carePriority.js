// Care-first rules live outside a product score, so every matching surface agrees.
// Clinical sources: ACOG bleeding in pregnancy, https://www.acog.org/womens-health/faqs/bleeding-during-pregnancy
// These are navigation prompts, not a diagnosis or treatment recommendation.
// Asking for period products is not, on its own, a report of bleeding.
// The care-first rule only triggers from a selected bleeding symptom.
const BLEEDING_SYMPTOMS = new Set(['cycle.spotting', 'period.heavy', 'period.light']);
const RELATED_SHELVES = new Set([...BLEEDING_SYMPTOMS, 'period.product_support']);
export function pregnancyBleedingCare(up) {
  const hasBleeding = (up?.healthIntent?.needs || []).some(n => BLEEDING_SYMPTOMS.has(n.id));
  if (!up?.safety?.pregnant || !hasBleeding) return null;
  const pelvicPain = (up.healthIntent.needs || []).some(n => n.id === 'pain.pelvic');
  return {
    code: 'pregnancy_bleeding',
    source: 'https://www.acog.org/womens-health/faqs/bleeding-during-pregnancy',
    title: 'Pregnancy bleeding needs medical assessment',
    text: pelvicPain
      ? 'Bleeding or spotting with pelvic pain during pregnancy needs prompt medical assessment. Contact your ob-gyn or maternity care team now. Severe pain, heavy bleeding, fainting or dizziness warrants emergency care. ayna cannot determine the cause.'
      : 'Contact your ob-gyn or maternity care team about any bleeding or spotting during pregnancy. Heavy bleeding, severe pain, fainting or dizziness warrants emergency care. ayna cannot determine the cause.',
  };
}
// Do not market symptom-management products as care for active pregnancy bleeding.
// Pelvic pain is also withheld when accompanying bleeding is reported.
/**
 * Founder decision (Ameera, Nov 15): some needs get care guidance, not products.
 * Fatigue: no energy supplements or iron by default; sleep products only when she picked a sleep need
 * (that shows on its own sleep shelf). Unexplained abdominal pain: guidance first.
 * Sources read Nov 15: MedlinePlus "Fatigue" (https://medlineplus.gov/ency/article/003088.htm) and
 * "Abdominal pain" (https://medlineplus.gov/ency/article/003120.htm).
 */
export const CARE_GUIDANCE = {
  'energy.fatigue': {
    code: 'fatigue_check',
    text: 'Tiredness has many possible causes, like low iron, thyroid problems, poor sleep or low mood. If rest doesn\u2019t help, a clinician can check, often with a simple blood test. Get help right away if it comes with confusion, dizziness or thoughts of harming yourself.',
    source: { label: 'MedlinePlus: Fatigue', url: 'https://medlineplus.gov/ency/article/003088.htm' },
  },
  'pain.abdominal': {
    code: 'abdominal_check',
    text: 'Most belly pain isn\u2019t serious. If it doesn\u2019t improve in 24 to 48 hours, check with a clinician. Get help right away for sudden, sharp pain or a hard, tender belly. Period cramps, bloating and constipation each have their own options in the quiz.',
    source: { label: 'MedlinePlus: Abdominal pain', url: 'https://medlineplus.gov/ency/article/003120.htm' },
  },
};

// Dec 14 (Ameera, Update #1 decision: belly pain in pregnancy gets pregnancy guidance, not routine products).
// Red flags from NHS "Stomach pain in pregnancy" (reviewed Nov 2024), read Dec 14; UK phone numbers left out.
const PREGNANCY_ABDOMINAL = {
  code: 'pregnancy_abdominal_check',
  text: 'Belly pain in pregnancy should be checked with your ob-gyn, midwife or maternity care team. Contact them right away if it comes with bleeding or spotting, regular cramps or tightenings, lower back pain, fluid leaking, pain when you pee, or pain that is severe or doesn\u2019t ease after 30 to 60 minutes of rest. For severe pain or heavy bleeding, call 911. ayna cannot determine the cause.',
  source: { label: 'NHS: Stomach pain in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/stomach-pain/' },
};

// Dec 16 (founder + review): a broad "something is urgent" answer alone keeps products under the care banner.
// A specific maternal red flag does not: urgent + pregnant or postpartum + headache is a CDC urgent maternal warning
// sign ("Headache that won't go away or gets worse over time", during pregnancy and in the year after delivery), so
// that shelf shows care, not headache products.
const HEADACHE_NEEDS = new Set(['pain.headache', 'pain.cycle_headache']);
export function maternalHeadacheCare(up) {
  const stages = up?.physiology?.lifeStages || [];
  const maternal = up?.safety?.pregnant || stages.includes('postpartum');
  if (!maternal || up?.safety?.urgent !== 'yes') return null;
  if (!(up?.healthIntent?.needs || []).some((n) => HEADACHE_NEEDS.has(n.id))) return null;
  return {
    code: 'maternal_headache',
    source: 'https://www.cdc.gov/hearher/maternal-warning-signs/index.html',
    title: 'A bad headache in pregnancy or after birth needs care now',
    text: 'You said something feels urgent. A headache that won’t go away, gets worse, starts suddenly and severely, or comes with blurred vision or dizziness is an urgent warning sign during pregnancy and in the year after birth (CDC). Call your ob-gyn or maternity team now, or 911 if it’s severe. ayna cannot determine the cause.',
  };
}
export function careFirstForNeed(up, needId) {
  const headache = maternalHeadacheCare(up);
  if (headache && HEADACHE_NEEDS.has(needId)) return headache;
  const care = pregnancyBleedingCare(up);
  if (!care) return null;
  return RELATED_SHELVES.has(needId) || needId === 'pain.pelvic' ? care : null;
}

/** The guidance that replaces products on this shelf, or null. A diagnosed iron deficiency keeps the fatigue shelf. */
export function careGuidanceFor(up, needId) {
  const g = CARE_GUIDANCE[needId];
  if (!g) return null;
  if (needId === 'energy.fatigue' && (up?.safety?.conditions || []).some((c) => c.id === 'anemia')) return null;
  if (needId === 'pain.abdominal' && up?.safety?.pregnant) return PREGNANCY_ABDOMINAL;
  return g;
}
