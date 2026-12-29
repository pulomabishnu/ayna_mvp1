import './polyfills.js'
import { legacyPathFor } from './components/nav/mainTabs.js';
import { devPreviewOn } from './utils/devPreview.js';
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { firstTouch } from './utils/campaignAttribution.js';
import { Capacitor } from '@capacitor/core'
import JoinHandoff from './components/JoinHandoff.jsx'
import { NATIVE_APP_INFO, saveNativeAppInfo, storeEnvLabel } from './utils/nativeAppInfo.js'
import './styles/fonts.css'
import './styles/ay-tokens.css'
import './index.css'
import './styles/motion.css'
import './styles/finish.css'
import './styles/delight.css'
import { installDelight } from './utils/delightRuntime.js'
import { installMotion } from './utils/motion.js'
import { markPerf } from './utils/perfTimings.js'
import { countLanded, countJourneyStep } from './utils/journeyStep.js'
import { goLink } from './utils/goLinks.js'

// The whole mobile app (src/mobile/**, ~1.6MB of source) was bundled into the
// web entry chunk even though the web only ever shows it on /mobile-preview.
// Lazy-load it so normal website visitors never download it; native
// (Capacitor) builds load it from local assets, where the extra request is
// free.
import { BrandStudioNudgeForSignedIn } from './components/BrandStudioNudge.jsx'
const MobileApp = React.lazy(() => import('./mobile/MobileApp.jsx'))
import './styles/search-focus.css'
import './styles/page-tops.css'
import './styles/dark-nov9.css'
import './styles/pdp-nov9.css'
import { installNoEmDash } from './utils/noEmDashDom.js'
installDelight()
installMotion()
// DEV and local production builds on localhost only (never real hosts, never the native app):
// remember ?fixture=community|today for this tab before the router tidies the URL.
if (devPreviewOn()) {
  // ?fixture=today (and today-care, today-pregnant): src/health/todayDevFixture.js.
  try { const f = new URLSearchParams(window.location.search).get('fixture'); if (/^(community|today(-care|-pregnant)?)$/.test(f || '')) sessionStorage.setItem('ayna_dev_fixture', f) } catch { /* private mode */ }
}
import posthog from 'posthog-js'
import { getInternalIds, tagInternalUserIfNeeded } from './utils/posthogInternal'
import { hasInternalBrowserMarker, tagFounderAnalyticsIfNeeded } from './utils/founderAnalytics'
import { applyStoredConsent, getStoredConsent } from './utils/analyticsConsent'
import { appErrorProperties, redactErrorMessage, exceptionProperties } from './utils/errorAnalytics'
import { sanitizeEventPayload } from './utils/analyticsSanitize'
import { applyConsentTier } from './utils/essentialAnalytics'
import { analyticsPlatform, analyticsEnvironment, resolvePosthogKey } from './utils/analyticsPlatform'
import { nativePosthogTransportConfig } from './utils/nativePosthogTransport.js'
import { trackAppOpened, eventSurface } from './utils/analyticsEvents.js'

// One origin only. Sign-in keeps its session (and the PKCE code verifier) per
// origin, and Supabase sends every sign-in back to www.aynahealth.co. Someone who
// started on aynahealth.co (the Luma and Instagram links) came back to www with
// nothing to finish the sign-in with, then landed on aynahealth.co signed out.
// vercel.json redirects aynahealth.co to www too; this covers a cached page.
if (window.location.hostname === 'aynamvp1.vercel.app' || window.location.hostname === 'aynahealth.co') {
  window.location.replace(
    'https://www.aynahealth.co' + window.location.pathname + window.location.search + window.location.hash
  );
}

// App builds are made on a laptop, not on Vercel, and a missing .env key
// silently turned analytics off: the TestFlight app has never sent an event.
// The native build falls back to the project's public key (the same phc_ key
// every website visitor already downloads), so it can't be built without it.
// Nov 16 (founder screenshot: product page cut off on the right, tab bar too): in the iPhone app the page could
// end up zoomed in (a pinch, or iOS zooming into a text box) and stay that way. A native app doesn't zoom
// its own screens; text size still follows the phone's settings. The website keeps pinch-zoom.
if (Capacitor.isNativePlatform()) {
  try {
    const vp = document.querySelector('meta[name=viewport]');
    if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover');
    document.documentElement.classList.add('is-native-app');
  } catch { /* no DOM */ }
  // Nov 16 (checklist #33: "making iPhone Text Size bigger doesn't change anything"): follow the phone's
  // Text Size. iOS sizes the -apple-system-body font from it (17px at the default); the app scales by the
  // same ratio, capped so layouts hold. Checked again whenever she comes back to the app (from Settings).
  const applyTextSize = () => {
    try {
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;font:-apple-system-body;';
      probe.textContent = 'a';
      document.body.appendChild(probe);
      const px = parseFloat(getComputedStyle(probe).fontSize) || 17;
      probe.remove();
      const scale = Math.min(1.3, Math.max(1, px / 17));
      // Dec 14 (founder on TestFlight: big iPhone text "hides all the buttons"): zooming the whole page
      // left only ~300pt of width, pushing the header buttons off the right and the tab bar off the
      // bottom. iOS's own text-size-adjust grows the text only; the page keeps the phone's real width.
      const root = document.documentElement;
      root.style.zoom = '';
      root.style.webkitTextSizeAdjust = scale === 1 ? '100%' : `${Math.round(scale * 100)}%`;
      root.style.setProperty('--ay-system-text-scale', String(scale));
      root.classList.toggle('is-big-text', scale >= 1.12);
    } catch { /* no DOM */ }
  };
  if (document.body) applyTextSize(); else window.addEventListener('DOMContentLoaded', applyTextSize, { once: true });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') applyTextSize(); });
}

const POSTHOG_KEY = resolvePosthogKey(import.meta.env.VITE_PUBLIC_POSTHOG_KEY, Capacitor.isNativePlatform());
// Default to the first-party /ingest proxy (see vercel.json rewrites) rather
// than PostHog's own domain directly, ad blockers (uBlock, Brave, Safari's
// tracking prevention) block requests to *.posthog.com/*.i.posthog.com by
// domain, silently dropping every event for a real share of visitors. Same
// project, same data, just routed through our own domain so it isn't
// recognizable as third-party analytics traffic.
//
// The native app is the exception: it loads from a local capacitor:// origin
// (same reason as src/utils/apiUrl.js), so a relative '/ingest' resolves to
// the bundled files and every app event was silently dropped. There's no ad
// blocker in the native WebView, so it talks to PostHog directly. (Ram, PR #43)
const POSTHOG_HOST = Capacitor.isNativePlatform()
  ? 'https://us.i.posthog.com'
  : (import.meta.env.VITE_PUBLIC_POSTHOG_HOST || '/ingest');
// Only the live site and the native app report analytics. Vercel previews
// (*.vercel.app) and local dev used to send into the production project
// (27% of events in 90 days), so they stay off entirely.
const ANALYTICS_HOST_ALLOWED = Capacitor.isNativePlatform()
  || (typeof window !== 'undefined' && /^(www\.)?aynahealth\.co$/i.test(window.location.hostname));
const ANALYTICS_PLATFORM = analyticsPlatform(Capacitor.isNativePlatform(), Capacitor.getPlatform());
const GPC_ENABLED = typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true;
const STORED_ANALYTICS_PREF = getStoredConsent();
const ANALYTICS_ID_PREFIX = 'ayna_analytics_id_v1:';

// PostHog must not use the same identifier as Supabase. A random analytics ID
// per signed-in account/browser keeps product analytics useful without making
// the analytics warehouse directly joinable to reproductive-health rows by ID.
function opaqueAccountKey(value) {
  const s = String(value || '');
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 ^ c, 2246822519);
  }
  return `${(h1 >>> 0).toString(36)}${(h2 >>> 0).toString(36)}`;
}

function randomAnalyticsId() {
  try {
    if (globalThis.crypto?.randomUUID) return `ayna_${globalThis.crypto.randomUUID()}`;
  } catch { /* ignore */ }
  return `ayna_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 14)}`;
}

function analyticsIdForAuthId(authId) {
  if (!authId || typeof window === 'undefined') return randomAnalyticsId();
  const key = `${ANALYTICS_ID_PREFIX}${opaqueAccountKey(authId)}`;
  try {
    const existing = window.localStorage.getItem(key);
    if (existing?.startsWith('ayna_')) return existing;
    const next = randomAnalyticsId();
    window.localStorage.setItem(key, next);
    return next;
  } catch {
    // Private mode: keep analytics working for this session without falling
    // back to the Supabase UUID.
    return randomAnalyticsId();
  }
}

// App.jsx still calls posthog.identify(supabaseUserId, { email }) in two legacy
// auth paths. Intercept at the analytics boundary: discard those PII person
// properties and substitute a dedicated random analytics identifier. The email
// is inspected locally only to recognize the three founders; it is never passed
// through to PostHog.
const originalIdentify = typeof posthog.identify === 'function'
  ? posthog.identify.bind(posthog)
  : null;
if (originalIdentify) {
  posthog.identify = (authId, properties = {}) => {
    const analyticsId = analyticsIdForAuthId(authId);
    const result = originalIdentify(analyticsId);

    // Founder filtering is account-based, so a new phone/laptop/browser becomes
    // internal as soon as Ameera, Eliz, or Puloma signs in once. The helper also
    // persists a local browser marker for future signed-out visits.
    tagFounderAnalyticsIfNeeded(posthog, properties?.email);

    // Preserve the older explicit-ID filter for previously-known internal test
    // devices and accounts.
    try {
      const internalIds = getInternalIds();
      if (internalIds.has(String(authId)) || internalIds.has(analyticsId)) {
        posthog.register?.({ is_internal: true });
        posthog.people?.set?.({ is_internal: true });
      }
    } catch { /* ignore */ }
    return result;
  };
}

function sanitizePosthogEvent(event) {
  // Once this browser has been recognized as one of the three founders, do not
  // send further analytics at all. The PostHog person is also tagged internal
  // at sign-in so any earlier anonymous events from a brand-new browser can be
  // excluded by the internal-user filter after identity merge.
  if (hasInternalBrowserMarker()) return null;
  // Campus Resources (sexual-assault support directory): never send ANY event
  // from this page. A pageview or click there would reveal that a specific
  // visitor looked for these resources.
  if (typeof window !== 'undefined' && /^\/campus-resources(\/|$)/.test(window.location.pathname)) return null;
  // platform on every event, including the first pageview (which can be sent
  // before the `loaded` register below takes effect). Free text typed into
  // Shop/Community search (?q=) is stripped from every URL property.
  // Pageviews on a moved page also carry the old address (legacy_path: /shop,
  // /library, /ecosystem, /health), so dashboards built on those keep counting.
  // Before a choice, only the anonymous essential tier (pageviews, errors) is
  // sent; a decline or GPC sends nothing. See src/utils/essentialAnalytics.js.
  // Account/privacy controls opt out through the SDK without writing the
  // banner's key, so an explicit SDK denial counts as "Keep analytics off".
  let optedIn = false;
  let sdkDenied = false;
  try {
    optedIn = posthog.has_opted_in_capturing?.() === true;
    sdkDenied = posthog.get_explicit_consent_status?.() === 'denied';
  } catch { /* treat as not opted in */ }
  const stored = sdkDenied ? 'denied' : getStoredConsent();
  const legacy = event?.event === '$pageview' && typeof window !== 'undefined' ? legacyPathFor(window.location.pathname) : null;
  // Opted-in visitors agreed to analytics that include the products they view
  // and click; everyone else's product IDs/names and /product/<id> are stripped.
  const clean = sanitizeEventPayload(
    event,
    legacy ? { platform: ANALYTICS_PLATFORM, legacy_path: legacy } : { platform: ANALYTICS_PLATFORM },
    { allowProducts: optedIn && !GPC_ENABLED },
  );
  // Capacitor's WebView reports $host=localhost even in a shipped iPhone app.
  // The project's test-traffic rule excludes localhost, hiding every real app
  // event. Keep the capacitor:// URL, but give native events a distinct host.
  if (Capacitor.isNativePlatform() && clean?.properties) {
    clean.properties.$host = 'native.aynahealth.co';
    // Build and store on every app event, even ones sent before the async lookups finish
    // (Dec 8: 30% of app opens had no build, and TestFlight and App Store share one build).
    for (const [k, v] of Object.entries(NATIVE_APP_INFO)) if (v && !clean.properties[k]) clean.properties[k] = v;
  }
  return applyConsentTier(clean, { optedIn, gpc: GPC_ENABLED, stored });
}

if (!POSTHOG_KEY) {
  console.warn('[Ayna/PostHog] VITE_PUBLIC_POSTHOG_KEY is not set; analytics are disabled.');
} else if (!ANALYTICS_HOST_ALLOWED) {
  console.info('[Ayna/PostHog] analytics are off on this host (preview or local).');
} else {
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    // CapacitorHttp patches fetch/XHR on iOS. Disable compressed Blob bodies
    // and queued/batched requests ONLY inside native builds so iPhone events
    // use individual plain fetch requests. Web batching is unchanged.
    ...nativePosthogTransportConfig(Capacitor.isNativePlatform()),
    // Only meaningful when api_host is a same-origin proxy (the default
    // above), tells the SDK where the real PostHog app lives so in-app
    // links (session recordings, the toolbar) still resolve correctly
    // instead of trying to open a URL under our own /ingest path.
    ui_host: 'https://us.posthog.com',
    person_profiles: 'always',
    autocapture: false,
    // The router uses history.pushState (see App.jsx), so `true` only ever
    // recorded the first page of a visit: 88% of sessions logged exactly one
    // pageview, and in-app routes like /quiz never appeared. 'history_change'
    // also records each client-side navigation. before_send still drops
    // anything on /campus-resources, since it runs after the URL changes. (Ram, PR #47)
    capture_pageview: 'history_change',
    mask_all_text: true,
    disable_session_recording: true,
    ip: false,
    // For a reproductive-health product, optional analytics stays OFF until
    // the user explicitly opts in. A stale grant also defaults to OFF.
    // GPC always disables capture here. No region lookup can silently enable it.
    opt_out_capturing_by_default: GPC_ENABLED || STORED_ANALYTICS_PREF !== 'granted',
    // Not opted in = cookieless: no cookies, storage or ID, so we can still
    // tell whether anyone visits and whether the site breaks. before_send
    // limits that to pageviews and errors and drops everything after a
    // decline or GPC. Requires "Cookieless server hash mode" in PostHog
    // project settings, or PostHog discards these events.
    cookieless_mode: 'on_reject',
    before_send: sanitizePosthogEvent,
    // Automatic exception capture can include raw error messages/stacks. In a
    // health product those may accidentally contain user-entered context, so
    // we send only a coarse, explicitly-sanitized app_error event below.
    // posthog-js reads `capture_exceptions`; `errorTracking` is not an init
    // option, so on its own it never disabled anything (only the project
    // setting did). Kept alongside in case it's referenced elsewhere. (Ram, PR #47)
    capture_exceptions: false,
    errorTracking: { autocaptureExceptions: false },
    loaded: (ph) => {
      window.posthog = ph;
      // Never override GPC by looking up a region; otherwise restore an
      // explicitly granted consent or continue with the default-off state.
      if (!GPC_ENABLED) applyStoredConsent(ph);
      tagFounderAnalyticsIfNeeded(ph);
      tagInternalUserIfNeeded(ph);
      // Every event says where it came from, so app and website separate
      // with one filter: platform = ios_app / android_app / web.
      ph.register({ platform: ANALYTICS_PLATFORM, environment: analyticsEnvironment(Boolean(import.meta.env.DEV)) });
      // First-touch source on every event, so the TikTok funnel can be followed past the landing page.
      try { const ft = firstTouch(); if (ft.first_utm_source) ph.register(ft); } catch { /* storage blocked */ }
      // D1 / D7 / D30: one app_opened per local day (no health details).
      if (Capacitor.isNativePlatform()) registerNativeAppAnalytics(ph).then(() => trackAppOpened({ surface: 'app' }));
      else trackAppOpened({ surface: eventSurface() });
    },
  });
}

// Tracked email links (PR #207): /?go=<target> (or /go/<target>) records the visit and an anonymous go_<target> step, then forwards.
// The app itself isn't drawn, so nobody sees a flash of the home page or a "page not found" on the way.
const GO_LINK = typeof window !== 'undefined' && !Capacitor.isNativePlatform() ? goLink(window.location.pathname, window.location.search) : null;
if (GO_LINK) {
  if (GO_LINK.step) countJourneyStep(GO_LINK.step);
  // Give the pageview and the step a moment to leave (both also flush on unload), then forward.
  window.setTimeout(() => window.location.replace(GO_LINK.dest), POSTHOG_KEY && ANALYTICS_HOST_ALLOWED ? 600 : 150);
}

// The app runs posthog-js inside its WebView, so the native SDK's lifecycle
// events never existed. Send the same names ("Application Opened" etc.) and
// $app_version / $app_build, which the TestFlight dashboard already uses.
function registerNativeAppAnalytics(ph) {
  // Dec 16 audit: the open used to be sent before the build lookup finished, so a first launch had no build and the
  // first launch after an update carried the previous build. Wait for version, build and store (App Store /
  // TestFlight / Xcode), up to 1.5 s, then send. A missing or slow plugin still never drops the open.
  const info = import('@capacitor/app').then(({ App: CapApp }) => {
    try {
      CapApp.addListener('appStateChange', ({ isActive }) => {
        try { ph.capture(isActive ? 'Application Opened' : 'Application Backgrounded', isActive ? { from_background: true } : {}); } catch { /* ignore */ }
      });
    } catch { /* listener unavailable */ }
    return CapApp.getInfo().then((i) => saveNativeAppInfo({ $app_version: i?.version || '', $app_build: i?.build || '' }, ph));
  }).catch(() => { /* plugin missing in this build */ });
  // Which store this install came from. Older builds without the method just skip it.
  const store = import('capacitor-ayna-store').then(({ AynaStore }) => AynaStore.environment?.())
    .then((r) => { const env = storeEnvLabel(r?.environment); if (env) saveNativeAppInfo({ app_store_env: env }, ph); })
    .catch(() => { /* method missing or StoreKit unavailable */ });
  const ready = Promise.race([Promise.allSettled([info, store]), new Promise((r) => { setTimeout(r, 1500); })]);
  return ready.then(() => {
    try { ph.capture('Application Opened', { from_background: false }, { send_instantly: true, transport: 'fetch' }); } catch { /* ignore */ }
  });
}

// Vite's lazy-loaded chunks are hashed per deploy. A tab left open across a
// new deploy (we ship many in a session) still has the OLD hash cached in its
// React.lazy() closures, so the next click into Discovery/MyEcosystem/
// Articles 404s on a chunk that no longer exists on the CDN, surfacing as
// "Failed to fetch dynamically imported module" in this boundary. That's not
// a real app error, it's a stale asset manifest: reload once, automatically,
// rather than dead-ending on a scary error screen the user has to notice and
// click through. The sessionStorage flag caps it at one silent retry per
// session so a genuinely broken deploy still surfaces the real error instead
// of reload-looping forever.
const CHUNK_RELOAD_KEY = 'ayna_chunk_reload_attempted';
function isChunkLoadError(error) {
  return /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test(
    String(error?.message || error || '')
  );
}

class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null, recovering: false };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidMount() {
    // A clean mount means this reload (if any) actually fixed things, clear
    // the one-shot flag so a LATER, unrelated chunk error in the same tab
    // session (e.g. another deploy landing while it's still open) still gets
    // its own automatic retry instead of going straight to the error screen.
    try { sessionStorage.removeItem(CHUNK_RELOAD_KEY); } catch { /* private mode */ }
  }

  componentDidCatch(error, info) {
    console.error('App error:', error);
    try {
      // What broke and where: redacted message, nearest component (or the
      // current screen), code/status. $pathname comes from posthog-js.
      const props = appErrorProperties(error, info, {
        isChunkLoadError: isChunkLoadError(error),
        view: typeof window !== 'undefined' ? window.__aynaView : '',
      });
      posthog.capture('app_error', props);
      posthog.capture('$exception', exceptionProperties(props));
    } catch { /* analytics unavailable */ }

    if (!isChunkLoadError(error)) return;

    let alreadyTried = false;
    try { alreadyTried = sessionStorage.getItem(CHUNK_RELOAD_KEY) === '1'; } catch { /* storage unavailable */ }

    if (!alreadyTried) {
      try { sessionStorage.setItem(CHUNK_RELOAD_KEY, '1'); } catch { /* storage unavailable */ }
      this.setState({ recovering: true });
      window.location.reload();
    } else {
      try { sessionStorage.removeItem(CHUNK_RELOAD_KEY); } catch { /* storage unavailable */ }
    }
  }

  render() {
    if (this.state.recovering) {
      return <div style={{ minHeight: '100vh', boxSizing: 'border-box', padding: '48px 20px', background: '#ffedac', color: '#3e2723', font: "500 16px/1.5 'Figtree', system-ui, sans-serif", textAlign: 'center' }}>Updating…</div>;
    }

    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', boxSizing: 'border-box', padding: '64px 20px', background: '#ffedac', color: '#3e2723', font: "400 16px/1.5 'Figtree', system-ui, sans-serif" }}>
          <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h1 style={{ margin: '0 0 12px', font: "400 36px/1.1 var(--ay-heading, 'ayna Display', 'Figtree', system-ui, sans-serif)", letterSpacing: '-.01em' }}>This page didn’t load</h1>
          <p style={{ margin: 0, color: 'rgba(62,39,35,.8)' }}>ayna hit an error. Reload the page to try again.</p>
          <button type="button" onClick={() => window.location.reload()} style={{ marginTop: 24, minHeight: 52, padding: '0 28px', border: '1.5px solid #3e2723', borderRadius: 999, background: '#3e2723', color: '#ffedac', boxShadow: '3px 3px 0 #3e2723', font: "600 16px/1 'Figtree', system-ui, sans-serif", cursor: 'pointer' }}>
            Reload
          </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Native apps (iOS/Android via Capacitor) have no /mobile-preview URL to
// check, they always show the mobile UI. The web build still gates it
// behind the path, so the live website's normal routing is unaffected.
const isMobilePreview = window.location.pathname === '/mobile-preview' || Capacitor.isNativePlatform();
// The app's typefaces are self-hosted (styles/fonts.css): nothing loads from Google at runtime, so the app works offline.

// Native app: shop and article links open in an in-app browser sheet
// (SFSafariViewController / Custom Tabs) instead of leaving ayna, so people
// don't lose their place (focus group, Oct 19). Done once, for every external
// link, so no screen can forget it.
if (Capacitor.isNativePlatform()) {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const a = event.target?.closest?.('a[href]');
    if (!a) return;
    let url;
    try { url = new URL(a.getAttribute('href'), window.location.href); } catch { return; }
    if (!/^https?:$/.test(url.protocol) || url.origin === window.location.origin) return;
    event.preventDefault();
    import('@capacitor/browser')
      .then(({ Browser }) => Browser.open({ url: url.toString(), presentationStyle: 'popover' }))
      .catch(() => { window.open(url.toString(), '_blank'); });
  }, true);
  // Nov 16: after paying for ayna Pro on aynahealth.co in the in-app browser, closing it brings her back here
  // with Pro unlocked right away (the page re-reads her Pro status; it used to wait up to a minute).
  // Also on returning to the app from Safari.
  const recheckPro = () => { try { window.dispatchEvent(new Event('ayna:pro-changed')); } catch { /* old browser */ } };
  import('@capacitor/browser').then(({ Browser }) => { try { Browser.addListener('browserFinished', recheckPro); } catch { /* listener unavailable */ } }).catch(() => {});
  import('@capacitor/app').then(({ App: CapApp }) => { try { CapApp.addListener('appStateChange', ({ isActive }) => { if (isActive) recheckPro(); }); } catch { /* listener unavailable */ } }).catch(() => {});
}

// Lock pinch-zoom in the native app only. The WKWebView has no browser chrome
// to reset an accidental pinch, so once someone zooms in there is no way
// back to 100% and the whole layout stays broken, this is the "you can
// zoom out when you zoom in" bug. The web build keeps normal pinch-zoom
// (accessibility), so this only touches the meta tag on native.
if (Capacitor.isNativePlatform()) {
  const viewportMeta = document.querySelector('meta[name="viewport"]');
  if (viewportMeta) {
    viewportMeta.setAttribute(
      'content',
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
    );
  }
}

// While the app code loads: the page colour of the theme she picked (espresso in dark,
// butter in light), so there is no off-white flash before the first screen.
function mobileLoadingBackground() {
  try {
    const pick = localStorage.getItem('ayna_mobile_theme_pick_v2') || (localStorage.getItem('ayna_mobile_theme_v1') === 'dark' ? 'dark' : null);
    const dark = pick ? pick === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return dark ? '#3e2723' : '#ffedac';
  } catch { return '#ffedac'; }
}

installNoEmDash(document.body)
// Nov 11 (site showed "Something went wrong" over a working page): the boot-error handler in
// public/bootstrap-error.js is only for errors before the app starts. From here on React's
// ErrorBoundary handles real crashes, so a stray error (a browser extension, a third-party script,
// a ResizeObserver loop notice) can never wipe the page.
window.__aynaBooted = true;
if (window.onerror && window.onerror.name === 'onAynaBootError') window.onerror = null;
// Errors outside React (click handlers, timers) are reported once each, so we can see and fix them.
const seenUncaught = new Set();
window.addEventListener('error', (e) => {
  try {
    const m = String(e?.message || '');
    if (/ResizeObserver loop|^Script error\.?$/i.test(m) || seenUncaught.has(m) || seenUncaught.size > 20) return;
    seenUncaught.add(m);
    const props = { errorName: String(e?.error?.name || 'Error').slice(0, 64), errorMessage: redactErrorMessage(m), source: String(e?.filename || '').split('/').pop().slice(0, 80), line: e?.lineno || null, view: String(window.__aynaView || '').slice(0, 64) };
    posthog.capture('app_error_uncaught', props);
    posthog.capture('$exception', exceptionProperties({ ...props, handled: false }));
  } catch { /* analytics unavailable */ }
});
window.addEventListener('unhandledrejection', (e) => {
  try {
    const m = String(e?.reason?.message || e?.reason || '');
    // A request she cancelled (typing on, leaving a screen) is not an error.
    if (e?.reason?.name === 'AbortError') return;
    if (seenUncaught.has(m) || seenUncaught.size > 20) return;
    seenUncaught.add(m);
    const props = { errorName: String(e?.reason?.name || 'UnhandledRejection').slice(0, 64), errorMessage: redactErrorMessage(m), kind: 'promise', view: String(window.__aynaView || '').slice(0, 64) };
    posthog.capture('app_error_uncaught', props);
    posthog.capture('$exception', exceptionProperties({ ...props, handled: false }));
  } catch { /* analytics unavailable */ }
});
// Anonymous journey step counter: one "landed" per visit (journeyStep.js).
try { countLanded() } catch { /* never blocks the page */ }
// Dec 15: invite links go to the app (JoinHandoff), not the website.
const isJoinPage = typeof window !== 'undefined' && !Capacitor.isNativePlatform() && /^\/join\/?$/.test(window.location.pathname);
const joinCode = (() => { try { return new URLSearchParams(window.location.search).get('ref') || ''; } catch { return ''; } })();
// Dev only: render one app screen on its own for screenshots (?harness=postsignup). Never in production builds.
const devHarness = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('harness') : null;
const DevHarness = import.meta.env.DEV ? React.lazy(() => import('./mobile/devHarness.jsx')) : () => null;
function mountApp() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <ErrorBoundary>
        {devHarness ? <React.Suspense fallback={null}><DevHarness name={devHarness} /></React.Suspense> : isJoinPage ? <JoinHandoff code={joinCode} /> : isMobilePreview ? (
          <React.Suspense fallback={<div style={{ minHeight: '100vh', background: mobileLoadingBackground() }} />}>
            <MobileApp />
          </React.Suspense>
        ) : <App />}
        {/* Brand people who signed in on the website or app: Brand Studio is on the website (Dec 28). */}
        {!devHarness && !isJoinPage ? <BrandStudioNudgeForSignedIn app={isMobilePreview} /> : null}
      </ErrorBoundary>
    </React.StrictMode>
  );
  // "page opened → app shell visible": the double rAF fires after the first
  // frame React painted, which is exactly when the shell is on screen.
  requestAnimationFrame(() => requestAnimationFrame(() => markPerf('shell_visible')));
}

// The home page's full stylesheet loads without blocking (scripts/prerender-home.mjs). A guest on /
// already has the landing's CSS inline; anywhere else (other routes, the iOS app) waits for the full
// stylesheet first so nothing renders unstyled. Never more than 4s: a failed stylesheet can't hold the app.
const fullCss = typeof document !== 'undefined' ? document.querySelector('link[data-ay-css]') : null;
if (GO_LINK) {
  // Forwarding: nothing to draw.
} else if (fullCss && !fullCss.sheet && !document.documentElement.classList.contains('ay-pre')) {
  let done = false;
  const go = () => { if (!done) { done = true; mountApp(); } };
  fullCss.addEventListener('load', go);
  fullCss.addEventListener('error', go);
  setTimeout(go, 4000);
} else {
  mountApp();
}
