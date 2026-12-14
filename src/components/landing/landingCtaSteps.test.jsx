// @vitest-environment jsdom
// Each landing button sends its own anonymous step (journeyStep.js) and still does its job.
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import WebLanding from './WebLanding.jsx';
import { CONSENT_STORAGE_KEY } from '../../utils/analyticsConsent.js';

vi.mock('../search/SmartSearchInput.jsx', () => ({ default: (props) => <input aria-label="Search" value={props.value} onChange={props.onChange} /> }));
vi.mock('../../pro/paywall.js', async (orig) => ({ ...(await orig()), openProPaywall: () => true }));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root; let host; let fetchMock;
beforeEach(() => {
  localStorage.clear();
  fetchMock = vi.fn(() => Promise.resolve());
  vi.stubGlobal('fetch', fetchMock);
  Object.defineProperty(window, 'scrollY', { value: 10, configurable: true }); // render the whole page at once
});
afterEach(() => { act(() => root?.unmount()); host?.remove(); root = null; vi.unstubAllGlobals(); });
const mount = (el) => { host = document.createElement('div'); document.body.append(host); root = createRoot(host); act(() => root.render(el)); };
// Only the step counter's posts.
const steps = () => fetchMock.mock.calls.filter(([u]) => String(u).includes('/api/step')).map(([, o]) => JSON.parse(o.body).s);
const click = (el) => act(() => { el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })); });
const byText = (sel, text) => [...host.querySelectorAll(sel)].filter((n) => n.textContent.trim().startsWith(text));

describe('landing buttons, one step each', { timeout: 30000 }, () => {
  it('the web quiz button is counted by its place, plus sign_up_free_clicked; the app buttons by theirs', () => {
    const onStartQuiz = vi.fn();
    mount(<WebLanding onStartQuiz={onStartQuiz} />);
    click(byText('button.ls-btn', 'Take the free 1-minute quiz')[0]);
    const web = byText('button.af-weblink', 'Or use ayna on the web');
    expect(web).toHaveLength(2); // hero, close
    web.forEach(click);
    const app = byText('a.af-btn--app', 'Get the free iPhone app');
    expect(app).toHaveLength(2);
    app.forEach(click);
    expect(steps()).toEqual(['cta_signup_problem', 'sign_up_free_clicked', 'cta_signup_hero', 'sign_up_free_clicked', 'cta_signup_end', 'sign_up_free_clicked', 'cta_app_hero', 'cta_app_end']);
    expect(onStartQuiz).toHaveBeenCalledTimes(3);
  });

  it('the other links send their own step and still open their page', () => {
    const go = { onViewAbout: vi.fn(), onViewArticles: vi.fn(), onViewWaitlist: vi.fn() };
    mount(<WebLanding onStartQuiz={() => {}} {...go} />);
    click(byText('a', 'Meet us')[0]);
    click(byText('a', 'Read our sources')[0]);
    click(host.querySelector('a.lk-bar__tab'));
    click(byText('a', 'Apply for Brand Studio')[0]);
    click(byText('a', 'How ayna makes money')[0]);
    expect(steps()).toEqual(['cta_meet_us', 'cta_sources', 'cta_brands', 'cta_for_brands', 'cta_money']);
    for (const fn of Object.values(go)) expect(fn).toHaveBeenCalled();
  });

  it('a started quiz counts as cta_finish_quiz, signed in as cta_go_home, never as sign-up', () => {
    mount(<WebLanding onStartQuiz={() => {}} quizDraft={{ index: 3, total: 9 }} onResumeQuiz={() => {}} onStartQuizOver={() => {}} />);
    click(byText('button.ls-btn', 'Finish your free quiz')[0]);
    click(byText('button', 'Start over')[0]);
    act(() => root.unmount()); host.remove();
    mount(<WebLanding signedIn hasProfile onGoHome={() => {}} onStartQuiz={() => {}} />);
    click(byText('button.af-btn--web', 'Go to your Home')[0]);
    expect(steps()).toEqual(['cta_finish_quiz', 'cta_start_over', 'cta_go_home']);
  });

  it('nothing is sent after Keep off', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ decision: 'denied', timestamp: new Date().toISOString() }));
    mount(<WebLanding onStartQuiz={() => {}} onViewAbout={() => {}} />);
    click(byText('a', 'Meet us')[0]);
    click(byText('a.af-btn--app', 'Get the free iPhone app')[0]);
    expect(steps()).toEqual([]);
  });
});
