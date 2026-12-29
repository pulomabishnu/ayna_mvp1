// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../utils/authToken', () => ({ getAccessToken: vi.fn(async () => 'tok') }));
vi.mock('../utils/supabaseClient', () => ({ getSupabaseClient: () => null }));
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => false } }));

import { BrandStudioNudge } from './BrandStudioNudge.jsx';
import { checkBrandMember } from '../utils/brandStudioMember';

const reply = (member) => vi.fn(async () => ({ ok: true, json: async () => ({ member }) }));
let root, host;
beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  window.sessionStorage.clear(); window.localStorage.clear();
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); });
const render = async (el) => act(async () => { root.render(el); await new Promise((r) => setTimeout(r, 0)); });

describe('BrandStudioNudge', () => {
  it('shows "Open it" to a brand member', async () => {
    await render(<BrandStudioNudge userId="u1" fetchImpl={reply(true)} />);
    expect(host.textContent).toContain('Looking for Brand Studio?');
    expect(host.textContent).toContain('Open it');
  });

  it('shows nothing to a shopper', async () => {
    const f = reply(false);
    await render(<BrandStudioNudge userId="u2" fetchImpl={f} />);
    expect(f).toHaveBeenCalled();
    expect(host.textContent).toBe('');
  });

  it('shows nothing when signed out', async () => {
    const f = reply(true);
    await render(<BrandStudioNudge userId={null} fetchImpl={f} />);
    expect(f).not.toHaveBeenCalled();
    expect(host.textContent).toBe('');
  });

  it('stays hidden after closing', async () => {
    await render(<BrandStudioNudge userId="u3" fetchImpl={reply(true)} />);
    await act(async () => host.querySelector('button[aria-label="Hide"]').click());
    expect(host.textContent).toBe('');
    await act(async () => root.unmount());
    root = createRoot(host);
    await render(<BrandStudioNudge userId="u3" fetchImpl={reply(true)} />);
    expect(host.textContent).toBe('');
  });

  it('sends the token and asks once per session', async () => {
    const f = reply(true);
    expect(await checkBrandMember('u4', { fetchImpl: f })).toBe(true);
    expect(await checkBrandMember('u4', { fetchImpl: f })).toBe(true);
    expect(f).toHaveBeenCalledTimes(1);
    expect(f.mock.calls[0][1].headers.Authorization).toBe('Bearer tok');
  });

  it('a failed check shows nothing', async () => {
    expect(await checkBrandMember('u5', { fetchImpl: vi.fn(async () => ({ ok: false })) })).toBe(false);
  });
});
