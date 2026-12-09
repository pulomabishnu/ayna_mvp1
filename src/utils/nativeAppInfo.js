// Last known app version, build and store (App Store, TestFlight or Xcode) for analytics.
// Cached in localStorage so the very first events of a launch carry them too.
// Not personal: the same for every user of a build.
const APP_INFO_KEY = 'ayna:app_info';

export const NATIVE_APP_INFO = (() => {
  try { return { ...JSON.parse(globalThis.localStorage?.getItem(APP_INFO_KEY) || '{}') }; } catch { return {}; }
})();

export function saveNativeAppInfo(next, ph) {
  Object.assign(NATIVE_APP_INFO, next);
  try { globalThis.localStorage?.setItem(APP_INFO_KEY, JSON.stringify(NATIVE_APP_INFO)); } catch { /* storage blocked */ }
  try { ph?.register(next); } catch { /* ignore */ }
}

// StoreKit's AppTransaction environment. Sandbox covers TestFlight and App Review.
export const storeEnvLabel = (env) => ({ Production: 'App Store', Sandbox: 'TestFlight', Xcode: 'Xcode' })[env] || '';
