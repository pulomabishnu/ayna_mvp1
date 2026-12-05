/**
 * Partner Studio product analytics (Phase 1 plan, p.14: "PostHog may track B2B
 * dashboard usage with non-sensitive event names; avoid health-related
 * payloads"). Events carry only which screen or control was used and the
 * brand being viewed, never a claim, need, scenario or product text.
 *
 * Same rules as the main site: only www.aynahealth.co reports, only after the
 * visitor granted analytics consent, no session recording, no IP.
 *
 * Every event carries the company being viewed (brand) and who is looking
 * (viewer: brand, team or team_preview), so usage can be read per company and
 * the ayna team's own clicks can be filtered out. Never a person's email.
 */
import posthog from 'posthog-js';
import { getStoredConsent } from '../utils/analyticsConsent.js';

let ready = false;

export function initPartnerAnalytics() {
  if (ready || typeof window === 'undefined') return;
  const key = String(import.meta.env.VITE_PUBLIC_POSTHOG_KEY || '').trim();
  const allowed = window.location.hostname === 'www.aynahealth.co';
  if (!key || !allowed || getStoredConsent() !== 'granted') return;
  posthog.init(key, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST || '/ingest',
    ui_host: 'https://us.posthog.com',
    autocapture: false,
    capture_pageview: false,
    disable_session_recording: true,
    mask_all_text: true,
    ip: false,
    person_profiles: 'identified_only',
  });
  posthog.register({ platform: 'web', surface: 'partner_studio' });
  ready = true;
}

let opened = false;

/** Tag every later event with the company in view and who is looking; the first call counts one open. */
export function setPartnerContext({ brand, viewer }) {
  if (!ready || !brand) return;
  try { posthog.register({ brand, viewer }); } catch { /* analytics never breaks the page */ }
  if (!opened) { opened = true; track('partner_studio_opened'); }
}

const ALLOWED = new Set(['partner_studio_opened', 'partner_studio_filter_changed', 'partner_studio_module_viewed', 'partner_studio_brand_switched', 'partner_studio_source_opened', 'partner_studio_action_updated', 'partner_studio_export_downloaded', 'partner_studio_methodology_opened', 'partner_studio_search_used', 'partner_studio_ask_opened', 'partner_studio_question_asked', 'partner_studio_onboarding_step', 'partner_studio_billing_clicked', 'partner_studio_brand_preview', 'partner_studio_message_sent', 'partner_studio_checkout_interest', 'partner_studio_edit_opened', 'partner_studio_name_saved', 'partner_studio_welcome']);

// Search sends only the result kind and Ask only the preset question id, never typed text.
/** @param {string} event one of ALLOWED  @param {Record<string, string|number|boolean>} props */
export function track(event, props = {}) {
  if (!ready || !ALLOWED.has(event)) return;
  const safe = {};
  for (const [k, v] of Object.entries(props)) if (['module', 'brand', 'status', 'kind', 'category', 'question', 'period', 'compare', 'product', 'id', 'step', 'action', 'on', 'dates', 'from'].includes(k) && ['string', 'number', 'boolean'].includes(typeof v)) safe[k] = v;
  try { posthog.capture(event, safe); } catch { /* analytics never breaks the page */ }
}
