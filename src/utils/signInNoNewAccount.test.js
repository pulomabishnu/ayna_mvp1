// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { isUnknownOAuthSignIn } from './oauthNewAccount.js';
import { safeReturnPath, rememberAuthReturnPath, takeAuthReturnPath } from './authReturnPath.js';

const NOW = Date.parse('2026-12-02T16:00:00Z');
const google = [{ provider: 'google' }];
const fresh = { id: 'u1', created_at: '2026-12-02T15:59:50Z', last_sign_in_at: '2026-12-02T15:59:51Z', identities: google };

describe('Sign in with Google never makes an account (Dec 2)', () => {
  it('an account this sign-in just created is unknown', () => {
    expect(isUnknownOAuthSignIn({ user: fresh, source: 'signin', now: NOW })).toBe(true);
    expect(isUnknownOAuthSignIn({ user: fresh, source: 'free-product', now: NOW })).toBe(true);
  });
  it('the post-quiz save (and Create account) still makes one', () => {
    expect(isUnknownOAuthSignIn({ user: fresh, source: 'save', now: NOW })).toBe(false);
    expect(isUnknownOAuthSignIn({ user: fresh, source: null, now: NOW })).toBe(false);
  });
  it('existing accounts sign in as normal', () => {
    expect(isUnknownOAuthSignIn({ user: { ...fresh, created_at: '2026-10-01T00:00:00Z' }, source: 'signin', now: NOW })).toBe(false);
    expect(isUnknownOAuthSignIn({ user: { ...fresh, identities: [{ provider: 'email' }, ...google] }, source: 'signin', now: NOW })).toBe(false);
    expect(isUnknownOAuthSignIn({ user: { ...fresh, last_sign_in_at: '2026-12-02T16:09:00Z' }, source: 'signin', now: NOW })).toBe(false);
  });
});

describe('back to the page she signed in from', () => {
  beforeEach(() => { sessionStorage.clear(); });
  it('keeps same-site pages and skips the landing, callbacks, quiz and other sites', () => {
    expect(safeReturnPath('/free-product')).toBe('/free-product');
    expect(safeReturnPath('/shop?x=1')).toBe('/shop?x=1');
    for (const bad of ['/', '/auth/callback', '/quiz', '/confirmed', '//evil.com', '/\\evil.com', 'https://evil.com', null]) expect(safeReturnPath(bad)).toBeNull();
  });
  it('round-trips once and expires', () => {
    window.history.replaceState(null, '', '/free-product');
    expect(rememberAuthReturnPath(window, 1000)).toBe('/free-product');
    expect(takeAuthReturnPath(window, 2000)).toBe('/free-product');
    expect(takeAuthReturnPath(window, 2000)).toBeNull();
    rememberAuthReturnPath(window, 0);
    expect(takeAuthReturnPath(window, 31 * 60 * 1000)).toBeNull();
  });
});

const app = fs.readFileSync(path.join(process.cwd(), 'src/App.jsx'), 'utf8');
describe('App wiring', () => {
  it('the Google return never replaces a page the sign-in already opened', () => {
    expect(app).toMatch(/if \(currentViewRef\.current !== 'auth-callback'\) \{ authReturnPathRef\.current = null; return; \}/);
  });
  it('the quiz door in the free product sign-in comes back to the campaign', () => {
    expect(app).toMatch(/onStartEcosystem=\{\(\) => \{ if \(pendingAction === 'free-product' \|\| pendingAction === 'free-product-reward'\) markReturnToFreeProduct\(\);/);
  });
  it('saving matches after a quiz started from /free-product goes back there', () => {
    expect(app).toMatch(/setCurrentView\(watched && takeReturnToFreeProduct\(\) \? 'free-product' : 'ecosystem'\)/);
  });
});
