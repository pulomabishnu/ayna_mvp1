/** Small word helpers for the Daily Rundown v3 cards (RundownArt.jsx, RundownStory.jsx). */
import { PHASE_CARD } from '../../health/phase.js';

/** Her phase in a few words, from the cycle card in today's list (for the opening's sticker). */
export function phaseChip(list = []) {
  const c = list.find((x) => x.kind === 'cycle' && x.phase?.id && PHASE_CARD[x.phase.id]);
  if (c) return `${PHASE_CARD[c.phase.id].term} phase · day ${c.cycleDay}`;
  const p = list.find((x) => x.kind === 'period' && x.day);
  return p ? `Period · day ${p.day}` : null;
}

export function greeting(now = new Date()) {
  const h = now.getHours();
  return h < 12 ? 'Good morning.' : h < 17 ? 'Good afternoon.' : 'Good evening.';
}
