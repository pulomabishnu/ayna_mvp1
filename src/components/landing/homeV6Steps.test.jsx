// @vitest-environment jsdom
// Dec 18: every button on the website home (HomeV6) sends its own anonymous step, so the PostHog
// "Landing page: which buttons get clicked" table can tell them apart.
import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';

vi.mock('../../data/catalog.js', () => ({
  ALL_PRODUCTS: [{ id: 'p-sootheher-elaris-pod' }, { id: 'p-modibodi' }, { id: 'p-magnesium-glycinate' }],
  useCatalogReady: () => true,
}));
vi.mock('./memberCount.js', () => ({ membersLine: () => null, proShown: () => null, useCommunityCounts: () => ({}) }));
vi.mock('./kit.jsx', () => ({ Rain: () => null }));

const { default: HomeV6 } = await import('./HomeV6.jsx');

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root; let host; let fetchMock;
beforeEach(() => {
  localStorage.clear();
  fetchMock = vi.fn(() => Promise.resolve());
  vi.stubGlobal('fetch', fetchMock);
});
afterEach(() => { act(() => root?.unmount()); host?.remove(); root = null; vi.unstubAllGlobals(); });
const mount = (el) => { host = document.createElement('div'); document.body.append(host); root = createRoot(host); act(() => root.render(el)); };
const steps = () => fetchMock.mock.calls.filter(([u]) => String(u).includes('/api/step')).map(([, o]) => JSON.parse(o.body).s);
const click = (el) => act(() => { el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })); });
const all = (sel, text) => [...host.querySelectorAll(sel)].filter((n) => n.textContent.trim().startsWith(text));

describe('HomeV6 buttons, one step each', () => {
  it('top bar, hero and bottom buttons are counted by where they sit', () => {
    const onStartQuiz = vi.fn(); const onLogIn = vi.fn();
    mount(<HomeV6 onStartQuiz={onStartQuiz} onLogIn={onLogIn} />);
    click(all('a', 'For brands')[0]);
    click(all('button', 'Use on web')[0]);
    click(all('button', 'Log in')[0]);
    all('button.h6-web', 'Or use ayna on the web').forEach(click);
    // sign_up_free_clicked still fires too, for the signup funnel.
    expect(steps()).toEqual(['cta_brands_nav', 'cta_web_nav', 'sign_up_free_clicked', 'cta_login_nav', 'cta_web_hero', 'sign_up_free_clicked', 'cta_web_end', 'sign_up_free_clicked']);
    expect(onStartQuiz).toHaveBeenCalledTimes(3);
    expect(onLogIn).toHaveBeenCalledTimes(1);
  });

  it('Dec 27: with onUseWeb, "Use on web" opens the original web home and is not counted as a sign-up click', () => {
    const onUseWeb = vi.fn(); const onStartQuiz = vi.fn();
    mount(<HomeV6 onUseWeb={onUseWeb} onStartQuiz={onStartQuiz} />);
    click(all('button', 'Use on web')[0]);
    all('button.h6-web', 'Or use ayna on the web').forEach(click);
    expect(steps()).toEqual(['cta_web_nav', 'cta_web_hero', 'cta_web_end']);
    expect(onUseWeb).toHaveBeenCalledTimes(3);
    expect(onStartQuiz).not.toHaveBeenCalled();
  });

  it('signed in with a profile, the same buttons count as Go to your Home by place', () => {
    const onGoHome = vi.fn();
    mount(<HomeV6 signedIn hasProfile onGoHome={onGoHome} />);
    click(all('button', 'Your Home')[0]);
    all('button.h6-web', 'Go to your Home').forEach(click);
    expect(steps()).toEqual(['cta_home_nav', 'cta_home_hero', 'cta_home_end']);
    expect(onGoHome).toHaveBeenCalledTimes(3);
  });

  it('product cards share one step; each FAQ question has its own step; closing a question is not counted', () => {
    const onOpenProduct = vi.fn(); const onViewHowWeMakeMoney = vi.fn();
    mount(<HomeV6 onOpenProduct={onOpenProduct} onViewHowWeMakeMoney={onViewHowWeMakeMoney} />);
    [...host.querySelectorAll('button.h6-trio__c')].forEach(click);
    const qs = [...host.querySelectorAll('.h6-faq button')];
    qs.forEach(click);
    click(qs[4]); // close it again
    click(qs[4]); // open it again
    click(all('a', 'How it works')[0]);
    expect(steps()).toEqual([
      'cta_product_card', 'cta_product_card', 'cta_product_card', // one shared step: no per-product counts before consent
      'cta_faq_free', 'cta_faq_brands_pay', 'cta_faq_health_info', 'cta_faq_match', 'cta_faq_money',
      'cta_faq_money', 'cta_how_we_make_money',
    ]);
    expect(onOpenProduct).toHaveBeenCalledTimes(3);
    expect(onViewHowWeMakeMoney).toHaveBeenCalledTimes(1); // counted once, not twice
  });
});
