import { useEffect, useState } from 'react';
import { signInWithIdentifier, isEmail } from '../../utils/identifierLogin.js';
import { isUnverifiedEmailUser, savePendingVerification, markCodeSent, shouldSendCode } from '../../utils/pendingVerification.js';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { getSupabaseClient } from '../../utils/supabaseClient.js';
import { CONSENT_VERSION, stashPendingConsent, flushPendingConsent } from '../../utils/pendingConsent.js';
import { resetChipPosition } from '../utils/askAynaChipPosition.js';
import { recordAppSignIn } from '../../utils/badges.js';
import posthog from 'posthog-js';
import { identifyAccount, recordNewAccount } from '../../utils/analyticsIdentity.js';
import { ANALYTICS_GRANTED_EVENT } from '../../utils/analyticsConsent.js';
import { AUTH_EVENTS, trackAuth, trackAuthFailure } from '../../utils/authAnalytics.js';

// Real Supabase identity for the mobile app, separate from
// useEcosystemSession.js's local app-data cache (products, quiz answers),
// which stays device-local for now; this hook is only about who's signed
// in. Every call here mirrors src/components/AuthGate.jsx's calls exactly
// (same options shapes, same consent metadata, same confirmation-email
// target), so mobile authenticates through the exact same Supabase
// project/flow as desktop instead of a second, parallel auth system.
// aynahealth.co, not window.location.origin, a confirmation email has to
// link somewhere that works for the person reading it, not wherever this
// build happens to be running (localhost, a preview URL). Matches
// AuthGate.jsx's own hardcoded target exactly.
const EMAIL_CONFIRM_REDIRECT = 'https://www.aynahealth.co/confirmed';

// Google's OAuth redirect leaves the app entirely and comes back on
// /auth/callback, which main.jsx always renders via the DESKTOP App.jsx
// (it picks App vs MobileApp purely by URL path, before any React code
// runs), this flag is how AuthCallback.jsx knows to send that redirect
// back to /mobile-preview instead of running desktop's own post-auth
// navigation, and how MobileApp.jsx then knows this particular mount is
// "returning from a sign-in that just completed," not just an ordinary
// reopen with an old session (which must NOT force-navigate a returning
// user into a screen built for an ecosystem that only exists locally on
// whatever device originally built it).
export const MOBILE_OAUTH_PENDING_KEY = 'ayna_mobile_oauth_pending';
const NATIVE_OAUTH_REDIRECT = 'co.aynahealth.app://auth/callback';

// On native, point email confirmation at the exact same custom-scheme URL as
// Google/Apple sign-in, handleNativeOAuthUrl below already parses any
// co.aynahealth.app://auth/callback hit for access/refresh tokens and calls
// setSession() with no regard for which flow produced them, so reusing that
// URL means email confirmation lands back in THIS app's own auth state, no
// extra code needed. This is what lets the "check your email" screen advance
// itself the moment confirmation actually happens server-side, instead of a
// self-reported "I confirmed" button someone could tap without ever
// confirming anything.
function emailConfirmRedirect() {
  return Capacitor.isNativePlatform() ? NATIVE_OAUTH_REDIRECT : EMAIL_CONFIRM_REDIRECT;
}

// SigninScreen listens for this, a failure inside handleNativeOAuthUrl
// otherwise only reaches console.error, which is invisible on a real device
// with no debugger attached and looks identical to just landing back on the
// sign-in screen for no reason.
function reportNativeOAuthError(message) {
  window.dispatchEvent(new CustomEvent('ayna:native-oauth-error', { detail: message }));
}

export function useSupabaseAuth() {
  const [user, setUser] = useState(null);
  // Starts false (nothing to wait for) when there's no client at all, so
  // the effect below never needs to set state synchronously in that branch
  //, it only ever calls setAuthLoading from the getSession() callback.
  const [authLoading, setAuthLoading] = useState(() => Boolean(getSupabaseClient()));

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return undefined;

    // An email account that hasn't confirmed its email never counts as signed
    // in (founder, Nov 2: no one gets past sign-up until they verify), even
    // if the project's Confirm email setting were ever switched off.
    // An existing account that never verified: send her a fresh code (once per
    // 10 minutes) and the app opens "Verify your email" (founder, Nov 2).
    const accept = (u) => {
      if (isUnverifiedEmailUser(u)) {
        const v = savePendingVerification(u.email, 'existing');
        if (shouldSendCode(v)) {
          markCodeSent(u.email);
          supabase.auth.resend({ type: 'signup', email: u.email, options: { emailRedirectTo: emailConfirmRedirect() } }).catch(() => {});
        }
        return null;
      }
      return u ?? null;
    };
    supabase.auth.getSession()
      .then(({ data }) => setUser(accept(data?.session?.user)))
      .catch(() => setUser(null))
      .finally(() => setAuthLoading(false));

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(accept(session?.user));
    });
    return () => subscription.unsubscribe();
  }, []);

  // Analytics only (no UI change): the app never identified accounts, so app
  // sign-ins and sign-ups were invisible in PostHog. Same account-wide
  // analytics id as the website (src/utils/analyticsIdentity.js).
  useEffect(() => {
    if (!user?.id) return undefined;
    identifyAccount(posthog, getSupabaseClient(), user).catch(() => {});
    // Turning analytics on later: identify again now that PostHog will accept it.
    const again = () => identifyAccount(posthog, getSupabaseClient(), user).catch(() => {});
    window.addEventListener(ANALYTICS_GRANTED_EVENT, again);
    return () => window.removeEventListener(ANALYTICS_GRANTED_EVENT, again);
  }, [user]);

  // "Got the app" badge: any signed-in user in the app counts, recorded once
  // in her account metadata (ayna_app_signed_in_at) and on this device.
  useEffect(() => {
    // Only the installed app earns "Got the app": the web /mobile-preview runs this
    // same code but is not the app.
    if (user?.id && Capacitor.isNativePlatform()) recordAppSignIn(getSupabaseClient(), user);
  }, [user]);

  useEffect(() => {
    // Native (iOS or Android) only, this catches the co.aynahealth.app://
    // custom-scheme redirect Browser.open leaves the OS to hand back to the
    // app; the web build never gets this URL at all (AuthCallback.jsx
    // handles its own /auth/callback route instead).
    if (!Capacitor.isNativePlatform()) return undefined;

    const supabase = getSupabaseClient();
    if (!supabase) return undefined;

    let listenerHandle = null;
    let cancelled = false;
    let lastHandledUrl = '';

    async function handleNativeOAuthUrl(url) {
      if (!url || !url.startsWith(NATIVE_OAUTH_REDIRECT) || url === lastHandledUrl) return;
      lastHandledUrl = url;

      try {
        await Browser.close();
      } catch {
        // Browser may already be closed.
      }

      const parsed = new URL(url);
      const hashParams = new URLSearchParams(parsed.hash.slice(1));
      const searchParams = parsed.searchParams;

      const errorDescription =
        hashParams.get('error_description') ||
        searchParams.get('error_description');

      if (errorDescription) {
        console.error('[Ayna] Native OAuth failed:', errorDescription);
        reportNativeOAuthError(errorDescription);
        return;
      }

      const accessToken = hashParams.get('access_token');
      const refreshToken = hashParams.get('refresh_token');

      if (!accessToken || !refreshToken) {
        console.error('[Ayna] Native OAuth callback did not include a complete session.');
        reportNativeOAuthError('Sign-in did not return a complete session. Please try again.');
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) {
        console.error('[Ayna] Could not establish native session:', error.message);
        reportNativeOAuthError(error.message);
        return;
      }

      // This native flow never passes through AuthCallback.jsx (that only
      // renders for the web/preview OAuth redirect), it's the one place
      // that would otherwise silently skip writing the consent stashed
      // before the redirect by signInWithGoogle below.
      await flushPendingConsent(supabase);
    }

    void CapacitorApp.addListener('appUrlOpen', ({ url }) => {
      void handleNativeOAuthUrl(url);
    }).then((handle) => {
      if (cancelled) {
        void handle.remove();
      } else {
        listenerHandle = handle;
      }
    });

    void CapacitorApp.getLaunchUrl()
      .then((result) => {
        if (result?.url) void handleNativeOAuthUrl(result.url);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (listenerHandle) void listenerHandle.remove();
    };
  }, []);

  // `metadata`: extra sign-up answers (e.g. heard_about) saved with the name.
  async function signUpWithPassword({ email, password, firstName, metadata = {} }) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Sign-in is not configured right now.');
    const consentAt = new Date().toISOString();
    trackAuth(AUTH_EVENTS.SIGNUP_STARTED, { method: 'email', surface: 'app', mode: 'signup' });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: emailConfirmRedirect(),
        data: {
          ...metadata,
          // Main's admin tools read heard_about_us; the website writes both.
          ...(metadata.heard_about ? { heard_about_us: metadata.heard_about } : {}),
          first_name: firstName,
          full_name: firstName,
          consent_given_at: consentAt,
          consent_version: CONSENT_VERSION,
        },
      },
    });
    // Nov 16: an email that already has an account says so (Supabase answers either way) and is never
    // counted as a new sign-up.
    const dupError = () => { const dup = new Error('An account with this email already exists. Sign in instead.'); dup.code = 'email_already_exists'; return dup; };
    if (error) {
      const err = /already (registered|exists)/i.test(error.message || '') || error.code === 'user_already_exists' ? dupError() : error;
      trackAuthFailure(AUTH_EVENTS.SIGNUP_FAILED, err, { method: 'email', surface: 'app', mode: 'signup' });
      throw err;
    }
    if (data.user?.identities?.length === 0) { trackAuth(AUTH_EVENTS.SIGNUP_FAILED, { method: 'email', surface: 'app', mode: 'signup', reason: 'already_exists' }); throw dupError(); }
    // The account exists now, verified or not: count it (signed_up + account_created).
    recordNewAccount(posthog, data.user, { method: 'email' });
    // A live session here means this project's "Confirm email" setting is
    // off, no confirmation email is coming, and onAuthStateChange above
    // has already picked up the new session.
    return { needsConfirmation: !data.session || isUnverifiedEmailUser(data.user) };
  }

  async function signInWithPassword({ email, password }) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Sign-in is not configured right now.');
    trackAuth(AUTH_EVENTS.LOGIN_STARTED, { method: 'email', surface: 'app', mode: 'signin' });
    // Dec 14: email, username or phone number (signInWithIdentifier routes the last two through /api/login).
    const method = isEmail(email) ? 'email' : 'username_or_phone';
    try { await signInWithIdentifier(supabase, email, password); } catch (error) { trackAuthFailure(AUTH_EVENTS.LOGIN_FAILED, error, { method, surface: 'app', mode: 'signin' }); throw error; }
    trackAuth(AUTH_EVENTS.LOGIN_SUCCEEDED, { method, surface: 'app', mode: 'signin' });
  }

  async function resendConfirmation(email) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Sign-in is not configured right now.');
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: emailConfirmRedirect() },
    });
    if (error) throw error;
    trackAuth(AUTH_EVENTS.VERIFICATION_EMAIL_RESENT, { method: 'email', surface: 'app' });
  }

  async function signInWithGoogle({ mode = 'signin' } = {}) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Sign-in is not configured right now.');
    trackAuth(mode === 'save' ? AUTH_EVENTS.SIGNUP_STARTED : AUTH_EVENTS.LOGIN_STARTED, { method: 'google', surface: 'app', mode: mode === 'save' ? 'signup' : 'signin' });

    try {
      localStorage.setItem(MOBILE_OAUTH_PENDING_KEY, '1');
    } catch {
      // Storage unavailable.
    }

    // Stashed before EITHER redirect path below, but ONLY when she came from
    // the sign-up flow, where the consent checkboxes were actually shown.
    // Stashing on plain sign-in used to record consent she never ticked;
    // a brand-new OAuth account from sign-in now gets ConsentGate instead.
    if (mode === 'save') stashPendingConsent();

    if (Capacitor.isNativePlatform()) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: NATIVE_OAUTH_REDIRECT,
          skipBrowserRedirect: true,
          queryParams: { prompt: 'select_account' },
        },
      });

      if (error) throw error;
      if (!data?.url) throw new Error('Could not start Google sign-in.');

      await Browser.open({
        url: data.url,
        presentationStyle: 'fullscreen',
      });
      return;
    }

    const callbackUrl = new URL('/auth/callback', window.location.origin);
    const currentParams = new URLSearchParams(window.location.search);

    for (const key of ['x-vercel-protection-bypass', 'x-vercel-set-bypass-cookie']) {
      const value = currentParams.get(key);
      if (value) callbackUrl.searchParams.set(key, value);
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: callbackUrl.toString(),
        queryParams: { prompt: 'select_account' },
      },
    });

    if (error) throw error;
  }

  // Required alongside Google per App Store Review Guideline 4.8: an app
  // offering a third-party login must offer Sign in with Apple as an
  // equivalent option. Same native OAuth treatment as signInWithGoogle
  // above, appUrlOpen's handleNativeOAuthUrl doesn't care which provider
  // produced the redirect, so no changes needed there.
  async function signInWithApple({ mode = 'signin' } = {}) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Sign-in is not configured right now.');
    trackAuth(mode === 'save' ? AUTH_EVENTS.SIGNUP_STARTED : AUTH_EVENTS.LOGIN_STARTED, { method: 'apple', surface: 'app', mode: mode === 'save' ? 'signup' : 'signin' });

    try {
      localStorage.setItem(MOBILE_OAUTH_PENDING_KEY, '1');
    } catch {
      // Storage unavailable.
    }

    if (mode === 'save') stashPendingConsent();

    if (Capacitor.isNativePlatform()) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'apple',
        options: {
          redirectTo: NATIVE_OAUTH_REDIRECT,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;
      if (!data?.url) throw new Error('Could not start Apple sign-in.');

      await Browser.open({
        url: data.url,
        presentationStyle: 'fullscreen',
      });
      return;
    }

    const callbackUrl = new URL('/auth/callback', window.location.origin);
    const currentParams = new URLSearchParams(window.location.search);

    for (const key of ['x-vercel-protection-bypass', 'x-vercel-set-bypass-cookie']) {
      const value = currentParams.get(key);
      if (value) callbackUrl.searchParams.set(key, value);
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'apple',
      options: {
        redirectTo: callbackUrl.toString(),
      },
    });

    if (error) throw error;
  }

  async function signOut() {
    const supabase = getSupabaseClient();
    // This device only: a global sign-out also signed her out of the website and Brand Studio.
    if (supabase) await supabase.auth.signOut({ scope: 'local' });
    trackAuth(AUTH_EVENTS.LOGOUT_COMPLETED, { surface: 'app' });
    resetChipPosition();
  }

  return { user, authLoading, signUpWithPassword, signInWithPassword, signInWithGoogle, signInWithApple, signOut, resendConfirmation };
}
