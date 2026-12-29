// @vitest-environment jsdom
// Dec 29 (founder): a brand signed in from Brand Studio with Google and landed on "Page not found".
// This runs the real sign-in return screen (AuthCallback) and checks she ends up on Brand Studio.
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const ctx = vi.hoisted(() => ({ user: null, win: null }));
const mainClient = {
  auth: {
    getSession: vi.fn(async () => ({ data: { session: ctx.user ? { user: ctx.user, access_token: 'a', refresh_token: 'r' } : null } })),
    setSession: vi.fn(async () => ({ data: { session: { user: ctx.user } }, error: null })),
    onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe() {} } } })),
    signOut: vi.fn(async () => ({})),
  },
};
const googleClient = { auth: { exchangeCodeForSession: vi.fn(async () => ({ data: { session: { user: ctx.user, access_token: 'a', refresh_token: 'r' } }, error: null })) } };
vi.mock('../utils/supabaseClient', () => ({ getSupabaseClient: () => mainClient, getWebGoogleOAuthClient: () => googleClient }));
vi.mock('../utils/pendingConsent.js', () => ({ flushPendingConsent: vi.fn(async () => {}) }));
// Run the real return logic, with a window whose full-page loads are recorded (jsdom can't navigate).
vi.mock('../utils/authReturn.js', async (orig) => {
  const real = await orig();
  return { ...real, restoreAfterSignIn: (path, opts = {}) => real.restoreAfterSignIn(path, { ...opts, win: ctx.win }) };
});
vi.mock('./editorial/EdPage', () => ({ EdState: ({ title }) => <div>{title}</div> }));

import AuthCallback from './AuthCallback.jsx';
import { rememberReturnTo } from '../utils/authReturn.js';
import { markOAuthSource } from '../utils/oauthNewAccount.js';

let root, host, replace;
const setUrl = (path) => window.history.replaceState(null, '', path);

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  window.sessionStorage.clear(); window.localStorage.clear();
  ctx.user = { id: 'u1', email: 'founder@brand.com', created_at: new Date().toISOString(), last_sign_in_at: new Date().toISOString(), identities: [{ provider: 'google' }] };
  replace = vi.fn();
  ctx.win = {
    location: { get pathname() { return window.location.pathname; }, replace },
    history: window.history,
    setTimeout: window.setTimeout.bind(window), clearTimeout: window.clearTimeout.bind(window),
    dispatchEvent: (e) => window.dispatchEvent(e), PopStateEvent: window.PopStateEvent,
  };
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(async () => {
  await act(async () => root.unmount()); host.remove();
  setUrl('/');
});

// What App does when a shopper signs in: send her home.
const onAuthenticated = vi.fn(() => setUrl('/'));
const run = async () => act(async () => {
  root.render(<AuthCallback onAuthenticated={onAuthenticated} onStartQuiz={() => {}} onSignInAgain={() => {}} />);
  await new Promise((r) => setTimeout(r, 30));
});

describe('Google sign-in started on Brand Studio', () => {
  it('lands on Brand Studio (full page load), never the shopper "Page not found"', async () => {
    setUrl('/brand-studio?brand=Lava');
    rememberReturnTo();                 // the click on "Continue with Google"
    setUrl('/auth/callback?code=abc');  // Google sends her back here
    const popstate = vi.fn(); window.addEventListener('popstate', popstate);
    await run();
    expect(googleClient.auth.exchangeCodeForSession).toHaveBeenCalledWith('abc');
    expect(replace).toHaveBeenCalledWith('/brand-studio?brand=Lava');
    expect(popstate).not.toHaveBeenCalled(); // the old path: shopper app drawing /brand-studio = 404
    window.removeEventListener('popstate', popstate);
  });

  it('works for a brand-new account made by that Google sign-in', async () => {
    markOAuthSource('signin');          // she clicked the shopper "Sign in" earlier in this browser
    setUrl('/brand-studio');
    rememberReturnTo();                 // Brand Studio's Google button: clears that mark (authReturn.js)
    setUrl('/auth/callback?code=xyz');
    await run();
    expect(mainClient.auth.signOut).not.toHaveBeenCalled();
    expect(replace).toHaveBeenCalledWith('/brand-studio');
  });

  it('a shopper sign-in still goes where the shopper app sends her', async () => {
    setUrl('/auth/callback?code=s1');
    await run();
    expect(onAuthenticated).toHaveBeenCalled();
    expect(replace).not.toHaveBeenCalled();
  });
});
