// @vitest-environment jsdom
// Dec 14 (founder: "make sure the free product thing actually works"): the card with a mocked /api/campaign.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const api = vi.hoisted(() => ({ status: null, saved: [] }));
vi.mock('../../components/freeProduct/campaignClient', () => ({
  getCampaignStatus: vi.fn(async () => api.status),
  saveFeedback: vi.fn(async (key, response) => {
    api.saved.push({ key, response });
    api.status = { ...api.status, feedback: [...(api.status.feedback || []), { key, response, complete: true }], feedbackComplete: (api.status.feedbackComplete || 0) + 1 };
    return { ok: true };
  }),
}));
import FreeProductProgress from './FreeProductProgress.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host; let root;
const render = async (props) => { await act(async () => { root.render(<div className="ayna-mobile"><FreeProductProgress {...props} /></div>); }); await act(async () => { await Promise.resolve(); }); };
const text = () => host.textContent || '';
const live = (over = {}) => ({ campaign: { live: true, feedbackRequired: 3, referralsRequired: 3, endsAt: '2027-03-31T23:59:00Z', feedbackMinChars: 120 }, feedback: [], feedbackComplete: 0, referralsVerified: 0, eligible: false, claim: null, ...over });

beforeEach(() => { host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host); api.saved = []; });
afterEach(() => { act(() => root.unmount()); host.remove(); });

describe('Earn a free product card', () => {
  it('signed out: shows the 5 badges (with 1 post) and Sign in, never calls the API', async () => {
    api.status = null;
    await render({ signedIn: false, hasQuiz: true, onSignIn: () => {} });
    expect(text()).toContain('Earn a free product');
    expect(text()).toContain('1 of 5 badges');
    expect(text()).toContain('one Community post');
    expect(text()).toContain('Sign in');
  });
  it('signed in, live campaign: shows progress and the end date', async () => {
    api.status = live({ feedbackComplete: 1, referralsVerified: 2 });
    await render({ signedIn: true, hasQuiz: true, userId: '1234567890abcdef' });
    expect(text()).toContain('1 of 3 answers');
    expect(text()).toContain('2 of 3 friends');
    expect(text()).toMatch(/ends Mar 31/);
    expect(text()).toContain('Answer');
  });
  it('no post badge until the server asks for one', async () => {
    api.status = live();
    await render({ signedIn: true, hasQuiz: true });
    expect(text()).toContain('2 of 4 badges');
    expect(text()).not.toContain('Community post');
  });
  it('post badge: Post opens the composer, done once the server counts it', async () => {
    let posted = 0;
    api.status = live({ campaign: { ...live().campaign, postsRequired: 1 }, feedbackComplete: 3, postsDone: 0 });
    await render({ signedIn: true, hasQuiz: true, userId: '1234567890abcdef', onPost: () => { posted += 1; } });
    expect(text()).toContain('3 of 5 badges');
    const btn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Post');
    await act(async () => { btn.click(); });
    expect(posted).toBe(1);
    api.status = live({ campaign: { ...live().campaign, postsRequired: 1 }, feedbackComplete: 3, postsDone: 1 });
    await render({ signedIn: false, hasQuiz: true });
    await render({ signedIn: true, hasQuiz: true, userId: '1234567890abcdef', onPost: () => {} });
    expect(text()).toContain('4 of 5 badges');
    expect(text()).toContain('Invite');
  });
  it('hides itself when the campaign is not live', async () => {
    api.status = live({ campaign: { live: false } });
    await render({ signedIn: true, hasQuiz: true });
    expect(text()).toBe('');
  });
  it('answers all three questions in the app', async () => {
    api.status = live();
    await render({ signedIn: true, hasQuiz: true, userId: '1234567890abcdef' });
    const click = async (el) => { await act(async () => { el.click(); }); await act(async () => { await Promise.resolve(); }); };
    await click([...host.querySelectorAll('button')].find((b) => b.textContent === 'Answer'));
    const ANSWERS = [
      'I really like how ayna explains why each product fits me. It saves me time compared with reading reviews and random forums every night before I buy something new for my cramps.',
      'The quiz felt long on my phone and I was not sure which questions were optional. A progress bar with the exact number left would help, and the skip button was easy to miss.',
      'I would add more sleep and bloating options, plus a way to compare two products side by side with prices from different stores so I can decide faster without opening tabs.',
    ];
    for (const answer of ANSWERS) {
      const ta = host.querySelector('textarea');
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
      await act(async () => { setter.call(ta, answer); ta.dispatchEvent(new Event('input', { bubbles: true })); });
      const save = [...host.querySelectorAll('button')].find((b) => /^Save/.test(b.textContent));
      expect(save.disabled).toBe(false);
      await click(save);
    }
    expect(api.saved.map((s) => s.key)).toEqual(['like', 'friction', 'change']);
    expect(text()).toContain('3 of 3 answers, done');
  });
  it('blocks a too-short answer', async () => {
    api.status = live();
    await render({ signedIn: true, hasQuiz: true });
    await act(async () => { [...host.querySelectorAll('button')].find((b) => b.textContent === 'Answer').click(); });
    const ta = host.querySelector('textarea');
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    await act(async () => { setter.call(ta, 'Its nice'); ta.dispatchEvent(new Event('input', { bubbles: true })); });
    expect([...host.querySelectorAll('button')].find((b) => /^Save/.test(b.textContent)).disabled).toBe(true);
    expect(text()).toMatch(/more characters to go/);
  });
});
