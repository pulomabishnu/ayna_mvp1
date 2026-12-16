// @vitest-environment jsdom
// Dec 14: every way into ayna still finishes after the username step moved into sign-up.
// Each flow runs 50 times (repeats: 49) so a flaky step would show up.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import SigninScreen from './SigninScreen.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host; let root;
const render = async (props) => { await act(async () => { root.render(<SigninScreen {...props} />); }); };
const text = () => host.textContent || '';
const btn = (re) => [...host.querySelectorAll('button')].find((b) => re.test(b.textContent || b.getAttribute('aria-label') || ''));
const click = async (el) => { await act(async () => { el.click(); }); };
const type = async (el, v) => { await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true }));
}); };
const flush = () => act(async () => { await new Promise((r) => setTimeout(r, 0)); });
// Dec 15: sign-up page 1 is the agreements; tick the three required ones and continue.
const agree = async () => {
  const boxes = [...host.querySelectorAll('.pss__check:not(.is-optional) input')];
  for (const b of boxes) await click(b);
  await click(btn(/^continue$/i));
};
const USER = { id: 'u1', email: 'new@x.co', user_metadata: {} };

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('ayna_analytics_consent', JSON.stringify({ decision: 'granted', timestamp: new Date().toISOString() })); host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host); });
afterEach(async () => { await act(async () => root.unmount()); host.remove(); });

const base = () => ({ onSignUp: vi.fn(), onSignIn: vi.fn(), onGoogleSignIn: vi.fn(async () => {}), onAppleSignIn: vi.fn(async () => {}), onResendConfirmation: vi.fn(), onAuthenticated: vi.fn(), onAuthBack: vi.fn(), onProfileDone: vi.fn() });

describe('sign-in flows (Dec 14)', () => {
  it('Google: tapping Google starts Google sign-in', { repeats: 49 }, async () => {
    const p = base(); await render({ ...p, initialMode: 'signup' });
    await agree();
    await click(btn(/google/i));
    expect(p.onGoogleSignIn).toHaveBeenCalledTimes(1);
  });
  it('Apple: tapping Apple starts Apple sign-in', { repeats: 49 }, async () => {
    const p = base(); await render({ ...p, initialMode: 'signup' });
    await agree();
    await click(btn(/apple/i));
    expect(p.onAppleSignIn).toHaveBeenCalledTimes(1);
  });
  it('Google/Apple back with no username: the username step shows, then she goes on (not stuck)', { repeats: 49 }, async () => {
    const p = base(); await render({ ...p, initialMode: 'signup', authUser: USER, profileStep: true });
    await flush();
    expect(text()).toMatch(/username/i);
    await click(btn(/finish later/i));
    await click(btn(/not now/i)); // page 4: ayna Pro
    await flush();
    expect(p.onProfileDone).toHaveBeenCalledTimes(1);
    expect(p.onAuthenticated).not.toHaveBeenCalled();
  });
  it('Google/Apple back WITH a username: no username step', { repeats: 49 }, async () => {
    const p = base(); await render({ ...p, initialMode: 'signin', authUser: USER, profileStep: false });
    await flush();
    expect(host.querySelector('.ay-psetup-card')).toBeNull();
  });
  it('Email sign-up with a code: code step, then the username step, then she is in', { repeats: 49 }, async () => {
    const p = base(); p.onSignUp.mockResolvedValue({ needsConfirmation: true });
    await render({ ...p, initialMode: 'signup' });
    await agree();
    const inputs = host.querySelectorAll('input');
    await type([...inputs].find((i) => i.type === 'email'), 'new@x.co');
    await type([...inputs].find((i) => i.type === 'password'), 'longpassword1');
    await click(btn(/create account/i));
    await flush();
    expect(p.onSignUp).toHaveBeenCalledTimes(1);
    await render({ ...p, initialMode: 'signup', authUser: USER });
    await flush();
    expect(text()).toMatch(/username/i);
    await click(btn(/finish later/i));
    await click(btn(/not now/i)); // page 4: ayna Pro
    await flush();
    expect(p.onAuthenticated).toHaveBeenCalledTimes(1);
  });
  it('Email sign-in: goes straight in', { repeats: 49 }, async () => {
    const p = base(); p.onSignIn.mockResolvedValue({});
    await render({ ...p, initialMode: 'signin' });
    const inputs = host.querySelectorAll('input');
    await type([...inputs].find((i) => i.autocomplete === 'username' || i.type === 'email'), 'me@x.co');
    await type([...inputs].find((i) => i.type === 'password'), 'longpassword1');
    await click(btn(/^\s*sign in\s*$/i) || btn(/sign in/i));
    await flush();
    expect(p.onSignIn).toHaveBeenCalledTimes(1);
    expect(p.onAuthenticated).toHaveBeenCalledTimes(1);
  });
  it('Dec 15: sign-in asks for an email only; a username is rejected with an email message', async () => {
    const p = base(); p.onSignIn.mockResolvedValue({});
    await render({ ...p, initialMode: 'signin' });
    const inputs = host.querySelectorAll('input');
    await type([...inputs].find((i) => i.type === 'email'), '@maya_k');
    await type([...inputs].find((i) => i.type === 'password'), 'longpassword1');
    await click(btn(/^\s*sign in\s*$/i) || btn(/sign in/i));
    await flush();
    expect(p.onSignIn).not.toHaveBeenCalled();
    expect(host.textContent).toMatch(/needs an @/);
  });
  it('Dec 15: page 1 needs all three agreements before Continue', async () => {
    const p = base(); await render({ ...p, initialMode: 'signup' });
    expect(btn(/^continue$/i).disabled).toBe(true);
    const boxes = [...host.querySelectorAll('.pss__check:not(.is-optional) input')];
    await click(boxes[0]); await click(boxes[1]);
    expect(btn(/^continue$/i).disabled).toBe(true);
    await click(boxes[2]);
    expect(btn(/^continue$/i).disabled).toBe(false);
    await click(btn(/^continue$/i));
    expect(text()).toMatch(/Make your account/);
  });

});
