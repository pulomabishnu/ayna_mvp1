// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CONSENT_STORAGE_KEY, HEALTH_TOTALS_NOTICE, grantConsent, denyConsent, getHealthTotalsChoice } from './analyticsConsent.js';
import { shouldSaveChoice, syncHealthTotalsChoice, watchHealthTotalsChoice } from './healthTotalsConsent.js';

const ph = () => ({ opt_in_capturing: vi.fn(), opt_out_capturing: vi.fn(), capture: vi.fn() });
const sb = () => ({ auth: { updateUser: vi.fn(async () => ({ error: null })) } });
const gpc = (v) => Object.defineProperty(navigator, 'globalPrivacyControl', { value: v, configurable: true });

describe('quiz totals choice', () => {
  beforeEach(() => { localStorage.clear(); gpc(undefined); });
  afterEach(() => gpc(undefined));

  it('a new yes counts; a yes from before the wording changed does not', () => {
    expect(getHealthTotalsChoice()).toBeNull();
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ decision: 'granted', timestamp: new Date().toISOString() }));
    expect(getHealthTotalsChoice()).toBeNull();
    grantConsent(ph());
    expect(getHealthTotalsChoice()).toMatchObject({ choice: 'granted', notice: HEALTH_TOTALS_NOTICE });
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
    expect(await syncHealthTotalsChoice(supabase, user)).toBe(false);
    await watchHealthTotalsChoice(supabase, user);
    grantConsent(ph());
    expect(supabase.auth.updateUser).toHaveBeenCalledTimes(1);
    const { data } = supabase.auth.updateUser.mock.calls[0][0];
    expect(Object.keys(data)).toEqual(['health_totals_choice']);
    expect(data.health_totals_choice).toMatchObject({ choice: 'granted', notice: HEALTH_TOTALS_NOTICE });
    denyConsent(ph());
    expect(supabase.auth.updateUser.mock.calls[1][0].data.health_totals_choice.choice).toBe('denied');
  });
});
