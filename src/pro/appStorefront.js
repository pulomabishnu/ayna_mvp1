import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { AynaStore } from 'capacitor-ayna-store';

/**
 * May the iPhone app link to buying Pro on the web? Apple allows it for the US App Store
 * storefront only (Guideline 3.1.1(a), May 2025); everywhere else the app may not point to an
 * outside purchase. Founder decision (Ameera, Nov 15): sell Pro in the app through the web
 * checkout for US App Store users. Unknown storefront = not allowed (the safe answer).
 *   'web'     not the iPhone app: the normal Stripe checkout
 *   'us_link' iPhone app, US App Store: prices + a link to checkout on aynahealth.co
 *   'none'    iPhone app anywhere else (or we can't tell): no prices, no link
 *
 * Android (founder, Dec 6: "i want ppl to be able to buy it on android"): Google Play's US
 * external content links program. Play itself says whether the program is available to this
 * user (US, enrolled app); if it is, the app links to ayna's checkout through Play.
 *   'play_link' Android app, program available: prices + a link to checkout on aynahealth.co
 */
let cached = null;
let pending = null;

export function proPurchaseModeFor({ native, countryCode }) {
  if (!native) return 'web';
  return countryCode === 'USA' ? 'us_link' : 'none';
}

export function playPurchaseModeFor(result) {
  return result?.available === true ? 'play_link' : 'none';
}

export async function loadProPurchaseMode({ native = isNative(), platform = currentPlatform(), lookup } = {}) {
  if (!native) return 'web';
  const android = platform === 'android';
  lookup ||= android ? () => AynaStore.externalLinkAvailable() : () => AynaStore.storefront();
  const decide = android ? playPurchaseModeFor : (r) => proPurchaseModeFor({ native, countryCode: r?.countryCode || null });
  if (cached) return cached;
  if (!pending) {
    pending = Promise.resolve().then(lookup).then(decide).catch(() => 'none')
      .then((mode) => { cached = mode; pending = null; return mode; });
  }
  return pending;
}

function isNative() { try { return Capacitor.isNativePlatform(); } catch { return false; } }
function currentPlatform() { try { return Capacitor.getPlatform(); } catch { return 'web'; } }

/** Modes where the app may show prices and a way to buy on aynahealth.co. */
export function canLinkToCheckout(mode) { return mode === 'us_link' || mode === 'play_link'; }

/** In a component: 'web' | 'us_link' | 'play_link' | 'none'; 'none' until the store answers. */
export function useProPurchaseMode(nativeOverride) {
  const native = nativeOverride ?? isNative();
  const [loaded, setLoaded] = useState(() => cached);
  useEffect(() => {
    if (!native) return undefined;
    let live = true;
    loadProPurchaseMode({ native }).then((m) => { if (live) setLoaded(m); });
    return () => { live = false; };
  }, [native]);
  if (!native) return 'web';
  return loaded || 'none';
}

export function _resetStorefront() { cached = null; pending = null; }
