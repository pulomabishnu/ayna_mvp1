// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';

const confirm = vi.fn();
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true, getPlatform: () => 'android' } }));
vi.mock('@capacitor/dialog', () => ({ Dialog: { confirm: (...a) => confirm(...a) } }));
const acknowledgeAnalytics = vi.fn();
const denyConsent = vi.fn();
vi.mock('../../utils/analyticsConsent', () => ({
  getStoredConsent: () => null,
  hasRecordedChoice: () => false,
  acknowledgeAnalytics: (...a) => acknowledgeAnalytics(...a),
  denyConsent: (...a) => denyConsent(...a),
}));
import { askAnalyticsChoice } from './systemPopups.js';

describe('one shared analytics alert (Dec 16 review)', () => {
  beforeEach(() => { confirm.mockReset(); acknowledgeAnalytics.mockReset(); denyConsent.mockReset(); window.posthog = { capture() {} }; });
  it('two callers at once see one alert and the answer is recorded once', async () => {
    let answer;
    confirm.mockImplementation(() => new Promise((r) => { answer = r; }));
    const a = askAnalyticsChoice(); const b = askAnalyticsChoice();
    await new Promise((r) => setTimeout(r, 0));
    answer({ value: true });
    await Promise.all([a, b]);
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(acknowledgeAnalytics).toHaveBeenCalledTimes(1);
    expect(denyConsent).not.toHaveBeenCalled();
  });
  it('an alert that fails to show is not a "no"', async () => {
    confirm.mockRejectedValue(new Error('no window'));
    await askAnalyticsChoice();
    expect(denyConsent).not.toHaveBeenCalled();
    expect(acknowledgeAnalytics).not.toHaveBeenCalled();
  });
  it('Don’t Allow is recorded as a no', async () => {
    confirm.mockResolvedValue({ value: false });
    await askAnalyticsChoice();
    expect(denyConsent).toHaveBeenCalledTimes(1);
  });
});
