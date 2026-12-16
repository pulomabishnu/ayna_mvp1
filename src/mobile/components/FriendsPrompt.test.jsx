// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import FriendsPrompt from './FriendsPrompt.jsx';
import { markFriendsPrompt, takeFriendsPrompt } from '../utils/invite.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host; let root;
const render = (el) => { host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host); act(() => { root.render(el); }); };
const text = () => document.body.textContent;
describe('new-account friends prompt', () => {
  beforeEach(() => { localStorage.clear(); vi.useRealTimers(); });
  afterEach(() => { if (root) act(() => root.unmount()); host?.remove(); root = null; });
  it('shows once per account, only after the username step marked it', () => {
    expect(takeFriendsPrompt('u1')).toBe(false);
    markFriendsPrompt('u1');
    expect(takeFriendsPrompt('u1')).toBe(true);
    expect(takeFriendsPrompt('u1')).toBe(false);
    expect(takeFriendsPrompt('u2')).toBe(false);
  });
  it('waits until nothing else is open, then asks to invite 3 friends with Not now', () => {
    vi.useFakeTimers();
    markFriendsPrompt('u1');
    const other = document.createElement('div'); other.setAttribute('role', 'dialog'); document.body.appendChild(other);
    render(<FriendsPrompt userId="u1" url="https://www.aynahealth.co/?ref=abc" ready />);
    act(() => { vi.advanceTimersByTime(5000); });
    expect(text()).not.toMatch(/Invite 3 friends/);
    other.remove();
    act(() => { vi.advanceTimersByTime(3000); });
    expect(text()).toMatch('Invite 3 friends toward a free product');
    expect(text()).toMatch('Not now');
    expect(text()).toMatch('Share link');
  });
  it('never shows when not ready (quiz, sign-in, another sheet)', () => {
    vi.useFakeTimers();
    markFriendsPrompt('u1');
    render(<FriendsPrompt userId="u1" url="https://www.aynahealth.co/?ref=abc" ready={false} />);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(text()).not.toMatch(/Invite 3 friends/);
    expect(localStorage.getItem('ayna:friends-prompt:u1')).toBe('pending');
  });
});
