// What a new account agrees to, shared by the website (AuthGate.jsx) and the
// app (SigninScreen.jsx) so the two forms cannot drift apart.
//
// Onboarding audit (Oct 25, P1 #2): one real choice, the AI processing
// consent, stays a required checkbox. The two acknowledgements (what she
// shares is self-reported, ayna is not medical advice) and the 18+
// confirmation are kept word for word in meaning, as one sentence right above
// the create-account button. Nothing that was required before is dropped.
import { CONSENT_VERSION } from './pendingConsent.js';

/** The one checkbox (wording from the 2026-09 legal hardening on main). */
export const AI_CONSENT_TEXT = 'When I intentionally use an AI-powered feature, limited relevant wellness context may be sent to an outside AI provider (OpenAI, Anthropic or Google Gemini) to generate my requested response. ayna minimizes the context sent, protects it in transit, and does not sell it.';
export const AI_CONSENT_ERROR = 'Tick this box to agree to how AI features may process your wellness context.';

/**
 * Optional marketing-email opt-in (Dec 29, founder: "add marketing emails to the opt in for created
 * accounts ... make it clear that these are marketing emails but use language so people opt in more").
 * Unticked by default and never required. Names the sender (ayna), the kind of email (features, events,
 * perks) and how to stop, which is what makes the consent specific and informed; the privacy policy and
 * Email settings call them marketing emails. Ticked = ayna announcements + Partner news on in Email settings
 * (supabase/migrations/20261229120000_marketing_email_opt_in.sql); unticked = both off.
 */
export const MARKETING_CONSENT_TEXT = 'Yes, send me emails from ayna about new features, events and perks made for me. Unsubscribe anytime.';
// Same sentence in the app (Dec 29, founder picked this wording).
export const MARKETING_CONSENT_SHORT = MARKETING_CONSENT_TEXT;
export const MARKETING_CONSENT_VERSION = 'marketing-v1';

/**
 * The acknowledgements as one sentence, ending where the legal links go.
 * `action`: what she is doing ("creating an account", "continuing").
 */
export function acknowledgementLead(action = 'creating an account') {
  return `By ${action}, you confirm you are 18 or older, that the health information you share with ayna is self-reported wellness information and not a clinical record, that ayna provides wellness information, not medical advice or a substitute for care from a qualified healthcare provider, and you agree to our`;
}

export const LEGAL_LINKS = [
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/consumer-health-data', label: 'Consumer health data privacy notice' },
  { href: '/terms-of-use', label: 'Terms of use' },
];

export const AGE_REQUIREMENT_VERSION = '18plus-v1';

/** Consent + 18+ fields recorded on every new account (all sign-up paths and ConsentGate). */
export function consentMetadata(now = new Date().toISOString(), { aiConsent = true, marketingEmails } = {}) {
  // Only sign-up forms that showed the marketing box pass marketingEmails; ConsentGate and older callers
  // leave it out, so an existing account's email settings are never changed by re-consenting.
  const marketing = typeof marketingEmails === 'boolean'
    ? { marketing_emails_opt_in: marketingEmails, marketing_emails_opt_in_at: now, marketing_consent_version: MARKETING_CONSENT_VERSION }
    : {};
  return {
    ...marketing,
    consent_given_at: now,
    consent_version: CONSENT_VERSION,
    // The iPhone app passes her choice (optional there, App Review 5.1.2(i)); the website still requires it.
    ai_processing_consent: aiConsent === true,
    acknowledgements_shown: true,
    age_18_confirmed: true,
    age_18_confirmed_at: now,
    age_requirement_version: AGE_REQUIREMENT_VERSION,
  };
}

// "Where did you hear about us?" is required (founder, Nov 2): every signed-in
// account without an answer is asked, on any device and any sign-in method,
// until she answers (HeardAboutPrompt.jsx). The flag below is kept so older
// callers keep working; it no longer decides whether to ask.
const HEARD_FLAG = 'ayna_ask_heard_about';

export function markAskHeardAbout() {
  try { localStorage.setItem(HEARD_FLAG, String(Date.now())); } catch { /* storage unavailable */ }
}

export function shouldAskHeardAbout(user) {
  if (!user || !user.id) return false;
  const m = user.user_metadata || {};
  return !(m.heard_about || m.heard_about_us);
}

export function clearAskHeardAbout() {
  try { localStorage.removeItem(HEARD_FLAG); } catch { /* ignore */ }
}
