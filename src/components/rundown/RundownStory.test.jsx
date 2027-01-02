// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('posthog-js', () => ({ default: { capture: vi.fn() } }));
const posthog = (await import('posthog-js')).default;
const { default: RundownStory } = await import('./RundownStory.jsx');
const { default: TodayFeed } = await import('../today/TodayFeed.jsx');
const { saveLogEntry, todayKey, addDays } = await import('../../health/dailyLog.js');
const { saveTry } = await import('../../health/outcomes.js');

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root; let host;
beforeEach(() => { localStorage.clear(); posthog.capture.mockClear(); window.matchMedia = window.matchMedia || (() => ({ matches: true, addEventListener() {}, removeEventListener() {} })); });
afterEach(() => { act(() => root?.unmount()); host?.remove(); root = null; host = null; document.querySelectorAll('.ay-rd').forEach((n) => n.remove()); });
const mount = (el) => { host = document.createElement('div'); document.body.append(host); root = createRoot(host); act(() => root.render(el)); };
const btn = (text, scope = document) => [...scope.querySelectorAll('button')].find((b) => b.textContent === text || b.getAttribute('aria-label') === text);

const CARDS = [
  { key: 'opening', category: 'frame', kind: 'opening', kicker: 'Your daily rundown', title: 'Your Saturday rundown', body: 'Here is your health in 60 seconds.' },
  { key: 'care:pain_today', category: 'safety', protected: true, kind: 'care', kicker: 'Worth acting on', title: 'Get this pain checked today', item: { level: 'prompt', title: 'Get this pain checked today' } },
  { key: 'checkin:pain', category: 'symptom', kind: 'checkin', kicker: 'Your check-in', title: 'How is your pain today?', field: 'pain', options: { values: [0, 1, 2, 3], labels: ['None', 'Mild', 'Moderate', 'Severe'] } },
  { key: 'pattern:x', category: 'pattern', kind: 'text', kicker: 'Your cycle', title: 'A pattern', body: 'Sleep was rougher.', ask: 'Why?' },
  { key: 'closing', category: 'frame', kind: 'closing', kicker: 'Done', title: 'That is your rundown.' },
];

describe('RundownStory', () => {
  it('is a labelled modal story; arrows move, the live region says where she is', () => {
    mount(<RundownStory cards={CARDS} onClose={() => {}} />);
    const dlg = document.querySelector('[role="dialog"]');
    expect(dlg.getAttribute('aria-modal')).toBe('true');
    expect(dlg.getAttribute('aria-roledescription')).toBe('story');
    expect(document.querySelector('[aria-live]').textContent).toBe('Card 1 of 5: Your Saturday rundown');
    act(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' })));
    expect(document.querySelector('[aria-live]').textContent).toContain('Card 2 of 5');
    act(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' })));
    expect(document.querySelector('[aria-live]').textContent).toContain('Card 1 of 5');
  });

  it('care has no Not useful; a check-in writes to the log; Not useful hides a card', () => {
    const onCheckIn = vi.fn(); const onNotUseful = vi.fn();
    mount(<RundownStory cards={CARDS} onClose={() => {}} onCheckIn={onCheckIn} onNotUseful={onNotUseful} />);
    act(() => btn('Next card').click());
    expect(btn('Not useful')).toBeUndefined();
    // Dec 28 (Ameera: "all the logging can be first"): after safety, the check-in; answering doesn't move the page.
    act(() => btn('Next card').click());
    expect(document.querySelector('[aria-live]').textContent).toContain('How is your pain today?');
    act(() => btn('Moderate').click());
    expect(onCheckIn).toHaveBeenCalledWith('pain', 2);
    expect(document.querySelector('[aria-live]').textContent).toContain('How is your pain today?');
    act(() => btn('Next card').click());
    act(() => btn('Not useful').click());
    act(() => btn('I already knew this').click());
    expect(onNotUseful).toHaveBeenCalledWith(expect.objectContaining({ key: 'pattern:x' }), 'already_knew');
    expect(document.querySelector('[aria-live]').textContent).toContain('That is your rundown.');
  });

  it('Escape closes and reports how far she got', () => {
    const onClose = vi.fn();
    mount(<RundownStory cards={CARDS} onClose={onClose} />);
    act(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })));
    expect(onClose).toHaveBeenCalledWith({ seen: 1, count: 5 });
  });
});

describe('Today shows the rundown hero only with real content', () => {
  it('a due follow-up gives a rundown; opening it logs categories only', () => {
    saveLogEntry(todayKey(), { pain: 0, flow: 'none', pms: 0, sleep: 2, mood: 2, skin: 2 });
    saveTry({ id: 't1', kind: 'action', ref: 'heat', need: 'period_pain', startedDay: addDays(todayKey(), -30), horizonDays: 28 });
    mount(<TodayFeed variant="web" />);
    expect(host.textContent).toContain('Your daily rundown'); // Nov 3: the card leads with today's headline
    expect(host.textContent).toContain('Did heat help?'); // today's real headline, not a filler line
    act(() => [...host.querySelectorAll('button')].find((b) => b.textContent.startsWith('Play my rundown')).click());
    expect(document.querySelector('.ay-rd')).toBeTruthy();
    const opened = posthog.capture.mock.calls.find(([e]) => e === 'rundown_opened');
    // count includes the daily ayna fact (founder, Nov 11).
    expect(opened[1]).toEqual({ kind: 'daily', count: 4, categories: ['frame', 'goal'] });
  });
  it('nothing to say: no hero', () => {
    saveLogEntry(todayKey(), { pain: 0, flow: 'none', pms: 0, sleep: 2, mood: 2, skin: 2 });
    mount(<TodayFeed variant="web" />);
    expect(host.textContent).not.toContain('Your daily rundown');
  });
});

describe('End of the rundown', () => {
  it('the questions about the cards she saw come just before the end; "See you tomorrow" is the last page (Dec 29)', () => {
    const onAskFollowUp = vi.fn(); const onClose = vi.fn();
    const cards = [CARDS[0], { ...CARDS[4], followUps: [{ question: 'Why was my sleep flagged?', cardKey: 'change:sleep' }] }];
    mount(<RundownStory cards={cards} onClose={onClose} onAskFollowUp={onAskFollowUp} />);
    act(() => btn('Next card').click());
    expect(document.querySelector('[aria-live]').textContent).toBe('Card 2 of 3: Ask ayna about today');
    act(() => btn('Next card').click());
    expect(document.querySelector('.ay-rd-asks')).toBeNull(); // the closing card only says goodbye
    expect(btn('Finish')).toBeTruthy();
    act(() => btn('Previous card').click());
    act(() => [...document.querySelectorAll('.ay-rd-asks button')][0].click());
    expect(onAskFollowUp).toHaveBeenCalledWith({ question: 'Why was my sleep flagged?', cardKey: 'change:sleep' });
  });

  it('the free product card counts down to the campaign\'s real end date (Dec 28)', () => {
    const reward = { state: 'progress', steps: [{ key: 'quiz', label: 'Quiz', done: true }, { key: 'post', label: 'Post', done: false }], done: 1, total: 2, endsAt: '2026-12-31T23:59:00Z' };
    const cards = [CARDS[0], { key: 'reward:progress', category: 'reward', kind: 'reward', kicker: 'Free product', title: 'One badge left for your free product', body: 'It ends in 3 days.', cta: 'Keep going', reward, endsIn: 3 }, CARDS[4]];
    mount(<RundownStory cards={cards} onClose={() => {}} />);
    act(() => btn('Next card').click());
    expect(document.body.textContent).toContain('Only 3 days left');
    expect(document.querySelector('.ay-p-reward__badge.is-deadline')).toBeTruthy();
  });
});

describe('Pages stay put when the cards are rebuilt (Dec 31 huddle)', () => {
  const live = () => document.querySelector('.ay-rd [aria-live]').textContent;
  const O = { key: 'opening', category: 'frame', kind: 'opening', kicker: 'k', title: 'Your rundown', body: 'b' };
  const A = { key: 'pattern:a', category: 'pattern', kind: 'text', kicker: 'k', title: 'Page A', body: 'a' };
  const B = { key: 'pattern:b', category: 'pattern', kind: 'text', kicker: 'k', title: 'Page B', body: 'b' };
  const N = { key: 'pattern:n', category: 'pattern', kind: 'text', kicker: 'k', title: 'Page New', body: 'n' };
  const Z = { key: 'closing', category: 'frame', kind: 'closing', kicker: 'k', title: 'Done' };
  it('a page she has seen stays, and a new page comes in after the one she is on', () => {
    mount(<RundownStory cards={[O, A, B, Z]} onClose={() => {}} />);
    act(() => btn('Next card').click());
    act(() => btn('Next card').click());
    expect(live()).toContain('Card 3 of 4: Page B');
    // A rebuild drops page A (seen) and adds a new page that sorts before B.
    act(() => root.render(<RundownStory cards={[O, N, B, Z]} onClose={() => {}} />));
    expect(live()).toContain('Card 3 of 5: Page B');
    act(() => btn('Previous card').click());
    expect(live()).toContain('Card 2 of 5: Page A');
    act(() => btn('Next card').click());
    act(() => btn('Next card').click());
    expect(live()).toContain('Card 4 of 5: Page New');
  });
});

describe('An answered check-in keeps its page (Jan 1)', () => {
  const O = { key: 'opening', category: 'frame', kind: 'opening', kicker: 'k', title: 'Your rundown', body: 'b' };
  const Q = { key: 'checkin:energy:today', category: 'symptom', kind: 'checkin', kicker: 'Check-in', title: 'How is your energy today?', field: 'energy', value: 2, options: { values: [1, 2, 3], labels: ['Low', 'Okay', 'Good'] } };
  const Z = { key: 'closing', category: 'frame', kind: 'closing', kicker: 'k', title: 'Done' };
  it('shows the answer she gave earlier today, and lets her change it', () => {
    const onCheckIn = vi.fn();
    mount(<RundownStory cards={[O, Q, Z]} onClose={() => {}} onCheckIn={onCheckIn} />);
    act(() => btn('Next card').click());
    const card = document.querySelector('.ays-card');
    expect(card.querySelector('.ay-p-orb b').textContent).toBe('Okay');
    expect(card.textContent).toContain('Saved to your log');
    expect(btn('Low', card)).toBeUndefined();
    act(() => btn('Change answer', card).click());
    act(() => btn('Low', document.querySelector('.ays-card')).click());
    expect(onCheckIn).toHaveBeenCalledWith('energy', 1);
    expect(document.querySelector('.ays-card .ay-p-orb b').textContent).toBe('Low');
    expect(document.querySelector('.ay-rd [aria-live]').textContent).toContain('Card 2 of 3');
  });
});
