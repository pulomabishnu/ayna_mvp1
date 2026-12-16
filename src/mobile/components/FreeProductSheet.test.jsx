// @vitest-environment jsdom
// Dec 15 (founder: "it doesn't have to be the website"): the whole flow opens inside the app.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';

const api = vi.hoisted(() => ({ status: null }));
vi.mock('../../utils/supabaseClient.js', () => ({ getSupabaseClient: () => ({ auth: { getUser: async () => ({ data: { user: { id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee', email: 'a@b.co' } } }) } }) }));
vi.mock('../../components/freeProduct/campaignClient', async (orig) => ({
  ...(await orig()),
  getCampaignStatus: vi.fn(async () => api.status),
  track: vi.fn(), trackOnce: vi.fn(),
}));
import FreeProductSheet from './FreeProductSheet.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let host; let root;
const flush = async () => { for (let i = 0; i < 40; i += 1) await act(async () => { await new Promise((r) => setTimeout(r, 50)); }); };
beforeEach(() => { host = document.createElement('div'); document.body.appendChild(host); root = createRoot(host); });
afterEach(() => { act(() => root.unmount()); host.remove(); });

describe('free product sheet in the app', () => {
  it('shows the progress page with rules and friends, in a closable full-screen sheet', async () => {
    api.status = { campaign: { live: true, launched: true, feedbackRequired: 3, referralsRequired: 3, postsRequired: 1, endsAt: '2027-02-01T04:59:59Z', feedbackMinChars: 120 }, feedback: [], feedbackComplete: 0, referralsVerified: 1, referrals: [], eligible: false, claim: null };
    const onClose = vi.fn();
    await act(async () => { root.render(<FreeProductSheet onClose={onClose} />); });
    await flush();
    const t = document.body.textContent; // the sheet portals to the app root (or body)
    expect(t).toMatch('Free product');
    expect(t).toMatch(/One Community post/);
    expect(t).toMatch(/US addresses/);
    document.querySelector(".fps__x").click();
    expect(onClose).toHaveBeenCalled();
  });
});
