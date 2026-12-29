import { describe, it, expect } from 'vitest';
import { consentMetadata, MARKETING_CONSENT_TEXT, MARKETING_CONSENT_SHORT, MARKETING_CONSENT_VERSION } from './signupConsent.js';

describe('marketing-email opt-in at sign-up (Dec 29)', () => {
  const now = '2026-12-29T17:00:00.000Z';

  it('records a ticked box with its time and wording version', () => {
    const m = consentMetadata(now, { marketingEmails: true });
    expect(m.marketing_emails_opt_in).toBe(true);
    expect(m.marketing_emails_opt_in_at).toBe(now);
    expect(m.marketing_consent_version).toBe(MARKETING_CONSENT_VERSION);
  });

  it('records an unticked box as an explicit no', () => {
    expect(consentMetadata(now, { marketingEmails: false }).marketing_emails_opt_in).toBe(false);
  });

  it('leaves the field out when the form did not show the box (ConsentGate, older callers)', () => {
    const m = consentMetadata(now);
    expect('marketing_emails_opt_in' in m).toBe(false);
    expect('marketing_consent_version' in m).toBe(false);
    expect(m.ai_processing_consent).toBe(true);
  });

  it('keeps the required consent fields unchanged', () => {
    const m = consentMetadata(now, { aiConsent: false, marketingEmails: true });
    expect(m.ai_processing_consent).toBe(false);
    expect(m.age_18_confirmed).toBe(true);
    expect(m.consent_given_at).toBe(now);
  });

  it('names the sender, the kind of email and how to stop them', () => {
    for (const t of [MARKETING_CONSENT_TEXT, MARKETING_CONSENT_SHORT]) {
      expect(t).toMatch(/emails from ayna/i);
      expect(t).toMatch(/new features, events and perks/i);
      expect(t).toMatch(/unsubscribe anytime/i);
    }
  });
});
