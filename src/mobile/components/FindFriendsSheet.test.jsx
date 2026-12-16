// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

vi.mock('posthog-js', () => ({ default: { capture: vi.fn() } }));
vi.mock('../../utils/supabaseClient.js', () => ({ getSupabaseClient: () => null }));
import FindFriendsSheet from './FindFriendsSheet.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host; let root;
const flush = async () => { for (let i = 0; i < 5; i += 1) await act(async () => { await Promise.resolve(); }); };
const render = async (props) => {
  host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host);
  await act(async () => { root.render(<FindFriendsSheet userId="me" inviteUrl="https://www.aynahealth.co/join?ref=x" onClose={() => {}} {...props} />); });
  await flush();
};
const contacts = [{ hash: 'h1', name: 'Maya', phone: '+15550100000' }];
const friends = [{ hash: 'h1', userId: 'u1', username: 'maya_k', displayName: 'Maya' }];
const followBtn = () => [...document.body.querySelectorAll('button')].find((b) => /Follow|Try again/.test(b.textContent));

describe('Find friends (Dec 16 review)', () => {
  afterEach(() => { if (root) act(() => root.unmount()); host?.remove(); root = null; });
  it('shows Following only after the follow worked', async () => {
    await render({ loadContacts: async () => contacts, matchFriends: async () => friends, addFriend: async () => {} });
    await act(async () => { followBtn().click(); });
    await flush();
    expect(document.body.textContent).toMatch('Following');
  });
  it('a failed follow offers Try again instead of claiming Following', async () => {
    await render({ loadContacts: async () => contacts, matchFriends: async () => friends, addFriend: async () => { throw new Error('offline'); } });
    await act(async () => { followBtn().click(); });
    await flush();
    expect(document.body.textContent).not.toMatch('Following');
    expect(followBtn().textContent).toMatch('Try again');
    expect(followBtn().disabled).toBe(false);
  });
});
