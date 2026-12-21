// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CONSENT_STORAGE_KEY, grantConsent, denyConsent, getHealthTotalsChoice } from './analyticsConsent.js';
import { shouldSaveChoice, syncHealthTotalsChoice, watchHealthTotalsChoice } from './healthTotalsConsent.js';

const ph = () => ({ opt_in_capturing: vi.fn(), opt_out_capturing: vi.fn(), capture: vi.fn() });
const sb = () => ({ auth: { updateUser: vi.fn(async () => ({ error: null })) } });
const gpc = (v) => Object.defineProperty(navigator, 'globalPrivacyControl', { value: v, configurable: true });

describe('quiz totals choice', () => {
  beforeEach(() => { localStorage.clear(); gpc(undefined); });
  afterEach(() => gpc(undefined));

  it('a no made before this shipped is picked up from the device', () => {
    expect(getHealthTotalsChoice()).toBeNull();
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ decision: 'denied', timestamp: '2026-11-01T00:00:00Z' }));
    expect(getHealthTotalsChoice()).toMatchObject({ choice: 'denied', at: '2026-11-01T00:00:00Z' });
  });
  it('a no and Global Privacy Control are both a no', () => {
    denyConsent(ph());
    expect(getHealthTotalsChoice().choice).toBe('denied');
    grantConsent(ph()); gpc(true);
    expect(getHealthTotalsChoice().choice).toBe('denied');
  });
  it('the newest choice wins across devices', () => {
    const yes = { choice: 'granted', at: '2026-12-22T10:00:00Z' };
    expect(shouldSaveChoice(yes, undefined)).toBe(true);
    expect(shouldSaveChoice(yes, { choice: 'denied', at: '2026-12-23T10:00:00Z' })).toBe(false);
    expect(shouldSaveChoice({ choice: 'denied', at: '2026-12-24T10:00:00Z' }, yes)).toBe(true);
    expect(shouldSaveChoice(yes, yes)).toBe(false);
  });
  it('saves only the choice to the account, and again when it changes', async () => {
    const supabase = sb(); const user = { id: 'u1', user_metadata: {} };
    await watchHealthTotalsChoice(supabase, user);
    expect(supabase.auth.updateUser.mock.calls[0][0].data.health_totals_choice.choice).toBe('undecided');
    grantConsent(ph());
    expect(supabase.auth.updateUser).toHaveBeenCalledTimes(2);
    const { data } = supabase.auth.updateUser.mock.calls[1][0];
    expect(Object.keys(data)).toEqual(['health_totals_choice']);
    expect(data.health_totals_choice).toMatchObject({ choice: 'granted' });
    denyConsent(ph());
    expect(supabase.auth.updateUser.mock.calls[2][0].data.health_totals_choice.choice).toBe('denied');
  });
  it('undecided is saved once, never replaces a choice, and an older no still replaces it', async () => {
    const undecided = { choice: 'undecided', at: '2026-12-22T10:00:00Z' };
    const oldNo = { choice: 'denied', at: '2026-11-01T10:00:00Z' };
    expect(shouldSaveChoice(undecided, oldNo)).toBe(false);
    expect(shouldSaveChoice(oldNo, undecided)).toBe(true);
    const supabase = sb();
    expect(await syncHealthTotalsChoice(supabase, { id: 'u1', user_metadata: { health_totals_choice: undecided } })).toBe(false);
    expect(supabase.auth.updateUser).not.toHaveBeenCalled();
  });
});
