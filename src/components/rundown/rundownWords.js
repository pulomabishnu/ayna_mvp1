/** Small word helpers for the Daily Rundown v3 cards (RundownArt.jsx, RundownStory.jsx). */
import { PHASE_CARD } from '../../health/phase.js';

/** Her phase in a few words, from the cycle card in today's list (for the opening's sticker). */
export function phaseChip(list = []) {
  const c = list.find((x) => x.kind === 'cycle' && x.phase?.id && PHASE_CARD[x.phase.id]);
  if (c) return `${PHASE_CARD[c.phase.id].term} ${c.phase.id === 'ovulation' ? 'window' : 'phase'} · day ${c.cycleDay}`;
  const p = list.find((x) => x.kind === 'period' && x.day);
  return p ? `Period · day ${p.day}` : null;
}

export function greeting(now = new Date()) {
  const h = now.getHours();
  return h < 5 ? 'Hello.' : h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.';
}

// Anton's advance widths in em, measured in Chromium at 100px (Dec 28). Anything not listed is about 0.47em.
const W = { 0: 0.5, 2: 0.49, 3: 0.49, 4: 0.5, 5: 0.49, 6: 0.5, 7: 0.45, 8: 0.5, 9: 0.5, I: 0.227, J: 0.36, ' ': 0.2, '’': 0.16, "'": 0.16, '.': 0.2, ',': 0.2, '!': 0.3, '?': 0.5, M: 0.62, W: 0.712, '%': 0.62, '/': 0.36, 1: 0.36 };
const emWidth = (line) => [...String(line).toUpperCase()].reduce((n, ch) => n + (W[ch] ?? 0.47), 0);

/**
 * Font size for a condensed headline so its longest line fills the card's width (cqw = 1% of the card's width), but
 * never above `max` px. The card is a size container (rundown-v3.css), so this works on every phone width.
 */
export function fitStyle(text, max = 120, fill = 0.94) {
  const lines = String(text || '').split('\n');
  const em = Math.max(...lines.map(emWidth), 1);
  return { fontSize: `min(${max}px, ${((100 * fill) / em).toFixed(2)}cqw)` };
}

/** The repeated background word (Assape) for a card, as a CSS string for the root's --ay-pat (rundown-v3.css). */
export function patternFor(kind) {
  const word = { opening: 'TODAY', post: 'YOUR TURN', closing: 'SEE YOU TOMORROW' }[kind];
  if (!word) return undefined;
  const line = `${word} ${word} ${word}`;
  return `"${Array.from({ length: 14 }, () => line).join('\\A ')}"`;
}


// Each kind's colour (Dec 28 mockup); a card that would match the one before it takes the next colour instead.
// Dec 30 (founder: "overstimulating"; her pick: bold for the big moments, soft for the rest). One calm butter page
// for everything, and a full colour only for the opening, her cycle, a care card and the end.
// Later Dec 30 (Ameera: "use the inspo I sent"): her inspiration is full-colour screens, each with one headline and
// one object. So colour is back, a fixed colour per kind of page (no shuffling), with the calm layout kept.
const KIND_SURFACE = { opening: 'is-pink', checkin: 'is-butter', cycle: 'is-espresso', period: 'is-espresso', feel: 'is-pink', routine: 'is-butter', routine_empty: 'is-butter', match: 'is-pink', reward: 'is-espresso', post: 'is-espresso', ask: 'is-butter', closing: 'is-pink' };
export function surfaceAt(list, idx) {
  let out = 'is-butter';
  for (let k = 0; k <= idx; k += 1) {
    const c = list[k];
    const want = c.category === 'safety' ? 'is-espresso' : KIND_SURFACE[c.kind] || 'is-butter';
    out = want;
  }
  return out;
}
