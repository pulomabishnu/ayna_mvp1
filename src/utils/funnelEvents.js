import posthog from 'posthog-js';
import { countJourneyStep } from './journeyStep.js';

/**
 * Where visitors drop off (founder, Nov 3: "track friction, where they drop
 * off"). Two events, kept separate from analyticsEvents.js:
 *   landing_cta_clicked  { cta, surface, copy? }                which home-page button (and its words)
 *   quiz_step_viewed     { step_id, step_number, step_total, part, surface }
 * Only names of buttons and questions, never an answer or anything about her
 * health. `platform` is added to every event in src/main.jsx.
 */
const CTAS = new Set(['start_quiz', 'start_quiz_demo', 'start_quiz_end', 'start_quiz_nav', 'sign_up_free', 'go_home', 'watch_demo', 'sign_up_free_demo', 'go_home_demo', 'go_home_end', 'finish_quiz', 'get_app', 'use_web']); // Dec 16: get_app = App Store / Google Play buttons (HomeV6, footer). Dec 27: use_web = "Use ayna on the web" (opens the original web home)

/**
 * The main button's words (Nov 3 research: first person, says what you get, says free).
 * Default "Get my free matches". A PostHog multivariate flag `landing-cta-copy` can
 * switch a share of visitors to "Sign up free" to compare; `copy` is sent with each click.
 */
export const CTA_COPY = { get_my_free_matches: 'Get my free matches', sign_up_free: 'Take the quiz' };
export function landingCtaCopy() {
  try {
    const v = client.getFeatureFlag?.('landing-cta-copy');
    if (typeof v === 'string' && CTA_COPY[v]) return v;
  } catch { /* flags not loaded */ }
  return 'sign_up_free'; // Nov 12: the header button says "Take the quiz" (the hero says "Take the free 1-minute quiz", Puloma Nov 13); same event key
}
const SURFACES = new Set(['web', 'app', 'mobile_web']);
const SAFE_ID = /^[a-zA-Z][a-zA-Z0-9_]{0,40}$/;

let client = posthog;
/** Tests swap the client. */
export function setFunnelClient(c) { client = c || posthog; }

export function trackLandingCta(cta, surface = 'web', copy = null) {
  if (!CTAS.has(cta)) return;
  // The main "Sign up free" button also feeds the anonymous journey counter
  // (journeyStep.js), which runs before a consent choice; this event doesn't.
  if (cta === 'sign_up_free') countJourneyStep('sign_up_free_clicked');
  try { client.capture('landing_cta_clicked', { cta, surface: SURFACES.has(surface) ? surface : 'web', ...(CTA_COPY[copy] ? { copy } : {}) }); } catch { /* never blocks */ }
}

/**
 * Dec 27: the anonymous step counter (journeyStep.js) also gets which question was reached, so quiz
 * drop-off shows for everyone, not only people who turned analytics on. Question name only, once per
 * question per page load; questions that depend on an earlier answer aren't on the list (QUIZ_Q_STEPS).
 * 'aboutYou_age' (website) -> quiz_q_age, 'lifeStage' -> quiz_q_life_stage.
 */
export function quizQuestionStep(stepId) {
  const id = String(stepId || '').replace(/^aboutYou_/, '');
  if (!SAFE_ID.test(id)) return null;
  return `quiz_q_${id.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()}`;
}
const countedQuestions = new Set();
function countQuestion(stepId) {
  const step = quizQuestionStep(stepId);
  if (!step || countedQuestions.has(step)) return;
  countedQuestions.add(step);
  countJourneyStep(step); // ignored unless the step is on the allowlist
}

const lastStep = { key: '' };
export function trackQuizStep({ stepId, number, total, part = 'core', surface = 'web' }) {
  if (!SAFE_ID.test(String(stepId || ''))) return;
  countQuestion(stepId);
  const key = `${surface}:${part}:${stepId}`;
  if (lastStep.key === key) return; // a re-render isn't a new view
  lastStep.key = key;
  try {
    client.capture('quiz_step_viewed', {
      step_id: stepId,
      step_number: Number.isFinite(number) ? number : null,
      step_total: Number.isFinite(total) ? total : null,
      part: part === 'more' ? 'more' : 'core',
      surface: SURFACES.has(surface) ? surface : 'web',
    });
  } catch { /* never blocks */ }
}

/**
 * Quiz detail (Nov 19, analytics gap report P0): which question people finish, skip,
 * go back from, or get stuck on. Only the step id and a short reason, never an answer.
 *   quiz_step_completed     { step_id, part, surface }
 *   quiz_step_skipped       { step_id, part, surface }
 *   quiz_back_clicked       { step_id, part, surface }
 *   quiz_validation_failed  { step_id, part, surface, reason: incomplete | invalid_zip | not_eligible }
 */
const QUIZ_ACTIONS = {
  completed: 'quiz_step_completed',
  skipped: 'quiz_step_skipped',
  back: 'quiz_back_clicked',
  invalid: 'quiz_validation_failed',
};
const QUIZ_REASONS = new Set(['incomplete', 'invalid_zip', 'not_eligible']);
export function trackQuizAction(action, { stepId, part = 'core', surface = 'web', reason } = {}) {
  const event = QUIZ_ACTIONS[action];
  if (!event || !SAFE_ID.test(String(stepId || ''))) return;
  const props = { step_id: stepId, part: part === 'more' ? 'more' : 'core', surface: SURFACES.has(surface) ? surface : 'web' };
  if (action === 'invalid') props.reason = QUIZ_REASONS.has(reason) ? reason : 'incomplete';
  try { client.capture(event, props); } catch { /* never blocks */ }
}

/** Milestones distinct from numbered questions and saved intake. No answers or health data. */
const QUIZ_MILESTONES = new Set(['quiz_core_completed', 'quiz_results_clicked']);
export function trackQuizMilestone(event, surface = 'web') {
  if (!QUIZ_MILESTONES.has(event)) return;
  if (event === 'quiz_core_completed') countQuestion('ready'); // the website's results reveal
  try { client.capture(event, { surface: SURFACES.has(surface) ? surface : 'web' }); } catch { /* never blocks */ }
}
