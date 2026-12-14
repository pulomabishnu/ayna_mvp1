// Ask ayna: the quiz parts a safe answer needs (Dec 14). Sent only after her AI consent.
const NONE = /^(no|none|none that i know of|not sure|prefer not to (say|answer)|none of these)$/i;
const real = (list) => (Array.isArray(list) ? list : []).map((x) => (typeof x === 'string' ? x : x?.name || x?.label || '')).map((x) => String(x).trim()).filter((x) => x && !NONE.test(x));
export function quizContext(f) {
  if (!f || typeof f !== 'object') return [];
  const out = [];
  const stage = real(f.lifeStageSelections?.length ? f.lifeStageSelections : [f.lifeStage]);
  if (stage.length) out.push(`Life stage: ${stage.join(', ')}.`);
  if (f.pregnancyTrimester) out.push(`Pregnancy: ${f.pregnancyTrimester}.`);
  if (f.breastfeedingStatus && !NONE.test(f.breastfeedingStatus)) out.push(`Breastfeeding: ${f.breastfeedingStatus}.`);
  const needs = real(f.supportSelections);
  if (needs.length) out.push(`Wants help with: ${needs.slice(0, 8).join(', ')}.`);
  const dx = real(f.diagnosisSelections);
  if (dx.length) out.push(`Diagnosed with: ${dx.join(', ')}.`);
  const allergies = real([...(f.allergyItems || []), ...(f.allergySelections || [])]);
  if (allergies.length) out.push(`Allergies or sensitivities: ${[...new Set(allergies)].join(', ')}.`);
  const meds = real(f.currentMedicationItems);
  if (meds.length) out.push(`Takes: ${meds.slice(0, 10).join(', ')}.`);
  const avoid = real(f.avoidIngredients);
  if (avoid.length) out.push(`Avoids ingredients: ${avoid.join(', ')}.`);
  // Unanswered is unknown, never "no" (Dec 14 decision).
  if (!f.takesCurrent) out.push('Medicines: not answered.');
  return out;
}
