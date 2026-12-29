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

// Anton's advance widths in em, measured in Chromium at 100px (Dec 28). Anything not listed is about 0.47em.
const W = { 0: 0.5, 2: 0.49, 3: 0.49, 4: 0.5, 5: 0.49, 6: 0.5, 7: 0.45, 8: 0.5, 9: 0.5, I: 0.227, J: 0.36, ' ': 0.2, '’': 0.16, "'": 0.16, '.': 0.2, ',': 0.2, '!': 0.24, '?': 0.42, M: 0.62, W: 0.712, '%': 0.62, '/': 0.36, 1: 0.36 };
const emWidth = (line) => [...String(line).toUpperCase()].reduce((n, ch) => n + (W[ch] ?? 0.47), 0);

/**
 * Font size for a condensed headline so its longest line fills the card's width (cqw = 1% of the card's width), but
 * never above `max` px. The card is a size container (rundown-v3.css), so this works on every phone width.
 */
export function fitStyle(text, max = 120, fill = 0.98) {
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
const KIND_SURFACE = { opening: 'is-pink', cycle: 'is-espresso', feel: 'is-pink', period: 'is-espresso', sleep: 'is-butter', signal: 'is-butter', steps: 'is-butter', routine: 'is-butter', match: 'is-pink', checkin: 'is-butter', reward: 'is-espresso', post: 'is-pink', closing: 'is-pink', ask: 'is-butter' };
const ORDER = ['is-pink', 'is-espresso', 'is-butter'];
export function surfaceAt(list, idx) {
  let prev = null; let out = 'is-butter';
  for (let k = 0; k <= idx; k += 1) {
    const c = list[k];
    let want = c.category === 'safety' ? 'is-espresso' : String(c.key || '').startsWith('fact:') ? 'is-espresso' : KIND_SURFACE[c.kind] || 'is-butter';
    if (want === prev && c.category !== 'safety' && k !== list.length - 1) want = ORDER[(ORDER.indexOf(want) + 1) % 3];
    out = want; prev = want;
  }
  return out;
}
