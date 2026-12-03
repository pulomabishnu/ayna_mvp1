/**
 * Allergies and medicines typed in the quiz that ayna did not recognize, counted (never
 * linked to anyone) so the ayna team can teach the matcher new words and brands learn
 * what shoppers avoid or take.
 *
 * Privacy: only a cleaned word or short phrase leaves the device: no account, no other
 * answers, nothing with digits, @ or links (doses are stripped first). Each word is sent once
 * per browser so re-saving the quiz never inflates the count. Nothing is sent when she chose
 * Keep analytics off or her browser sends Global Privacy Control (consumer health data notice,
 * section 4). Off unless VITE_ALLERGY_TERMS=1 (and the server's ALLERGY_TERMS_COLLECT=1).
 */
import { ALLERGEN_BY_OPTION, canonicalize } from '../matching/ontology.js';
import { parseMedicationText } from '../matching/medications.js';
import { getStoredConsent, isGpcActive } from './analyticsConsent.js';

const NONE = new Set(['none', 'none known', 'not sure', 'no', 'n/a', 'na', 'nothing', 'idk', 'unsure', 'prefer not to say']);

/** Pure: a safe, normalized term, or null. Letters, spaces, hyphens and apostrophes; 3 to 40 characters; at most 4 words. */
export function cleanTerm(raw) {
  const s = String(raw ?? '').toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ').trim();
  if (s.length < 3 || s.length > 40) return null;
  if (!/^[a-z][a-z '-]*[a-z]$/.test(s)) return null;
  if (s.split(' ').length > 4 || NONE.has(s)) return null;
  return s;
}

/** Pure: the allergy words in an intake that ayna's matcher could not place. */
export function unrecognizedAllergyTerms(intake) {
  if (!intake || intake.allergyStatus !== 'Yes') return [];
  const items = Array.isArray(intake.allergyItems) ? intake.allergyItems : [];
  const out = [];
  for (const raw of items) {
    if (ALLERGEN_BY_OPTION[raw]) continue;
    const c = canonicalize(raw, { kinds: ['allergen'] });
    if (c.canonical_id && c.confidence >= 0.9) continue;
    const t = cleanTerm(raw);
    if (t && !out.includes(t)) out.push(t);
  }
  return out.slice(0, 5);
}

// Only a dose with a unit is removed ("Zoloft 50 mg daily"); any other number keeps the whole entry out.
const stripDose = (s) => String(s ?? '').replace(/\s+\d+(\.\d+)?\s*(mg|mcg|µg|iu|g|ml|%)(\s.*)?$/i, '').trim();

/** Pure: the medicine names in an intake that ayna's medicine list could not place (doses removed). */
export function unrecognizedMedicationTerms(intake) {
  if (!intake) return [];
  const items = Array.isArray(intake.currentMedicationItems) ? intake.currentMedicationItems : [];
  if (intake.takesCurrent && intake.takesCurrent !== 'Yes') return [];
  const out = [];
  for (const raw of items) {
    const parsed = parseMedicationText(raw);
    if (parsed.some((m) => m.recognized)) continue;
    const t = cleanTerm(stripDose(raw));
    if (t && !out.includes(t)) out.push(t);
  }
  return out.slice(0, 5);
}

const SENT_KEY = 'ayna_allergy_terms_sent';
const readSent = () => { try { return JSON.parse(window.localStorage.getItem(SENT_KEY) || '[]'); } catch { return []; } };

/** Fire and forget. Never throws, never blocks the quiz. */
const optedOut = () => { try { return isGpcActive() || getStoredConsent() === 'denied'; } catch { return true; } };

export function reportAllergyTerms(intake, { fetcher = typeof fetch === 'function' ? fetch : null, enabled = import.meta.env?.VITE_ALLERGY_TERMS === '1', blocked = optedOut } = {}) {
  try {
    if (!enabled || !fetcher || blocked()) return null;
    const sent = readSent();
    const terms = unrecognizedAllergyTerms(intake).filter((t) => !sent.includes(`a:${t}`));
    const medications = unrecognizedMedicationTerms(intake).filter((t) => !sent.includes(`m:${t}`));
    if (!terms.length && !medications.length) return null;
    try { window.localStorage.setItem(SENT_KEY, JSON.stringify([...sent, ...terms.map((t) => `a:${t}`), ...medications.map((t) => `m:${t}`)].slice(-80))); } catch { /* private mode */ }
    return fetcher('/api/allergy-terms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ terms, medications }), keepalive: true }).catch(() => null);
  } catch {
    return null;
  }
}
