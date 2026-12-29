import { useEffect, useState } from 'react';
import { authErrorText } from '../../utils/authErrorText.js';
import ProfileSetupStep from '../../components/ProfileSetupStep.jsx';
import PostSignupSteps, { OnboardSteps } from '../components/PostSignupSteps.jsx';
import { askAnalyticsChoice } from '../utils/systemPopups.js';
import { trackApp } from '../utils/appAnalytics.js';
import { savePendingReferralCode, pendingReferralCode } from '../../utils/badges.js';
import LegalFooter from '../components/LegalFooter.jsx';
import { setTrialOptIn, takeTrialOptIn } from '../../pro/trialOptIn.js';
import { stashPendingSignupMeta } from '../../utils/pendingConsent.js';
import { AI_CONSENT_ERROR, AI_CONSENT_TEXT, MARKETING_CONSENT_SHORT, LEGAL_LINKS, consentMetadata, markAskHeardAbout } from '../../utils/signupConsent.js';
import { cleanFirstName } from '../data/intakeModel.js';
import { getSupabaseClient, setRememberMe } from '../../utils/supabaseClient.js';
import { CODE_COPY, EMAIL_CODE_LENGTH, cleanCode, isEmailNotConfirmed, verifyEmailCode } from '../../utils/authCodes.js';
import { savePendingVerification, readPendingVerification, clearPendingVerification } from '../../utils/pendingVerification.js';
import { clearError, errorSummary, firstErrorKey, revealField, warnHaptic } from '../../utils/formErrors.js';
import InlineError from '../../components/InlineError.jsx';
import { PrivacyPromise, PrivacyPlainSheet } from '../../components/privacy/PrivacyPlain.jsx';
import '../auth.css';
import '../../styles/flow.css';

// Same one AI-processing box and acknowledgement sentence as the website
// (src/utils/signupConsent.js), onboarding audit (Oct 25). Her name comes
// from the quiz; "Where did you hear about us?" is asked after sign-up.
const ERROR_ORDER = ['email', 'password', 'aiConsent'];
const FIELD_IDS = { email: 'ay-auth-email', password: 'ay-auth-password', aiConsent: 'ay-auth-consent-ai' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const errId = (key) => `${FIELD_IDS[key]}-err`;

function Field({ label, icon, invalid = false, children }) {
  return (
    <label className={`ayna-fresh-auth-field${invalid ? ' is-invalid' : ''}`}
      style={{
        background: 'var(--ayna-surface)',
        borderRadius: 14,
        padding: '14px 16px',
        marginBottom: 10,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow: 'none',
      }}
    >
      {icon}
      <div style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontFamily: "var(--ayna-font-ui)", fontSize: 'calc(13px * var(--ayna-text-scale, 1))', fontWeight: 500, color: 'var(--ayna-text-muted)' }}>{label}</span>
        {children}
      </div>
    </label>
  );
}

// iOS zooms the whole page in on focus for any text input whose computed
// font-size is under 16px, then doesn't reliably zoom back out, the
// max() floor keeps that from firing without changing the size at any
// --ayna-text-scale setting that was already >= 16px.
const inputStyle = { border: 'none', outline: 'none', background: 'transparent', fontFamily: "var(--ayna-font-ui)", fontWeight: 400, lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))', color: 'var(--ayna-heading)', width: '100%', padding: '3px 0 0' };

const EmailIcon = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="var(--ayna-border)" strokeWidth="1.75" style={{ flex: 'none' }}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M4 7l8 6 8-6" />
  </svg>
);
const UserIcon = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="var(--ayna-border)" strokeWidth="1.75" style={{ flex: 'none' }}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4" />
  </svg>
);
const LockIcon = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="var(--ayna-border)" strokeWidth="1.75" style={{ flex: 'none' }}>
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

function PrimaryButton({ onClick, disabled, children }) {
  return (
    <button className="ayna-fresh-auth-primary" type="button" disabled={disabled} onClick={onClick}
      style={{
        width: '100%',
        border: 0,
        background: disabled ? 'rgba(255,199,116,.45)' : '#F7BADD',
        color: 'var(--ayna-heading)',
        textAlign: 'center',
        padding: 15,
        borderRadius: 14,
        fontFamily: "var(--ayna-font-ui)",
        fontWeight: 600,
        fontSize: 'calc(17px * var(--ayna-text-scale, 1))',
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        boxShadow: 'none',
      }}
    >
      {children}
    </button>
  );
}

function GoogleButton({ onClick, disabled }) {
  return (
    <button className="ayna-fresh-auth-social" type="button" disabled={disabled} onClick={onClick}
      style={{
        width: '100%',
        color: '#FFEDAC',
        background: 'rgba(255,237,172,.14)',
        border: '1px solid rgba(255,237,172,.28)',
        textAlign: 'center',
        padding: 15,
        borderRadius: 14,
        fontFamily: "var(--ayna-font-ui)",
        fontWeight: 400,
        lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.56-5.17 3.56-8.87Z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09A12 12 0 0 0 12 24Z" />
        <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.28a12 12 0 0 0 0 10.76l3.99-3.09Z" />
        <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.28 6.62l3.99 3.09C6.22 6.86 8.87 4.75 12 4.75Z" />
      </svg>
      {disabled ? 'Opening Google…' : 'Continue with Google'}
    </button>
  );
}

function AppleButton({ onClick, disabled }) {
  return (
    <button className="ayna-fresh-auth-social" type="button" disabled={disabled} onClick={onClick}
      style={{
        width: '100%',
        color: '#FFEDAC',
        background: 'rgba(255,237,172,.14)',
        border: '1px solid rgba(255,237,172,.28)',
        textAlign: 'center',
        padding: 15,
        borderRadius: 14,
        fontFamily: "var(--ayna-font-ui)",
        fontWeight: 400,
        lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <svg width="16" height="18" viewBox="0 0 16 18">
        <path fill="currentColor" d="M13.06 9.53c-.02-1.96 1.6-2.9 1.67-2.94-.91-1.33-2.33-1.51-2.84-1.53-1.21-.12-2.36.71-2.97.71-.62 0-1.55-.7-2.55-.68-1.31.02-2.53.76-3.2 1.93-1.37 2.37-.35 5.87.98 7.79.65.94 1.42 1.99 2.44 1.96.98-.04 1.35-.63 2.53-.63 1.18 0 1.51.63 2.55.6 1.05-.02 1.72-.95 2.36-1.89.75-1.08 1.05-2.13 1.06-2.18-.02-.01-2.03-.78-2.03-3.13z" />
        <path fill="currentColor" d="M11.1 3.68c.54-.65.9-1.56.8-2.46-.77.03-1.71.51-2.27 1.15-.5.57-.94 1.5-.82 2.38.86.06 1.75-.44 2.29-1.07z" />
      </svg>
      {disabled ? 'Opening Apple…' : 'Continue with Apple'}
    </button>
  );
}

export default function SigninScreen({
  initialMode = 'signup',
  authUser,
  profileStep = false,
  onProfileDone = null,
  onSignUp,
  onSignIn,
  onGoogleSignIn,
  onAppleSignIn,
  onResendConfirmation,
  onAuthenticated,
  onAuthBack,
  onStartEcosystem,
  firstName: intakeName = '',
}) {
  // Nov 17 (founder: "shouldn't have to scroll, remove the pics"): no picks summary on sign-up any more.
  // Back from Gmail after the phone reloaded the app: straight to the code
  // step with her email, not the start of sign-up (founder, Nov 2).
  const [pending] = useState(() => (authUser ? null : readPendingVerification()));
  const [mode, setMode] = useState(pending ? 'check-email' : initialMode); // 'signup' | 'signin' | 'check-email'
  const [afterSignup, setAfterSignup] = useState(false);
  // Dec 15 (founder): sign-up is four pages. 1 agree to the terms, 2 make the account, 3 username + photo, 4 ayna Pro.
  const [signupStep, setSignupStep] = useState('agree');
  const [agreed, setAgreed] = useState({ age: false, wellness: false, terms: false });
  const allAgreed = agreed.age && agreed.wellness && agreed.terms;
  // Dec 15: PostHog funnel for the 4 sign-up pages (signup_step_viewed: agree, account, profile, pro).
  const stepName = afterSignup ? null : mode === 'profile' ? 'profile' : mode === 'signup' ? signupStep : null;
  useEffect(() => { if (stepName) trackApp('signup_step_viewed', { step: stepName }); }, [stepName]);
  // Dec 15 (founder: "is there a place to put referral codes when you're signing up"): optional, prefilled from an invite link.
  const [inviteCode, setInviteCode] = useState(() => pendingReferralCode() || '');
  const [inviteOpen, setInviteOpen] = useState(() => Boolean(pendingReferralCode()));
  const keepInviteCode = () => { if (inviteCode.trim()) { const fromLink = pendingReferralCode() === inviteCode.trim().toLowerCase(); savePendingReferralCode(inviteCode); trackApp('referral_code_used', { source: fromLink ? 'link' : 'typed' }); } };
  // Her first name from the quiz (asked there only).
  const firstName = cleanFirstName(intakeName);
  const [email, setEmail] = useState(pending?.email || '');
  const [password, setPassword] = useState('');
  const [aiConsent, setAiConsent] = useState(false);
  // Optional marketing-email opt-in, unticked by default (signupConsent.js).
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  // Remember me (sign-in): controls ONLY where the Supabase session token is
  // stored (localStorage vs sessionStorage, src/utils/supabaseClient.js).
  // Defaults on. Never deletes any account data.
  const [rememberMe, setRememberMeChecked] = useState(true);
  // Create account is only offered in the save step after the quiz (opened
  // in signup mode). Opened for sign-in, new people go build an ecosystem.
  const canSignUp = initialMode === 'signup';
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetNote, setResetNote] = useState('');
  const [resetting, setResetting] = useState(false);
  // Nov 16 (founder): signing up with an email that already has an account says so, with a Sign in button.
  // Per-field required errors, shown inline under each field or box.
  const [fieldErrors, setFieldErrors] = useState({});
  const [summaryAction, setSummaryAction] = useState('create your account');
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState('');
  // The emailed code, same as the website (src/utils/authCodes.js).
  const [emailCode, setEmailCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [checkNote, setCheckNote] = useState(pending ? (pending.reason === 'existing' ? CODE_COPY.verifyExisting(pending.email) : CODE_COPY.emailSent(pending.email)) : '');
  // Remember the code step on this device until she's verified.
  useEffect(() => { if (mode === 'check-email' && !authUser && email.trim()) savePendingVerification(email); }, [mode, authUser, email]);
  useEffect(() => { if (authUser) clearPendingVerification(); }, [authUser]);
  const startOver = () => { clearPendingVerification(); setEmailCode(''); setCodeError(''); setResendMsg(''); setCheckNote(''); setMode(canSignUp ? 'signup' : 'signin'); };

  // Cross-tab pickup: confirming email in a different tab establishes the
  // session there via localStorage, which fires onAuthStateChange back in
  // THIS tab through the standard storage-event mechanism (authUser flows
  // down from that). Move forward the moment that arrives instead of
  // leaving them stuck on "check your email" until they manually reopen
  // the app.
  // Email verified: photo + username first, then she's in (founder, Oct 29).
  // Dec 14: back from Google/Apple with no username yet (MobileApp sets profileStep): same step here.
  useEffect(() => { if (profileStep && authUser && mode !== 'profile') setMode('profile'); }, [profileStep, authUser]); // eslint-disable-line react-hooks/exhaustive-deps
  // Dec 16 (founder, Dec 15: "the privacy should be the first thing after making an account and it should be through
  // the App Store"; matches the outside review's order): the analytics Allow / Don't Allow alert shows as soon as the
  // account exists, on the username + photo page, before the Pro offer. One shared alert (askAnalyticsChoice);
  // skipped if she already chose.
  useEffect(() => { if (mode === 'profile' && authUser?.id) askAnalyticsChoice(); }, [mode, authUser?.id]);
  useEffect(() => {
    if (mode === 'check-email' && authUser) setMode('profile');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, authUser]);

  // The native Google/Apple round trip (Browser.open -> appUrlOpen) lands
  // back on this same mounted screen instead of navigating anywhere, so a
  // failure there previously only reached console.error, invisible on a
  // real device with no attached debugger. useSupabaseAuth dispatches this
  // event instead of (or in addition to) logging, so the failure actually
  // reaches the person trying to sign in.
  useEffect(() => {
    const onOAuthError = (e) => {
      setGoogleLoading(false);
      setAppleLoading(false);
      setError(e.detail || 'Sign-in did not complete. Please try again.');
    };
    window.addEventListener('ayna:native-oauth-error', onOAuthError);
    return () => window.removeEventListener('ayna:native-oauth-error', onOAuthError);
  }, []);

  const toggleAiConsent = () => {
    setAiConsent((v) => !v);
    setFieldErrors((prev) => clearError(prev, 'aiConsent'));
  };
  const clearField = (key) => setFieldErrors((prev) => clearError(prev, key));
  const invalidProps = (key) => ({
    id: FIELD_IDS[key],
    'aria-invalid': fieldErrors[key] ? true : undefined,
    'aria-describedby': fieldErrors[key] ? errId(key) : undefined,
  });

  // Checks the required fields for this tap. `fields` limits it to the
  // ones that apply (Apple/Google sign-up only needs the consent box).
  // On a miss: inline messages, scroll + focus the first, warning haptic.
  const validateRequired = (fields, action) => {
    const next = {};
    const want = (k) => fields.includes(k);
    if (want('email')) {
      if (!email.trim()) next.email = 'Add your email.';
      else if (!EMAIL_RE.test(email.trim())) next.email = 'Check your email. It needs an @ and a domain, like you@email.com.';
    }
    if (want('password')) {
      if (!password) next.password = mode === 'signup' ? 'Add a password.' : 'Add your password.';
      else if (mode === 'signup' && password.length < 8) next.password = 'Use at least 8 characters for your password.';
    }
    if (want('aiConsent') && !aiConsent) next.aiConsent = AI_CONSENT_ERROR;
    setFieldErrors(next);
    setSummaryAction(action);
    const first = firstErrorKey(next, ERROR_ORDER);
    if (!first) return true;
    setError('');
    warnHaptic();
    // After React paints the messages, so centring accounts for them.
    window.requestAnimationFrame(() => revealField(document.getElementById(FIELD_IDS[first])));
    return false;
  };
  // Nov 25 (App Review 5.1.2(i) / 5.1.1(iv)): the AI box is optional; if she leaves it, the first AI
  // feature she uses asks. Nothing else here changed.
  const SIGNUP_FIELDS = ['email', 'password'];
  const SOCIAL_SIGNUP_FIELDS = [];
  const summary = errorSummary(fieldErrors, ['aiConsent'], summaryAction);

  const handleSignUp = async () => {
    if (!validateRequired(SIGNUP_FIELDS, 'create your account')) return;
    setTrialOptIn(false);
    setError('');
    setLoading(true);

    // Signup always persists the new session (the Remember me choice is a
    // sign-in option); see src/utils/supabaseClient.js.
    setRememberMe(true);
    try {
      keepInviteCode();
      const { needsConfirmation } = await onSignUp({ email: email.trim(), password, firstName: firstName || undefined, metadata: consentMetadata(undefined, { aiConsent, marketingEmails: marketingOptIn }) });
      markAskHeardAbout();
      if (needsConfirmation) { setCheckNote(CODE_COPY.emailSent(email.trim())); setEmailCode(''); setMode('check-email'); }
      else onAuthenticated(firstName || undefined);
    } catch (e) {
      // Nov 17 (founder: "it shouldn't let you create an account with one you already have, it's confusing"): her
      // email already has an account, so try signing her in with what she typed. Her matches save to that account.
      // If the password doesn't match, the sign-in form opens with her email filled in.
      if (e.code === 'email_already_exists') {
        takeTrialOptIn(); // an existing account: the new-account trial choice doesn't apply
        try { setRememberMe(true); await onSignIn({ email: email.trim(), password }); onAuthenticated(); return; } catch { /* wrong password: sign in below */ }
        setPassword(''); setMode('signin');
        setError('You already have an ayna account with this email. Sign in to save your matches to it.');
        return;
      }
      setError(authErrorText(e, 'We couldn’t sign you in. Check your connection and try again.'));
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!validateRequired(['email', 'password'], 'sign in')) return;
    setError('');
    setLoading(true);
    setRememberMe(rememberMe);
    try {
      await onSignIn({ email: email.trim(), password });
      onAuthenticated();
    } catch (e) {
      // Same as the website: an account that was never verified goes to the code step, not a dead end.
      if (isEmailNotConfirmed(e)) { setCheckNote(CODE_COPY.emailNotConfirmed); setEmailCode(''); setMode('check-email'); return; }
      setError(authErrorText(e, 'We couldn’t sign you in. Check your connection and try again.'));
    } finally {
      setLoading(false);
    }
  };

  // Dec 15 (TestFlight: the wrong-password message said "reset your password" with no way to do it).
  // The emailed link opens aynahealth.co/auth/callback, which asks for the new password; then she signs in here.
  const handleForgot = async () => {
    const clean = email.trim().toLowerCase();
    setError(''); setResetNote('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) { setFieldErrors((prev) => ({ ...prev, email: 'Type the email you signed up with, then tap Forgot password.' })); return; }
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setResetting(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(clean, { redirectTo: 'https://www.aynahealth.co/auth/callback' });
      if (resetError) throw resetError;
      setResetNote(`If ${clean} has an ayna account, we sent a link to reset your password. Open it, pick a new password, then sign in here.`);
    } catch {
      setError('We couldn’t send the reset email right now. Try again in a minute.');
    } finally {
      setResetting(false);
    }
  };

  const handleGoogle = async () => {
    // Same gate as desktop's AuthGate.jsx handleGoogle, the three consent
    // statements above only render in signup mode, so this is the one place
    // stopping Google from creating a real account with none of them agreed
    // to. Signing in with an existing account needs no re-consent.
    if (mode === 'signup' && !validateRequired(SOCIAL_SIGNUP_FIELDS, 'continue')) return;
    setError('');
    stashPendingSignupMeta(mode === 'signup' ? { ...(firstName ? { first_name: firstName, full_name: firstName } : {}), ...consentMetadata(undefined, { aiConsent, marketingEmails: marketingOptIn }) } : null);
    if (mode === 'signup') { markAskHeardAbout(); setTrialOptIn(false); keepInviteCode(); }
    // Before the OAuth redirect: the flag must already be set when the
    // returning setSession writes the session through the storage adapter.
    setRememberMe(mode === 'signup' ? true : rememberMe);
    setGoogleLoading(true);
    try {
      await onGoogleSignIn();
    } catch (e) {
      setError(authErrorText(e, 'Could not start Google sign-in.'));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleApple = async () => {
    // Same gates as handleGoogle above.
    if (mode === 'signup' && !validateRequired(SOCIAL_SIGNUP_FIELDS, 'continue')) return;
    setError('');
    stashPendingSignupMeta(mode === 'signup' ? { ...(firstName ? { first_name: firstName, full_name: firstName } : {}), ...consentMetadata(undefined, { aiConsent, marketingEmails: marketingOptIn }) } : null);
    if (mode === 'signup') { markAskHeardAbout(); setTrialOptIn(false); keepInviteCode(); }
    setRememberMe(mode === 'signup' ? true : rememberMe);
    setAppleLoading(true);
    try {
      await onAppleSignIn();
    } catch (e) {
      setError(authErrorText(e, 'Could not start Apple sign-in.'));
    } finally {
      setAppleLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setResendMsg('');
    try {
      await onResendConfirmation(email.trim());
      setResendMsg(CODE_COPY.resent);
    } catch (e) {
      setResendMsg(authErrorText(e, 'Could not resend right now, try again in a moment.'));
    } finally {
      setResending(false);
    }
  };

  const handleVerifyCode = async (e) => {
    e?.preventDefault?.();
    if (cleanCode(emailCode, EMAIL_CODE_LENGTH).length !== EMAIL_CODE_LENGTH) { setCodeError(CODE_COPY.emailPrompt); return; }
    setCodeError('');
    setVerifying(true);
    try {
      await verifyEmailCode(getSupabaseClient(), email, emailCode);
      setResendMsg(CODE_COPY.verified);
      // onAuthStateChange delivers the session; the check-email effect above then moves on.
    } catch (err) {
      setCodeError(authErrorText(err, CODE_COPY.wrongOrExpired));
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="ayna-fresh-auth ay-auth"
      style={{
        flex: 1,
        overflowY: 'auto',
        background: '#3e2723',
        color: '#FFEDAC',
        paddingTop: 'max(20px, env(safe-area-inset-top))',
        paddingLeft: 24,
        paddingRight: 24,
        paddingBottom: 34,
        display: 'flex',
        flexDirection: 'column',
        animation: 'ay-page .25s ease-out',
      }}
    >
      {!afterSignup && (
      <button className="ayna-fresh-auth-back ay-auth-back" type="button" onClick={() => { if (mode === 'signup' && signupStep === 'account') setSignupStep('agree'); else onAuthBack(); }} aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
        </button>
      )}
      {afterSignup && authUser ? (
        // Dec 15: privacy, then invite friends, as their own screens right after the account is made.
        <PostSignupSteps startAt="pro" onDone={() => { if (profileStep && onProfileDone) onProfileDone(); else onAuthenticated(firstName || undefined); }} />
      ) : mode === 'profile' && authUser ? (
        <div className="ay-psetup-card">
          <OnboardSteps step={3} />
          <ProfileSetupStep supabase={getSupabaseClient()} user={authUser} firstName={firstName} kicker="Step 3 of 4" onDone={() => setAfterSignup(true)} />
        </div>
      ) : mode === 'check-email' ? (
        <>
          <div style={{ flex: 1 }} />
          <div className="ay-auth-check-title">
            {pending?.reason === 'existing' ? 'Verify your email' : 'Almost there.'}
          </div>
          <div className="ay-auth-check-copy">
            {checkNote || CODE_COPY.emailSent(email.trim())} It comes from ayna (puloma@aynahealth.co). Check your spam folder if you don't see it.
          </div>
          <form className="ay-auth-code" onSubmit={handleVerifyCode} noValidate>
            <label className={`ayna-fresh-auth-field${codeError ? ' is-invalid' : ''}`} htmlFor="ay-auth-email-code">
              <span>Verification code</span>
              <input
                id="ay-auth-email-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder={CODE_COPY.emailPlaceholder}
                maxLength={EMAIL_CODE_LENGTH}
                value={emailCode}
                onChange={(e) => { setEmailCode(cleanCode(e.target.value, EMAIL_CODE_LENGTH)); setCodeError(''); }}
                aria-invalid={codeError ? true : undefined}
                aria-describedby={codeError ? 'ay-auth-code-err' : undefined}
                style={inputStyle}
              />
            </label>
            {codeError && <div id="ay-auth-code-err" className="ay-auth-check-msg" role="alert">{codeError}</div>}
            <PrimaryButton onClick={handleVerifyCode} disabled={verifying}>{verifying ? 'Checking…' : 'Verify and continue'}</PrimaryButton>
          </form>
          {resendMsg && <div className="ay-auth-check-msg" role="status">{resendMsg}</div>}
          <button type="button" className="ay-auth-link" disabled={resending} onClick={handleResend}>
            {resending ? 'Sending…' : 'Resend code'}
          </button>
          <button type="button" className="ay-auth-link" onClick={startOver}>Wrong email? Start over</button>
          <div style={{ flex: 1 }} />
        </>
      ) : mode === 'signup' && signupStep === 'agree' ? (
        <section className="pss pss--light" aria-labelledby="pss-agree-h">
          <OnboardSteps step={1} />
          <p className="pss__step">Step 1 of 4</p>
          <h1 id="pss-agree-h" className="pss__h">Before you start</h1>
          <p className="pss__p">ayna is a wellness app for adults. Tick each one to continue.</p>
          <div className="pss__checks">
            {[
              ['age', 'I am 18 or older.'],
              ['wellness', 'ayna gives wellness information, not medical advice. What I share is self-reported, not a medical record.'],
              ['terms', <>I agree to the {LEGAL_LINKS.map((l, i) => <span key={l.href}>{i > 0 && (i === LEGAL_LINKS.length - 1 ? ' and ' : ', ')}<a href={`https://www.aynahealth.co${l.href}`} target="_blank" rel="noopener noreferrer">{l.label.toLowerCase()}</a></span>)}.</>],
            ].map(([k, label]) => (
              <label key={k} className={`pss__check${agreed[k] ? ' is-on' : ''}`}>
                <input type="checkbox" checked={agreed[k]} onChange={(e) => setAgreed((a) => ({ ...a, [k]: e.target.checked }))} />
                <span className="pss__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <span>{label}</span>
              </label>
            ))}
            <label className={`pss__check is-optional${aiConsent ? ' is-on' : ''}`}>
              <input type="checkbox" checked={aiConsent} onChange={toggleAiConsent} />
              <span className="pss__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
              <span><b>Optional:</b> let Ask ayna use limited wellness context when I ask it something. You can say yes later instead.</span>
            </label>
            <label className={`pss__check is-optional${marketingOptIn ? ' is-on' : ''}`}>
              <input type="checkbox" checked={marketingOptIn} onChange={(e) => setMarketingOptIn(e.target.checked)} />
              <span className="pss__box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
              <span><b>Optional:</b> {MARKETING_CONSENT_SHORT}</span>
            </label>
          </div>
          <div className="pss__spacer" />
          <button type="button" className="pss__main" disabled={!allAgreed} onClick={() => { trackApp('signup_terms_agreed', { ai_consent: aiConsent, marketing_emails: marketingOptIn }); setSignupStep('account'); try { window.scrollTo(0, 0); } catch { /* noop */ } }}>Continue</button>
          {!allAgreed && <p className="pss__fine">Tick the first three to continue.</p>}
          <button type="button" className="pss__skip" onClick={() => { setError(''); setFieldErrors({}); setMode('signin'); }}>Already have an account? Sign in</button>
        </section>
      ) : (
        <>
          {mode === 'signup' && <OnboardSteps step={2} />}
          <header className="ay-auth-head">
            {mode === 'signup' && <p className="pss__step">Step 2 of 4</p>}
            {/* Offered as "save these" (onboarding audit section 6, #36 PITCH). */}
            <h1>{mode === 'signup' ? 'Make your account' : 'Sign in'}</h1>
          </header>

          {/* Nov 17 (focus group: Isabel left rather than give her email; Puloma and Ameera: plain English, like
              Verily): what ayna does with her data, before she types anything. */}
          {mode === 'signup' && <PrivacyPromise compact onMore={() => setPrivacyOpen(true)} />}
          {privacyOpen && <PrivacyPlainSheet onClose={() => setPrivacyOpen(false)} />}

          {/* Fastest way in first: Apple, then Google, then email (onboarding audit #1). */}
          <div className="ay-auth-social">
            <AppleButton onClick={handleApple} disabled={appleLoading || googleLoading || loading} />
            <GoogleButton onClick={handleGoogle} disabled={googleLoading || appleLoading || loading} />
          </div>
          <div className="ay-auth-or" aria-hidden="true"><span>or</span></div>

          {/* Enter in Email or Password signs in or creates the account (it did nothing before, Nov 14). */}
          <div className="ay-auth-form" onKeyDown={(e) => { if (e.key === 'Enter' && e.target?.tagName === 'INPUT' && e.target.type !== 'checkbox' && !loading) { e.preventDefault(); (mode === 'signup' ? handleSignUp : handleSignIn)(); } }}>

          <Field label="Email" icon={EmailIcon} invalid={Boolean(fieldErrors.email)}>
            <input type="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete={mode === 'signup' ? 'email' : 'username'} placeholder="you@email.com" value={email} onChange={(e) => { setEmail(e.target.value); clearField('email'); }} style={inputStyle} {...invalidProps('email')} />
          </Field>
          <InlineError id={errId('email')}>{fieldErrors.email}</InlineError>

          <Field label="Password" icon={LockIcon} invalid={Boolean(fieldErrors.password)}>
            <input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder={mode === 'signup' ? 'At least 8 characters' : 'Your password'} value={password} onChange={(e) => { setPassword(e.target.value); clearField('password'); }} style={inputStyle} {...invalidProps('password')} />
          </Field>
          <InlineError id={errId('password')}>{fieldErrors.password}</InlineError>


          {mode === 'signin' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', margin: '2px 2px 10px' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMeChecked(e.target.checked)}
                style={{ width: 18, height: 18, flex: 'none', margin: 0, accentColor: 'var(--legacy-ink, #3e2723)' }}
              />
              <span style={{ fontFamily: "var(--ayna-font-ui)", lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))', fontWeight: 400, color: 'var(--legacy-ink, #3e2723)' }}>Remember me</span>
            </label>
          )}
          {mode === 'signin' && (
            <button type="button" className="ay-auth-invite-link ay-auth-forgot" onClick={handleForgot} disabled={resetting}>{resetting ? 'Sending…' : 'Forgot password?'}</button>
          )}
          {mode === 'signin' && resetNote && <p className="ay-auth-invite-hint" role="status">{resetNote}</p>}
            {/* Dec 15 (founder: "the referral code should be at the bottom of the sign up", then "above create account"): a friend's invite code,
                filled in when she came from a friend's link. Saved before the account is made; counts once she verifies. */}
            {mode === 'signup' && (inviteOpen ? (
              <label className="ay-auth-invite">
                <span>Friend&apos;s invite code (optional)</span>
                <input type="text" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={20} placeholder="e.g. 0b1c2d3e4f" value={inviteCode} onChange={(e) => setInviteCode(e.target.value.trim())} aria-describedby="ay-invite-hint" />
                <small id="ay-invite-hint">{pendingReferralCode() && pendingReferralCode() === inviteCode.toLowerCase() ? 'Added from your friend’s link. ' : ''}Your friend gets credit once you verify your email.</small>
              </label>
            ) : (
              <button type="button" className="ay-auth-invite-link" onClick={() => setInviteOpen(true)}>Have a friend&apos;s invite code?</button>
            ))}

          {error && <div className="ay-auth-error" role="alert">{error}</div>}
          <InlineError className="ay-inline-err--summary">{summary}</InlineError>


            {mode === 'signup' ? (
              <PrimaryButton onClick={handleSignUp} disabled={loading}>
                <span>{loading ? 'Creating account…' : 'Create account'}</span>
                {!loading && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ayna-heading)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </PrimaryButton>
            ) : (
              <PrimaryButton onClick={handleSignIn} disabled={loading}>
                <span>{loading ? 'Signing in…' : 'Sign in'}</span>
              </PrimaryButton>
            )}
            {/* Nov 17 (founder: "put it under the sign up"): the one required box, under the buttons. Apple, Google
                and Create account still check it first, and point to it if it isn't ticked. */}
          </div>


          <button type="button" className="ayna-fresh-auth-switch ay-auth-link" onClick={() => {
            setError('');
            setFieldErrors({});
            if (mode === 'signup') setMode('signin');
            else if (canSignUp) setMode('signup');
            else onStartEcosystem?.();
          }}>
            {mode === 'signup' ? 'Already have an account? Sign in' : canSignUp ? <>Don’t have an account? <b>Create one</b></> : <>Don’t have an account? <b>Find your products</b></>}
          </button>

          {mode !== 'signup' && <div className="ayna-fresh-auth-trust" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, opacity: 0.6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFEDAC" strokeWidth="2" strokeLinecap="round">
              <rect x="5" y="11" width="14" height="10" rx="2.5" />
              <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', letterSpacing: '.2px' }}>Encrypted. Never sold.</span>
          </div>}
        </>
      )}
      {/* Sign-up already links every policy above Create account; the footer repeated them. */}
      {/* Dec 15 (TestFlight: the footer sat on top of sign-up page 4): only on the sign-in form, never on the sign-up pages. */}
      {(mode === 'signin' || mode === 'check-email') && !afterSignup && <LegalFooter variant="light" />}
    </div>
  );
}
