import { describe, it, expect, vi } from 'vitest';
import { NATIVE_APP_INFO, saveNativeAppInfo, storeEnvLabel } from './nativeAppInfo.js';

describe('native app info for analytics', () => {
  it('names the store from the StoreKit environment', () => {
    expect(storeEnvLabel('Production')).toBe('App Store');
    expect(storeEnvLabel('Sandbox')).toBe('TestFlight');
    expect(storeEnvLabel('Xcode')).toBe('Xcode');
    expect(storeEnvLabel(null)).toBe('');
  });
  it('remembers what it learned and registers it with PostHog', () => {
    const ph = { register: vi.fn() };
    saveNativeAppInfo({ $app_build: '2026111619', app_store_env: 'App Store' }, ph);
    expect(ph.register).toHaveBeenCalledWith({ $app_build: '2026111619', app_store_env: 'App Store' });
    expect(NATIVE_APP_INFO).toMatchObject({ $app_build: '2026111619', app_store_env: 'App Store' });
  });
});
