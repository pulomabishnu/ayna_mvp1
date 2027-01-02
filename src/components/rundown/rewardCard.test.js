import { describe, expect, it } from 'vitest';
import { buildRundown } from './buildRundown.js';
import { buildTodayState } from '../../health/todayState.js';
import { decide } from '../../health/decisionEngine.js';
import { addDays } from '../../health/dailyLog.js';
import { freeProductSteps, nextStepLine } from '../../utils/freeProductSteps.js';

const TODAY = '2026-12-28';
// A light week: three check-ins, so the rundown has something in it besides the reward card.
const log = Object.fromEntries([0, 1, 2].map((i) => { const d = addDays(TODAY, -i); return [d, { day: d, sleep: 2, mood: 2 }]; }));
const base = (extra = {}) => ({ today: TODAY, log, decision: decide(buildTodayState({ today: TODAY, log })), ...extra });
const live = { campaign: { live: true, feedbackRequired: 3, referralsRequired: 3, postsRequired: 1, endsAt: '2027-01-31T23:59:00Z' }, feedbackComplete: 3, referralsVerified: 1, postsDone: 0 };
const reward = (status, opts = { signedIn: true, hasQuiz: true }) => freeProductSteps(status, opts);
const rewardCard = (r) => r.cards.find((c) => c.kind === 'reward');

describe('freeProductSteps (shared by Profile and the Daily Rundown)', () => {
  it('counts badges and picks the next step in the Profile card order', () => {
    const r = reward(live);
    expect(r.state).toBe('progress');
    expect(r.total).toBe(5);
    expect(r.done).toBe(3); // quiz, account, answers
    expect(r.next.key).toBe('post'); // a quick win before friends
    expect(nextStepLine(r.next)).toBe('Next: post once in the ayna Community.');
    expect(nextStepLine(reward({ ...live, postsDone: 1 }).next)).toBe('Next: invite 2 more friends.');
  });
  it('ready, claimed and off', () => {
    expect(reward({ ...live, eligible: true }).state).toBe('ready');
    expect(reward({ ...live, claim: { id: 1 } }).state).toBe('claimed');
    expect(reward({ ...live, campaign: { ...live.campaign, live: false } }).state).toBe('off');
    expect(reward(live, { signedIn: false, hasQuiz: true }).state).toBe('off');
    expect(reward({ error: true }).state).toBe('off');
  });
});

describe('Daily Rundown: free-product card (Update #2)', () => {
  it('in progress: says how far she is and what to do next', () => {
    const c = rewardCard(buildRundown(base({ reward: reward(live) })));
    expect(c).toBeTruthy();
    expect(c.title).toBe('Your free product is getting closer');
    expect(c.body).toBe('Next: post once in the ayna Community.');
    expect(c.cta).toBe('Keep going');
  });
  it('one badge left gets its own title', () => {
    const c = rewardCard(buildRundown(base({ reward: reward({ ...live, postsDone: 1, referralsVerified: 2 }) })));
    expect(c.title).toBe('One badge left for your free product');
  });
  it('in progress: at most once every 3 days', () => {
    const shown = (daysAgo) => ({ shown: { 'reward:progress': [addDays(TODAY, -daysAgo)] } });
    expect(rewardCard(buildRundown(base({ reward: reward(live), memory: shown(1) })))).toBeFalsy();
    expect(rewardCard(buildRundown(base({ reward: reward(live), memory: shown(2) })))).toBeFalsy();
    expect(rewardCard(buildRundown(base({ reward: reward(live), memory: shown(3) })))).toBeTruthy();
  });
  it('every day in the last 3 days, and says when it ends', () => {
    const ending = { ...live, campaign: { ...live.campaign, endsAt: `${addDays(TODAY, 2)}T23:59:00Z` } };
    const c = rewardCard(buildRundown(base({ reward: reward(ending), memory: { shown: { 'reward:progress': [addDays(TODAY, -1)] } } })));
    expect(c.body).toMatch(/It ends in 2 days\.$/);
  });
  it('ready to pick: every day, with Pick it', () => {
    const c = rewardCard(buildRundown(base({ reward: reward({ ...live, eligible: true }), memory: { shown: { 'reward:ready': [addDays(TODAY, -1)] } } })));
    expect(c.title).toBe('Your free product is ready');
    expect(c.cta).toBe('Pick it');
  });
  it('nothing when claimed, off, signed out, or hidden with Not useful', () => {
    expect(rewardCard(buildRundown(base({ reward: reward({ ...live, claim: { id: 1 } }) })))).toBeFalsy();
    expect(rewardCard(buildRundown(base({ reward: null })))).toBeFalsy();
    const nu = { notUseful: { 'category:reward': { until: addDays(TODAY, 30) } } };
    expect(rewardCard(buildRundown(base({ reward: reward(live), memory: nu })))).toBeFalsy();
  });
  it('never on its own: no rundown just for the reward', () => {
    const r = buildRundown({ today: TODAY, decision: decide(buildTodayState({ today: TODAY })), reward: reward(live) });
    expect(r.cards).toEqual([]);
  });
});
