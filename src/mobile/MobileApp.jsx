import { askAnalyticsChoice } from './utils/systemPopups.js';
import { takeHealthReturn } from '../health/healthReturn.js';
import { todayHelp, productsForTopic, LOG_CHANGED_EVENT } from '../health/todayHelp.js';
import { readLog } from '../health/dailyLog.js';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { readPendingVerification } from '../utils/pendingVerification.js';
import { claimQuizRetake } from '../utils/proApi.js';
import { fingerprintIntake, buildIdFromFingerprint } from '../utils/fetchLlmRecommendations.js';
import { devPreviewOn } from '../utils/devPreview.js';
import { needAreaLabels } from '../utils/needAreas.js';
import { markOnboardingDone } from '../health/onboardingSignal.js';
import { trackApp, appScreenName } from './utils/appAnalytics.js';
import { productIdentity } from '../utils/productEventProps.js';
import { navTabFor, aynaRoute, initialAppRoute, homeScreenFor, showsEmptyHome } from './utils/navTab.js';
import { useRecommendationViews } from '../utils/recommendationAnalytics.js';
import { installTapToTop } from './utils/tapToTop.js';
import './tap-targets-dec16.css';
import './dark-audit-dec15.css';
import './mobile.css';
import './editorial.css';
import './fresh.css';
import './figma.css';
import './cabinet.css';
import './reference-system.css';
import './tokens.css';
import './app-play.css';
import './no-focus-ring.css';
import { ALL_PRODUCTS, getProductById, getEcosystemAlternatives, getEcosystemSeedFromQuiz, filterPrescriptionCareGate, hydrateCatalogProduct, getSelectedNeeds, getProductMatchDetailsForProduct } from '../data/products.js';
import { RELEASED_STARTUPS } from '../data/startups.js';
import { loadProductCatalog } from '../utils/productCatalog.js';
import { getSupabaseClient } from '../utils/supabaseClient.js';
import { getMyCommunityProfile } from '../utils/community/communityStoreCore.js';
import { loadEcosystemForUser, upsertProductState, upsertProductsBatch, clearEcosystemForUser } from '../utils/ecosystemStore.js';
import { forYouPicks } from './utils/forYouPicks.js';
import { loadHealthIntakeForCurrentUser, saveHealthIntakeForCurrentUser, clearHealthIntakeForCurrentUser, intakeLoadConfirmed } from '../utils/healthIntakeStore.js';
import { mapIntakeToLegacyQuizProfile } from '../utils/healthIntake.js';
import { behaviorFrom } from '../utils/matchDisplay.js';
import { ARTICLES } from '../components/Articles.jsx';
import { topicNeighbors } from '../data/readSections.js';
import { rankReadsForProfile, readFitsStage } from './utils/personalReads.js';
import { ECOSYSTEM_AREAS as REAL_ECOSYSTEM_AREAS, resolveEcosystemProductArea } from '../components/EcosystemBubbles.jsx';
import { useSavedProducts } from './hooks/useSavedProducts.js';
import useMyAvatarUrl from '../hooks/useMyAvatarUrl.js';
import { useThemeMode } from './hooks/useThemeMode.js';
import { usePersonalizedFeed } from './hooks/usePersonalizedFeed.js';
import { usePushNotifications, usePushRoutes } from './hooks/usePushNotifications.js';
import { syncRundownReminder, onRundownReminderTap } from './utils/localRundown.js';
import { onPlanReminderTap, syncPlanReminders } from '../health/planReminders.js';
import { onTrialNoticeTap } from '../pro/trialNotices.js';
import { SHOW_ROUTINE_EVENT } from './components/TodayViews.jsx';
import { syncDayPlan, forgetPlanOnSignOut } from '../health/planCloud.js';
import { PUSH_ASK_EVENT } from '../components/today/rundownPush.js';
import { noteRoutineAdd, noteRoutineRemove } from '../health/routineFollowUps.js';
import { useHealthData, DEV_HEALTH_DEMO } from './hooks/useHealthData.js';
import { useTextSize } from './hooks/useTextSize.js';
import { useEcosystemSession } from './hooks/useEcosystemSession.js';
import { recordRoutineOutcome } from '../health/routineOutcome.js';
import { fromRoutineOutcomes, outcomesToProductHistory, readTries, saveTry, setTriesOwner } from '../health/outcomes.js';
import { syncUserData } from '../health/userDataSync.js';
import { productNotesFromRoutine, readGuide, saveGuide } from './utils/aynaGuide.js';
import { buildDashboard } from '../health/dashboard.js';
import { explainWeek, usesHormonalBC } from '../health/weekInsights.js';
import { weekSummary, NEVER_TO_LLM } from './utils/dashboardAsk.js';
import { useAskHealthPref } from '../health/askHealthPref.js';
import { LIVE_ONLY_SOURCES } from '../health/metrics.js';
import { useSupabaseAuth, MOBILE_OAUTH_PENDING_KEY } from './hooks/useSupabaseAuth.js';
import { fetchNotificationPreferences } from './utils/notificationPreferencesApi.js';
import { ECOSYSTEM_AREAS as AREA_LABELS } from './data/ecosystemAreas.js';
import { SOURCE_NAMES } from './data/healthConnections.js';
import { getNextArticle } from './utils/nextArticle.js';
import { INTAKE_DRAFT_KEY, getIntakeSteps, isStepAnswered, reconstructIntakeFromSnapshot } from './data/intakeModel.js';
import { clearIntakeDraft, readDraftProgress } from './data/quizDraftProgress.js';
import FinishQuizCard from '../components/FinishQuizCard.jsx';
import FeedbackPrompts from '../components/FeedbackPrompts.jsx';
import FreeProductSheet from './components/FreeProductSheet.jsx';
import { Capacitor } from '@capacitor/core';
import { savePendingReferralCode } from '../utils/badges.js';
import MobileTabBar from './components/MobileTabBar.jsx';
import AskAynaModal from './components/AskAynaModal.jsx';
import HomeSwitch from './components/HomeSwitch.jsx';
import './ayna-home.css';
import ProfileFlow, { AboutAynaScreen } from './screens/profile/ProfileFlow.jsx';

import LandingScreen from './screens/LandingScreen.jsx';
import AynaHomeScreen from './screens/AynaHomeScreen.jsx';
import AynaHomeChatScreen from './screens/AynaHomeChatScreen.jsx';
import { readHomeVariant } from './utils/homeVariant.js';
import { APP_TABS, APP_TABS_CHAT_FIRST } from '../components/nav/mainTabs.js';
import ExploreScreen from './screens/ExploreScreen.jsx';
import ProductSheet from './components/ProductSheet.jsx';
import { pregnancyFirstFrom } from '../components/pdp/pdpParts.js';
import { ProductSheetContext } from './productSheetContext.js';
import { matchState as productMatchState } from '../utils/matchState.js';
import { useRundownCommunity } from './hooks/useRundownCommunity.js';
import ProductDetailScreen from './screens/ProductDetailScreen.jsx';
import ProductCard from './components/ProductCard.jsx';
import { readsForProduct, productsForRead, ROW_NOTES } from '../data/readLinks.js';
import ArticleDetailScreen from './screens/ArticleDetailScreen.jsx';
import EcosystemIntroScreen from './screens/EcosystemIntroScreen.jsx';
import IntakeScreen from './screens/IntakeScreen.jsx';
import BuildingScreen from './screens/BuildingScreen.jsx';
import RevealScreen from './screens/RevealScreen.jsx';
import SigninScreen from './screens/SigninScreen.jsx';
import NewAccountStart from '../components/NewAccountStart.jsx';
import { markOAuthSource, takeOAuthSource, shouldOfferEcosystemStart } from '../utils/oauthNewAccount.js';
import EcosystemScreen from './screens/EcosystemScreen.jsx';
import EcosystemResetDialog from './components/EcosystemResetDialog.jsx';
import ProfileSetupGate from '../components/ProfileSetupGate.jsx';
import { resetRoutineData } from '../utils/resetRoutine.js';
import { stampFactUpdates } from '../matching/factFreshness.js';
import SavedScreen from './screens/SavedScreen.jsx';
import WhyMatchScreen from './screens/WhyMatchScreen.jsx';
import { AskContext, AppHeaderContext } from './askContext.js';
import MonthlyCheckinScreen from './screens/MonthlyCheckinScreen.jsx';
import CommunityScreen from './screens/CommunityScreen.jsx';
import QuizConnectScreen from './screens/QuizConnectScreen.jsx';
import ReadyScreen from './screens/ReadyScreen.jsx';
import UpdatePop from './components/UpdatePop.jsx';
import FeedbackSheet from './components/FeedbackSheet.jsx';
import PlanScreen from './screens/PlanScreen.jsx';
import CompareScreen from './screens/CompareScreen.jsx';
import SaveAuthSheet from '../components/save/SaveAuthSheet.jsx';
import { SaveFollowUpStrip } from '../components/save/SaveFollowUp.jsx';
import { savePrompt, stashPendingSave, takePendingSave } from '../utils/savePrompt.js';
import { setSavedRemindersOwner } from '../utils/savedReminders.js';
import { compareStore } from '../utils/compareStore.js';
import { addedToRoutineText, REMOVED_FROM_ROUTINE } from '../utils/routineCopy.js';
import { healthMatchContext } from '../health/matchContext.js';
import { useHealthMatchPref } from '../health/matchPref.js';
import { addNeedToAnswers } from '../matching/addNeed.js';
import * as communityStore from '../utils/community/communityStore.js';
import { uploadCommunityImage, deleteCommunityImage } from '../utils/community/imageUpload.js';
import { makePlaylistCoverFile } from './components/playlistCoverImage.js';
// Launch-audit overrides; imported last so it loads after every screen's CSS.
import './audit-app.css';
// "A tiny bit smaller" density pass; after audit-app.css so it wins ties.
import './app-density.css';
// Brand theme (Oct 17): butter, espresso, sky, rose; imported last so it wins.
import './app-theme.css';
import './app-components.css';
import './app-screens.css';
import './app-web.css';
import './app-design.css';
import './app-polish.css';
import './app-landing.css';
import './app-health.css';
import './app-ux-fixes.css';
import './app-compact.css';
// Design direction (docs/design-direction.md): loaded last, outranks the layers above.
import './app-direction.css';
import './keyboardModality.js';
import { savedHaptic, addedHaptic } from '../utils/feedback.js';
import { useSheetDrag } from './hooks/useSheetDrag.js';
import PushLayer from './components/PushLayer.jsx';
import GlobalToast from '../components/v3/GlobalToast.jsx';
import TrialOffer from '../pro/TrialOffer.jsx';
import HeardAboutPrompt from '../components/HeardAboutPrompt.jsx';
import AppSplash, { shouldShowSplash } from './components/AppSplash.jsx';
import { shouldAskHeardAbout } from '../utils/signupConsent.js';
import { toast } from '../utils/toast.js';
// Motion moments (sheets, push, tab fade) and app-wide press states; last so it wins.
import './app-motion.css';
// Deep round 2 (Oct 21): native-feel fixes. Own file so it doesn't collide with
// the stylesheet consolidation on style/consolidate; loaded last.
import './app-polish-2.css';
// Oct 21-22 design language kit + the app pass (DESIGN_SYSTEM_OCT25); last so it wins.
import '../styles/ds.css';
import './ds-app.css';
import '../styles/focus-group-oct26.css';
import './app-flat-nov9.css';
import './brand-audit-nov12.css';
import './app-clean-nov15.css';
import './big-text.css';
import { noteAppDay, maybeAskForReview } from './utils/appReview.js';

try { noteAppDay(); } catch { /* storage blocked */ }
import './app-polish-dec14.css';
import OfflineBanner from './components/OfflineBanner.jsx';
import TutorialLayer from './tutorial/TutorialLayer.jsx';
import { growTransition } from '../utils/viewTransition.js';
import { localToday } from '../utils/localDate.js';
import { trackQuizStarted, trackFirstMatchShown, eventSurface } from '../utils/analyticsEvents.js';
import { countJourneyStep } from '../utils/journeyStep.js';
import ProPaywallHost from '../components/ProPaywallHost.jsx';
import { openProPaywall, proLimitFeature } from '../pro/paywall.js';
import { proDoor, retakeDoor } from '../pro/proDoor.js';
import { diffPersonalization, snapshotOf, toastFor, diffLines, profileChanges, goalSuggestion } from '../matching/personalizationDiff.js';
import { GOAL_PRESETS, readGoals as readMyGoals, addGoal as addMyGoal, goalTip } from '../health/myGoals.js';
import { TODAY_HELP } from '../health/todayHelp.js';
import { addChange } from '../utils/changeHistory.js';
import { shownMatchPercent } from '../utils/matchDisplay.js';
import UpdateRecap from '../components/recap/UpdateRecap.jsx';
import { trackSave, intakeFailed, batchFailed } from '../utils/saveFeedback.js';
import ChangeHistory from '../components/recap/ChangeHistory.jsx';
import ConsentBanner from '../components/ConsentBanner.jsx';
import { reportAllergyTerms } from '../utils/allergyTerms.js';
import { listenForAppleTransactions } from '../pro/appleIap.js';

// Same real fallback chain used everywhere on desktop (App.jsx's
// accountMonogram, Hero.jsx's displayNameFromUser, EcosystemBubbles.jsx,
// ProfileChatbot.jsx), first_name is what OUR OWN email/password signup
// sets (see useSupabaseAuth.js), but Google's OAuth identity never sets
// it; Google instead populates given_name/full_name/name, which the old
// mobile-only `authUser.user_metadata?.first_name` read here ignored
// entirely, so a Google sign-in always fell through to "You" everywhere.
function displayNameFromUser(user) {
  const meta = user?.user_metadata || {};
  // The name she typed (sign-up, or You > Account information) is kept as
  // typed: cutting it to its first word made an edit like "Mary Ann" turn
  // back into "Mary" on the next refresh, so the edit looked unsaved.
  const own = String(meta.first_name || meta.firstName || '').trim();
  if (own) return own;
  // Provider names (Google, Apple) are full names: use the first word.
  const raw = meta.given_name || meta.full_name || meta.name || '';
  return String(raw).trim().split(/\s+/).filter(Boolean)[0] || '';
}

const SCREENS = {
  landing: LandingScreen,
  // App tabs (founder, Oct 24 22:03; team sync Oct 25): Explore · Library ·
  // Home (centre) · Community · You. 'ayna' is Home: dashboard first on one
  // screen, with the chat and Products one tap away; ?home=chat shows the
  // chat-first Home for the focus group (AynaHomeChatScreen). The old 'today',
  // 'ask' and 'ayna' keys open it (navTab.js aynaRoute).
  // Explore's Products section keeps the 'browse' key, so its $screen name
  // (and the app dashboard) does not change. 'library' is a pushed screen
  // under Explore (founder, Oct 24 22:12: no Library tab), with Back.
  ayna: AynaHomeScreen,
  explore: ExploreScreen,
  browse: ExploreScreen,
  // The reads are Explore's Reads tab (Explore audit, Oct 25): the old 'library' screen opens it.
  library: ExploreScreen,
  ecointro: EcosystemIntroScreen,
  quiz: IntakeScreen,
  building: BuildingScreen,
  reveal: RevealScreen,
  signin: SigninScreen,
  eco: EcosystemScreen,
  saved: SavedScreen,
  community: CommunityScreen,
  checkin: MonthlyCheckinScreen,
  connect: QuizConnectScreen,
  ready: ReadyScreen,
  plan: PlanScreen,
};

// Same catalog desktop's Discovery page browses: prescription-only items
// without a care path excluded (Ayna doesn't sell/dispense prescriptions
// see Discovery.jsx), released startups folded in as ordinary products
// (unreleased ones stay Startups-hub-only), plus any live "discovered"
// products from /api/products that aren't in the bundled catalog yet (see
// productCatalog.js's migration-state comment, the API is meant to
// eventually replace the bundle; discoveredProducts is what's already live
// there but not yet in ALL_PRODUCTS). Kept separate from ALL_PRODUCTS
// itself since ecosystem seeding below keys off the real bundled catalog
// (via getRecommendationMatchesAndRest) only, the same as desktop.
function buildBrowseProducts(discoveredProducts) {
  return [
    ...filterPrescriptionCareGate(ALL_PRODUCTS).map((p) => ({ ...p, isStartup: false })),
    ...RELEASED_STARTUPS.map((s) => ({
      ...s,
      isStartup: false,
      type: 'digital',
      summary: s.description || s.tagline,
      price: s.stage || '',
    })),
    ...filterPrescriptionCareGate(discoveredProducts).map((p) => ({ ...p, isStartup: false })),
  ];
}

// No single brand should crowd out the rest of the ecosystem/orbit, keeps
// at most this many products per brand, in whatever order they were ranked,
// so the highest-relevance picks for every other brand still get a seat.
const MAX_PRODUCTS_PER_BRAND = 2;

function brandKeyForProduct(product) {
  if (product?.brand) return String(product.brand).trim().toLowerCase();
  // Most entries in this catalog don't carry an explicit `brand` field, but
  // product names are consistently "Brand Product Line ...", the first
  // word is a good enough grouping key for capping purposes even when it
  // isn't the literal brand (it's never displayed, only used to spread
  // picks across distinct product lines).
  const firstWord = String(product?.name || '').trim().split(/\s+/)[0];
  return firstWord ? firstWord.toLowerCase() : product?.id || '';
}

function capProductsPerBrand(products, maxPerBrand = MAX_PRODUCTS_PER_BRAND) {
  const counts = new Map();
  const result = [];
  for (const p of products) {
    const key = brandKeyForProduct(p);
    const count = counts.get(key) || 0;
    if (count >= maxPerBrand) continue;
    counts.set(key, count + 1);
    result.push(p);
  }
  return result;
}

// Real business logic, using the same weighted relevance engine as every
// match-percent ring in the app (getProfileMatchPercentForProduct). Used to
// go through getPersonalizedProductIds, which only requires percent > 0
// that function's own doc comment in products.js admits this is "close to
// a no-op (nearly every product qualifies)". That's exactly why the mobile
// ecosystem was over-populating with weak, single-preference-tag matches:
// there was no real quality bar. MIN_ECOSYSTEM_MATCH_PERCENT is that bar
// a lone preference-tag overlap scores well under it, while a genuine
// concern-tag match clears it comfortably (see getProductRelevanceStats's
// weights), so the ecosystem now reflects real relevance, not "any overlap
// at all". resolveEcosystemProductArea is the real product -> pillar-area
// matcher (keyword + category scanning) that EcosystemOrbit's contract has
// always deferred to rather than reimplementing.
//
// Capped per brand (see capProductsPerBrand) AFTER ranking so the ecosystem
//, and every per-area seat within it, since each seat's product list is a
// subset of this same array, stays a variety of brands instead of one
// brand's whole catalog crowding everything else out.
function seedEcosystemFromAnswers(quizAnswers, matchOpts) {
  // One shelf per selected need from the matching engine (quantity per need,
  // never lower quality to fill a shelf). matchOpts carries "Not for me".
  const { mergedProducts, seedMeta } = getEcosystemSeedFromQuiz(quizAnswers, null, matchOpts);
  return capProductsPerBrand(Object.values(mergedProducts || {}).map((p) => {
    const area = resolveEcosystemProductArea(p, REAL_ECOSYSTEM_AREAS);
    // intakeGenerated: ayna picked it from her answers, she did not add it (QA M3; same flag as the website).
    return { ...p, areaKey: area ? area.key : null, needId: seedMeta?.[p.id]?.needId || null, intakeGenerated: true };
  }));
}

// Which quiz-end step (connect / plan) this tab was on, so a full-page sign-in
// redirect (Oura, WHOOP, Google, Apple) comes back to it. Tab-only storage.
const RESUME_KEY = 'ayna_resume_v1';
const RESUME_SCREENS = new Set(['ayna', 'explore', 'library', 'community', 'profile', 'saved']);
const QUIZ_STEP_KEY = 'ayna_quiz_step';
const DEV_DEMO_USER = devPreviewOn() ? { id: 'dev-health-demo', email: 'demo@localhost', user_metadata: { full_name: 'Demo' } } : null;
function quizStepToResume() {
  try { const v = sessionStorage.getItem(QUIZ_STEP_KEY); return ['connect', 'plan', 'ready'].includes(v) ? v : null; } catch { return null; }
}

function hasSavedIntakeDraft() {
  try {
    const draft = JSON.parse(localStorage.getItem('ayna_intake_draft_v1') || 'null');
    return draft?.version === 1 && !!draft.intake;
  } catch { return false; }
}

// Screens where the feedback survey may appear (never the quiz, sign-in or a sheet).
const APP_FEEDBACK_SCREENS = new Set(['landing', 'ayna', 'explore', 'eco', 'browse', 'library', 'saved']);
// The analytics question waits for a main screen (Dec 8), never the landing page, quiz or sign-in.
const APP_CONSENT_SCREENS = new Set(['ayna', 'today', 'explore', 'eco', 'browse', 'library', 'saved', 'community']);

// What an account adds, said before asking her to sign in (team direction 56).
const AUTH_VALUE = {
  'Ask ayna': 'ayna’s AI answers this from your health profile and checked sources. A free account keeps your questions private to you. Questions about your matches, what helped before and your day already work without one.',
  'health data': 'Connecting Apple Health or Oura needs a free account, so your data stays tied to you and only you can see it.',
  playlists: 'Saving a list to Community needs a free account, so it is yours to share or keep private.',
  'your products': 'Make a free account to keep your results. Your matches and products stay saved to you, on any phone or the website.',
};

// Screens that make no sense to return to after signing in.
// Quiz and first-run steps nothing in the background may navigate away from.
const FIRST_RUN_SCREENS = new Set(['quiz', 'building', 'reveal', 'ready', 'connect', 'plan', 'checkin']);
const AUTH_NO_RETURN = new Set(['landing', 'signin', 'quiz', 'building', 'reveal', 'connect', 'checkin', 'plan']);

/** Scroll every scrolled area of the app (and the page) back to the top. */
function scrollAppToTop(root) {
  const smooth = !(typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const opts = { top: 0, behavior: smooth ? 'smooth' : 'auto' };
  if (root) for (const el of [root, ...root.querySelectorAll('*')]) { if (el.scrollTop > 0 && typeof el.scrollTo === 'function') el.scrollTo(opts); }
  if (typeof window.scrollTo === 'function' && window.scrollY > 0) window.scrollTo(opts);
}

export default function MobileApp() {
  const { session, update: updateSession, reset: resetSession } = useEcosystemSession();
  const { hasEcosystem, myProducts: storedProducts, lastQuizAnswers, userName, omittedProducts = {}, removedProducts = {} } = session;
  // Nov 17: ayna's picks she took out herself never come back on their own.
  const notRemoved = useCallback((list) => (list || []).filter((p) => !(p?.id && removedProducts[p.id] && p.intakeGenerated !== false && !p.userAdded)), [removedProducts]);
  const [heardDismissed, setHeardDismissed] = useState(false);
  const myProducts = useMemo(() => storedProducts.map(hydrateCatalogProduct), [storedProducts]);
  // The welcome screen is the signed-out entry point. Returning accounts
  // move into their ecosystem once auth finishes restoring their session.
  // Returning on this phone (signed out too) with her profile or ecosystem
  // saved here, she lands on the ayna chat, never back on the first-run welcome.
  // Dashboard-first Home by default; ?home=chat (or the dev flag) shows the chat-first one.
  const [homeVariant] = useState(() => readHomeVariant());
  // The opening moment on the iPhone app (components/AppSplash.jsx), once per cold start.
  const [splash, setSplash] = useState(() => shouldShowSplash());
  const endSplash = useCallback(() => setSplash(false), []);
  const chatFirst = homeVariant === 'chat';
  const [initialRoute] = useState(() => initialAppRoute({
    variant: homeVariant,
    devScreen: import.meta.env.DEV ? new URLSearchParams(window.location.search).get('screen') : null,
    pendingQuiz: Boolean(session.pendingQuiz),
    quizStep: session.pendingQuiz ? quizStepToResume() : null,
    hasProfile: Boolean(hasEcosystem || session.lastQuizAnswers),
    hasDraft: hasSavedIntakeDraft(),
  }));
  // Nov 12 run-through (Eliz: "it kicks me back to the summary after I leave it for a bit"): iOS can reload
  // the app's web view after it sits in the background, which restarted it on Home. Where she was (the tab
  // and Home's view) is kept for this session and reopened, for up to 30 minutes.
  const [resumed] = useState(() => {
    try {
      const r = JSON.parse(sessionStorage.getItem(RESUME_KEY) || 'null');
      if (!r || Date.now() - r.at > 30 * 60 * 1000 || !RESUME_SCREENS.has(r.screen)) return null;
      return r;
    } catch { return null; }
  });
  const [screen, setScreenRaw] = useState(initialRoute.screen);
  const screenNowRef = useRef(initialRoute.screen);
  const resumedRef = useRef(resumed);
  screenNowRef.current = screen;
  // Home's view: 'home' (one-screen dashboard), 'dashboard', 'chat', 'products'
  // (chat-first variant: 'chat', 'products', 'dashboard').
  const homeRoot = chatFirst ? 'chat' : 'home';
  const [homeView, setHomeView] = useState(initialRoute.view || homeRoot);

  // Every way in still works: 'today' and 'ayna' open Home, 'ask' the chat.
  const setScreen = (next) => {
    const r = aynaRoute(next, homeVariant);
    if (r.view) setHomeView(r.view);
    setScreenRaw(r.screen);
  };
  // Explore's section when it is not Products ('browse') or Resources ('library').
  const [exploreSection, setExploreSection] = useState('overview');
  const [planAddedGoals, setPlanAddedGoals] = useState({});
  const [hasIntakeDraft, setHasIntakeDraft] = useState(hasSavedIntakeDraft);
  // Product/article detail render as an overlay ON TOP of whichever base
  // screen (Browse, My ecosystem, Saved) is currently mounted, instead of
  // replacing it`screen` never changes when one opens. That's what makes
  // "back" free: the underlying screen was never unmounted, so its own
  // state (search text, personalized toggle, scroll position, infinite-
  // scroll pagination) is exactly as the user left it, not reset to a
  // fresh mount. Closing the overlay just reveals it again.
  const [overlay, setOverlay] = useState(() => { const t = import.meta.env.DEV && new URLSearchParams(window.location.search).get('overlay'); return t ? { type: t } : null; }); // { type: 'product' | 'article', item }
  // Nov 14 sweep (Trevina 10/7: "Update profile doesn't show everything"): Profile > Your quiz answers
  // opened the quiz underneath the Profile overlay, so she saw Profile with a stray Continue button.
  // The quiz is a full screen; any overlay closes when it opens.
  useEffect(() => { if (screen === 'quiz' && overlay) setOverlay(null); }, [screen]); // eslint-disable-line react-hooks/exhaustive-deps
  // PostHog: one $screen per screen or overlay (the "Mobile App (TestFlight)"
  // dashboard breaks down by $screen_name), and a product open, logged the
  // same way as the website's product_card_opened. window.__aynaView lets an
  // app_error say which screen it happened on.
  const overlayType = overlay?.type || null;
  const overlayProductId = overlay?.type === 'product' ? overlay?.item?.id || null : null;
  const overlayProductCategory = overlay?.type === 'product' ? overlay?.item?.category || null : null;
  const overlayProductName = overlay?.type === 'product' ? overlay?.item?.name || null : null;
  const overlayProductBrand = overlay?.type === 'product' ? overlay?.item?.brand || null : null;
  // The ayna tab's views keep the old $screen names (Ask and Today), so the
  // "Mobile App (TestFlight)" dashboard keeps counting; Products is new.
  const screenForAnalytics = screen === 'ayna' ? ({ home: 'today', chat: 'ask', dashboard: 'today', products: 'ayna_products' })[homeView] || 'today' : screen;
  useEffect(() => {
    const name = appScreenName(screenForAnalytics, overlayType);
    try { window.__aynaView = name; } catch { /* no window */ }
    // $screen_name keeps the old names where a screen moved (browse, library,
    // eco, profile), so the app dashboard keeps counting; nav_tab says which
    // of the five tabs it now sits under.
    trackApp('$screen', { $screen_name: name, nav_tab: navTabFor(screen, overlayType) || 'none', home_variant: homeVariant });
  }, [screenForAnalytics, screen, overlayType]);
  // recommendation_viewed: the products ayna matched to her needs (seeded with
  // a needId), on her Ecosystem screen, in shelf order.
  const ecoRecommended = (screen === 'eco' || (screen === 'ayna' && homeView === 'products')) && !overlayType ? myProducts.filter((p) => p?.needId) : null;
  useRecommendationViews(ecoRecommended, 'app_ecosystem');
  useEffect(() => {
    if (!overlayProductId) return;
    trackApp('product_card_opened', { ...productIdentity({ id: overlayProductId, name: overlayProductName, brand: overlayProductBrand }), category: overlayProductCategory });
  }, [overlayProductId, overlayProductCategory, overlayProductName, overlayProductBrand]);
  // Browser Back (the web preview, Android back): each screen or drill-in
  // she opens is one history step, so Back returns to the previous one in
  // the app instead of leaving the page. Overlay items stay in memory here
  // (not in history.state, which only holds an index).
  const navStackRef = useRef([]);
  const restoringRef = useRef(false);
  useEffect(() => {
    if (restoringRef.current) { restoringRef.current = false; return; }
    const stack = navStackRef.current;
    const last = stack[stack.length - 1];
    if (last && last.screen === screen && last.overlay === overlay && last.homeView === homeView) return;
    // Home's views are steps too: Back from the chat or Products returns to Home.
    stack.push({ screen, overlay, homeView });
    if (stack.length > 60) stack.splice(0, stack.length - 60);
    try {
      if (stack.length === 1) window.history.replaceState({ ...(window.history.state || {}), aynaNav: 0 }, '');
      else window.history.pushState({ aynaNav: stack.length - 1 }, '');
    } catch { /* history unavailable */ }
  }, [screen, overlay, homeView]);
  // Ask ayna is a drawer over the page she is on (founder, Nov 10: "when you exit it doesn't take you
  // back to the page you were on, it goes to Home"). On the phone the back swipe ran history back past
  // the drawer to the screen before. Now opening it adds one history step, and Back just closes it.
  const askHistRef = useRef(false);
  const skipPopRef = useRef(false);
  useEffect(() => {
    const onPop = () => {
      if (skipPopRef.current) { skipPopRef.current = false; return; }
      if (askHistRef.current) { askHistRef.current = false; setAskAynaOpen(false); return; }
      const stack = navStackRef.current;
      if (stack.length < 2) return;
      stack.pop();
      const prev = stack[stack.length - 1];
      restoringRef.current = true;
      setOverlay(prev.overlay);
      if (prev.homeView) setHomeView(prev.homeView);
      setScreenRaw(prev.screen);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  // Leaving something she opened: a history step back when that is where she
  // came from (so Back does not reopen it), else straight to `to`.
  const goBackTo = (to) => {
    const stack = navStackRef.current;
    const prev = stack[stack.length - 2];
    if (prev && prev.screen === aynaRoute(to).screen && !prev.overlay) { try { window.history.back(); return; } catch { /* fall through */ } }
    setScreen(to);
  };
  const [readArticleIds, setReadArticleIds] = useState([]);
  // How far each read has been scrolled (0–1). Per-device convenience, so localStorage is fine.
  const [readProgress, setReadProgress] = useState(() => { try { return JSON.parse(localStorage.getItem('ayna_read_progress_v1') || '{}') || {}; } catch { return {}; } });
  const recordReadProgress = (id, value) => setReadProgress((prev) => {
    const v = Math.round(Math.min(1, value) * 20) / 20;
    if (!id || (prev[id] || 0) >= v) return prev;
    const next = { ...prev, [id]: v };
    try { localStorage.setItem('ayna_read_progress_v1', JSON.stringify(next)); } catch { /* storage blocked */ }
    return next;
  });
  const [intakeMode, setIntakeMode] = useState('new');
  // 'more': the optional setup questions, opened from the reveal (ReadyScreen).
  const [intakeFlow, setIntakeFlow] = useState('auto');
  const [ecosystemNotice, setEcosystemNotice] = useState('');
  // What's new for you (founder, Nov 11): new picks as one Wrapped-style card.
  const [updatePop, setUpdatePop] = useState(null);
  // A short note after the quiz ("1 new product added"), gone after a few seconds (founder, Nov 11: space).
  useEffect(() => {
    if (!ecosystemNotice) return undefined;
    const t = window.setTimeout(() => setEcosystemNotice(''), 5000);
    return () => window.clearTimeout(t);
  }, [ecosystemNotice]);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [resettingEcosystem, setResettingEcosystem] = useState(false);
  const [authMode, setAuthMode] = useState('signup');
  const [authPrompt, setAuthPrompt] = useState(null);
  const authReturnScreenRef = useRef('landing');
  const authResumeRef = useRef(null);
  const [communitySeed, setCommunitySeed] = useState(null);
  // Shared playlist invite (?join-playlist=<code>): keep the code through
  // sign-in, drop it from the address bar, and open Community, which joins.
  useEffect(() => {
    let code = null;
    try { code = communityStore.parsePlaylistInviteCode(new URLSearchParams(window.location.search).get('join-playlist')); } catch { code = null; }
    if (!code) return;
    try { sessionStorage.setItem('ayna_pending_playlist_invite', code); } catch { /* storage blocked: join still runs this session */ }
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('join-playlist');
      window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    } catch { /* leave the URL */ }
    setCommunitySeed({ token: Date.now() });
    setScreen('community');
  }, []);
  const closeAuthSheetNow = () => { setOverlay(null); setAuthPrompt(null); authResumeRef.current = null; };
  const authSheet = useSheetDrag(closeAuthSheetNow);
  const closeAuthSheet = () => authSheet.close();
  const authSheetOpen = overlay?.type === 'profile-auth' || !!authPrompt;
  useEffect(() => {
    if (!authSheetOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') closeAuthSheetNow(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  // Tab switches cross-fade in 120ms (never slide); drill-ins push (PushLayer).
  const rootRef = useRef(null);
  // Dec 15 app sync: tap the top bar to scroll back up.
  useEffect(() => installTapToTop(), []);
  const prevScreenRef = useRef(screen);
  useEffect(() => {
    const TABS = ['ayna', 'explore', 'eco', 'ecointro', 'browse', 'library', 'community', 'saved'];
    const was = prevScreenRef.current;
    prevScreenRef.current = screen;
    if (was === screen || !TABS.includes(screen) || !TABS.includes(was)) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    rootRef.current?.firstElementChild?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: 'linear' });
  }, [screen]);
  // Swiping between Home and Explore was removed (focus group, Nov 9): a slight sideways
  // scroll on Home threw people into Shop and back. The tab bar is the only way between tabs.
  const handleMainTouchStart = undefined;
  const handleMainTouchEnd = undefined;
  const { user: realAuthUser, authLoading, signUpWithPassword, signInWithPassword, signInWithGoogle, signInWithApple, signOut: signOutSupabase, resendConfirmation } = useSupabaseAuth();
  // DEVELOPMENT ONLY: a stand-in signed-in user for the ?healthdemo=1 preview. Never in production.
  const authUser = realAuthUser || (DEV_HEALTH_DEMO ? DEV_DEMO_USER : null);
  // Nov 27 (founder: "a popup after you make your account is confusing, you click it and get lost; let people make
  // their accounts first"): no "What's new" card while she has no account, or in her first 10 minutes with one.
  useEffect(() => {
    if (!updatePop) return;
    const fresh = authUser?.created_at && Date.now() - Date.parse(authUser.created_at) < 10 * 60 * 1000;
    if (!authUser?.id || fresh) setUpdatePop(null);
  }, [updatePop, authUser?.id, authUser?.created_at]);
  // Time to first value (all-pages brief v3): quiz start -> first match on screen. No health details.
  useEffect(() => {
    if (screen === 'quiz' && intakeMode === 'new') trackQuizStarted({ surface: eventSurface(), signed_in: Boolean(authUser) });
    // Dec 16 analytics audit: the analytics choice comes when a new person starts the quiz, before any answers.
    if (screen === 'quiz' && intakeMode === 'new' && !authUser) askAnalyticsChoice();
    else if (screen === 'reveal') trackFirstMatchShown({ surface: eventSurface() });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);
  const [guideState, setGuideState] = useState({ userId: null, value: null });
  const guide = useMemo(() => guideState.userId === authUser?.id && guideState.value ? guideState.value : readGuide(authUser?.id), [guideState, authUser?.id]);
  const updateGuide = (next) => {
    if (!authUser?.id) return;
    setGuideState({ userId: authUser.id, value: next });
    saveGuide(authUser.id, next);
  };
  const [loadedAccountId, setLoadedAccountId] = useState(null);
  // Nov 10 audit ("no user is ever trapped on a loading screen"): if her account is slow to load,
  // open the app with what's on the phone after 10 seconds; the account data still arrives after.
  useEffect(() => {
    const id = authUser?.id;
    if (!id || loadedAccountId === id) return undefined;
    const t = window.setTimeout(() => setLoadedAccountId(id), 10000);
    return () => window.clearTimeout(t);
  }, [authUser?.id, loadedAccountId]);
  // Only a signed-in session is remembered (signed out, Home is the landing).
  useEffect(() => {
    try { if (authUser && RESUME_SCREENS.has(screen)) sessionStorage.setItem(RESUME_KEY, JSON.stringify({ screen, view: homeView, at: Date.now() })); } catch { /* storage blocked */ }
  }, [authUser, screen, homeView]);
  // The landing opened on purpose (the ayna wordmark, founder Oct 27 01:13)
  // stays up for a signed-in account; only the cold-start landing hands over to Home.
  const landingPinnedRef = useRef(false);
  useEffect(() => {
    if (screen !== 'landing') { landingPinnedRef.current = false; return; }
    if (authLoading || !authUser || landingPinnedRef.current) return;
    // Signed in: back where she was if the app restarted under her (resumedRef), else Home.
    const back = resumedRef.current; resumedRef.current = null;
    Promise.resolve().then(() => { setScreen(back?.screen || 'ayna'); if (back?.screen === 'ayna' && back.view) setHomeView(back.view); });
  }, [authLoading, authUser, hasEcosystem, screen]);
  // Signed out with nothing on this phone, Home is the landing: never an empty
  // dashboard, whatever sent her there (a late auth answer, a swipe, Back, a
  // stale session that turned out signed out). Founder, Oct 27 11:38.
  const homeTarget = homeScreenFor({ signedIn: Boolean(authUser), hasProfile: Boolean(hasEcosystem || lastQuizAnswers), pendingQuiz: Boolean(session.pendingQuiz) });
  useEffect(() => {
    if (!showsEmptyHome({ screen, view: homeView, variant: homeVariant, signedIn: Boolean(authUser), hasProfile: Boolean(hasEcosystem || lastQuizAnswers), pendingQuiz: Boolean(session.pendingQuiz) })) return;
    // (the render below already shows the landing in the meantime)
    Promise.resolve().then(() => setScreenRaw('landing'));
  }, [screen, homeView, homeVariant, authUser, hasEcosystem, lastQuizAnswers, session.pendingQuiz]);
  // Dec 14 e2e: signed out, Home is always the landing (Oct 27 rule), so Home's products view
  // would bounce her to the landing. Her matches live on My ecosystem instead.
  // Dec 14 (Puloma, TestFlight): signed out with matches, My products sent her to the opening screen. Now a
  // sheet asks for a free account to keep them, and opens them right after signing in.
  const openMyProducts = () => {
    const show = () => { setScreen('ayna'); setHomeView('products'); };
    if (!authUser) { if (hasEcosystem) requestAuth('your products', show); else setScreen('ecointro'); return; }
    show();
  };
  const openLanding = () => { landingPinnedRef.current = true; setAskAynaOpen(false); setOverlay(null); setScreenRaw('landing'); };
  // Connect returns where she started (Puloma, Nov 10): after a provider's page reloads the web
  // app, the quiz's connect step reopens, otherwise Health data does.
  if (typeof window !== 'undefined') window.__aynaScreen = screen;
  const healthReturnDoneRef = useRef(false);
  useEffect(() => {
    if (healthReturnDoneRef.current || authLoading) return;
    healthReturnDoneRef.current = true;
    const back = takeHealthReturn();
    if (!back) return;
    if (back.screen === 'connect') { setScreen('connect'); return; }
    if (authUser) setOverlay({ type: 'profile', screen: 'healthData' });
  }, [authLoading, authUser]); // eslint-disable-line react-hooks/exhaustive-deps
  const requestAuth = (feature, resume = null) => {
    authResumeRef.current = resume || (() => setScreen(screen));
    setAuthPrompt({ feature });
  };
  // Came back from Gmail and the app had reloaded: open the code step again
  // (SigninScreen restores her email), never the start of sign-up.
  const pendingVerifyShownRef = useRef(false);
  useEffect(() => {
    if (authLoading || authUser || pendingVerifyShownRef.current || screen === 'signin') return;
    if (!readPendingVerification()) return;
    pendingVerifyShownRef.current = true;
    authReturnScreenRef.current = 'ready';
    setAuthMode('signup');
    setScreen('signin');
  }, [authLoading, authUser, screen]);
  const openAuth = (mode, fromPrompt = false) => {
    if (!fromPrompt) authResumeRef.current = null;
    setAuthPrompt(null);
    setAskAynaOpen(false);
    setOverlay(null);
    if (mode === 'signup' && !lastQuizAnswers && !session.pendingQuiz) {
      setIntakeMode('new');
      setEditingHealthProfile(false);
      setScreen('quiz');
      return;
    }
    authReturnScreenRef.current = screen;
    setAuthMode(mode);
    setScreen('signin');
  };
  // "Don't have an account? Find your products": accounts are only made in the
  // save step after the quiz, so this starts the quiz (or, if she already built
  // one on this device while signed out, returns to its save step).
  const startEcosystemFlow = () => {
    authResumeRef.current = null;
    setAuthPrompt(null);
    setAskAynaOpen(false);
    setOverlay(null);
    if (lastQuizAnswers && !authUser) { setRevealFrom(AUTH_NO_RETURN.has(screen) ? 'ayna' : screen); setRevealAtEnd(true); setScreen('reveal'); return; }
    setIntakeMode('new');
    setEditingHealthProfile(false);
    setScreen('quiz');
  };
  const openProfile = () => { authResumeRef.current = null; setOverlay({ type: authUser ? 'profile' : 'profile-auth' }); };

  // Backend-only state used to keep mobile ecosystem writes consistent with
  // the same Supabase user_ecosystems rows used by the website.
  const ecosystemFlagsRef = useRef({ trackedProducts: {}, omittedProducts: {} });
  const pendingQuizEcosystemRef = useRef(null);
  // nav.onSeeMatches of the latest render: saves a quiz waiting on its last step.
  const commitPendingQuizRef = useRef(null);
  const { savedMap, isSaved, toggleSaved, clearLocal: clearLocalSaves } = useSavedProducts(authUser);
  // Guests save on this phone straight away (the same local store the website
  // uses); signing in later merges these into her account. One gentle nudge
  // per visit, never a wall in front of the save.
  const [saveNudge, setSaveNudge] = useState(false);
  // Signed out, Save first says what an account is for (team direction 22):
  // Continue signs in and finishes the save; she can keep it on this phone too.
  const [saveSheet, setSaveSheet] = useState(null);
  const finishSave = (product) => {
    toggleSaved(product);
    maybeAskForReview('saved_product');
    savedHaptic(); markPushMoment();
    // "Remind me later · Compare" next to what she saved (inline on its page).
    savePrompt.show(product);
  };
  const handleToggleSaved = (product) => {
    const adding = !savedMap[product?.id];
    if (adding && !authUser) { setSaveSheet(product); return; }
    if (adding) { finishSave(product); return; }
    toggleSaved(product);
    savePrompt.hide();
    toast('Removed from Saved', { label: 'Undo', onClick: () => finishSave(product) });
  };
  const openCompare = (product = null) => {
    if (product?.id) compareStore.add(product);
    compareStore.setSelecting(false);
    setOverlay({ type: 'compare' });
  };
  const openCompareRef = useRef(openCompare);
  openCompareRef.current = openCompare;
  useEffect(() => compareStore.setOpener(() => openCompareRef.current()), []);
  useEffect(() => {
    if (!saveNudge) return undefined;
    const t = setTimeout(() => setSaveNudge(false), 6000);
    return () => clearTimeout(t);
  }, [saveNudge]);
  useEffect(() => { if (authUser) Promise.resolve().then(() => setSaveNudge(false)); }, [authUser]);
  useEffect(() => { setSavedRemindersOwner(authUser?.id || null); }, [authUser?.id]);
  // A save she started signed out finishes once she is signed in.
  useEffect(() => {
    if (!authUser?.id || authLoading) return;
    const pending = takePendingSave();
    if (pending && !savedMap[pending.id]) Promise.resolve().then(() => finishSave(pending));
  }, [authUser?.id, authLoading]); // eslint-disable-line react-hooks/exhaustive-deps
  const [browseQuery, setBrowseQuery] = useState('');
  // Behavior signals for the matching engine (saved, "Not for me", in her
  // Ecosystem). Memoized: the engine caches profiles by this object.
  const baseMatchOpts = useMemo(
    () => behaviorFrom({ saved: savedMap, omitted: omittedProducts, inEcosystem: myProducts }),
    [savedMap, omittedProducts, myProducts]
  );
  const { theme, resolvedTheme, setThemeMode, themeChoice } = useThemeMode();
  const [personalized, setPersonalized] = usePersonalizedFeed(authUser?.id);
  // Push permission is asked in context: after her first save or add, never
  // on launch (iOS only for now). Registration only, nothing sends a push yet.
  const [askPush, setAskPush] = useState(() => { try { return localStorage.getItem('ayna_push_asked_v1') === '1'; } catch { return false; } });
  const markPushMoment = () => { if (askPush) return; try { localStorage.setItem('ayna_push_asked_v1', '1'); } catch { /* storage blocked */ } setAskPush(true); };
  usePushNotifications(authUser?.id, askPush);
  // Dec 16 (founder, after research): no popups at launch (Apple HIG Alerts: "Avoid showing an alert when your app
  // starts"; Privacy: ask "when people actually use an app feature"). Existing accounts get the analytics choice as
  // the dismissible ConsentBanner card below, and the notification ask at the contextual push moments
  // (markPushMoment: after a post, after her first Rundown). Nothing stacks and nothing blocks navigation.
  // Nov 25: Apple renewals and purchases made elsewhere reach ayna while the app is open.
  useEffect(() => { if (authUser?.id) listenForAppleTransactions(); }, [authUser?.id]);
  // Today's "Get your Daily Rundown each morning?" (after her first Rundown) is also a push moment.
  useEffect(() => {
    const ask = () => markPushMoment();
    window.addEventListener(PUSH_ASK_EVENT, ask);
    return () => window.removeEventListener(PUSH_ASK_EVENT, ask);
  });
  // Day plan on every device (founder brief Nov 15): on sign-in, then a few seconds after each change.
  // Offline or the table not switched on yet: it stays on the phone and tries again next time.
  useEffect(() => {
    const uid = authUser?.id;
    if (!uid) return undefined;
    let timer = 0;
    let live = true;
    const run = () => syncDayPlan({ userId: uid }).then((r) => { if (live && r.status === 'synced') syncPlanReminders().catch(() => {}); }).catch(() => {});
    run();
    const onChange = () => { window.clearTimeout(timer); timer = window.setTimeout(run, 2500); };
    window.addEventListener('ayna:meds-changed', onChange);
    return () => { live = false; window.clearTimeout(timer); window.removeEventListener('ayna:meds-changed', onChange); };
  }, [authUser?.id]);
  // Nov 3: the daily Rundown reminder lives on the phone (repeats every day at her time).
  // Keep it booked at launch (no permission prompt here), and a tap opens Today.
  useEffect(() => {
    syncRundownReminder({ ask: false }).catch(() => {});
    const offPlan = onPlanReminderTap(() => showRoutine());
    const offTrial = onTrialNoticeTap();
    // Nov 16 (founder: "do we need to log again here, it's in the calendar"): My health's "Log today" opens the one
    // log, Your month on Home, instead of a second check-in card.
    const openMonth = () => { setAskAynaOpen(false); setOverlay(null); setScreen('today'); setHomeView(homeRoot); window.setTimeout(() => window.dispatchEvent(new Event('ayna:open-month')), 250); };
    window.addEventListener('ayna:open-month-log', openMonth);
    // Nov 27 (founder: "if it says time for your medication it should take you to the part to log it"): every
    // reminder opens the exact place it talks about. Medicines and plan reminders open Routine (where she ticks them
    // off, onPlanReminderTap); the rundown reminder opens the rundown itself; "How was today?" opens the log;
    // "new picks" opens her products; a product reminder opens Routine.
    const openRundown = () => { setAskAynaOpen(false); setOverlay(null); setScreen('today'); setHomeView(homeRoot); window.setTimeout(() => window.dispatchEvent(new Event('ayna:rundown-start')), 700); };
    const offRundown = onRundownReminderTap(openRundown);
    let offOther = () => {};
    import('../utils/localNotifications.js').then(({ LocalNotifications }) => {
      let h; try { h = LocalNotifications.addListener('localNotificationActionPerformed', (a) => {
        const ex = a?.notification?.extra || {};
        if (ex.rundown || ex.route === 'pro') return; // handled above
        if (ex.open === 'log') openMonth();
        else if (ex.open === 'rundown') openRundown();
        else if (ex.open === 'products') { setAskAynaOpen(false); setOverlay(null); openMyProducts(); }
        else if (ex.productId) showRoutine();
      }); } catch { return; } // web: no local notifications
      Promise.resolve(h).catch(() => {});
      offOther = () => { Promise.resolve(h).then((x) => x?.remove?.()).catch(() => {}); };
    }).catch(() => {});
    return () => { offPlan(); offTrial(); offRundown(); offOther(); window.removeEventListener('ayna:open-month-log', openMonth); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // A tapped notification opens Today, or the product a recall alert is about.
  usePushRoutes((route) => {
    setAskAynaOpen(false);
    if (route.screen === 'today') { setOverlay(null); setScreen('today'); return; }
    // Nov 16: community pushes open her Community updates (who followed, replied, sent a friend request).
    if (route.screen === 'saved') { setOverlay(null); setScreen('saved'); return; }
    if (route.screen === 'community-post') { setOverlay(null); setCommunitySeed({ postId: route.postId, token: Date.now() }); setScreen('community'); return; }
    if (route.screen === 'community') { setOverlay(null); setCommunitySeed(null); setScreen('community'); setTimeout(() => { try { window.dispatchEvent(new CustomEvent(route.tab === 'announcements' ? 'ayna:open-community-announcements' : 'ayna:open-community-notifications')); } catch { /* old browser */ } }, 350); return; }
    if (route.screen === 'product') {
      const item = getProductById(route.productId) || ALL_PRODUCTS.find((p) => String(p.id) === route.productId);
      if (item) setOverlay({ type: 'product', item: hydrateCatalogProduct(item) });
    }
  });
  const { textSizeIndex, setTextSizeIndex, textScale } = useTextSize();
  // Dec 15: the App Store event's deep link (co.aynahealth.app://free-product) opens the free product sheet.
  const [freeLinkOpen, setFreeLinkOpen] = useState(false);
  const [askAynaOpen, setAskAynaOpen] = useState(() => !!(import.meta.env.DEV && new URLSearchParams(window.location.search).get('ask')));
  useEffect(() => {
    try {
      if (askAynaOpen && !askHistRef.current) { askHistRef.current = true; window.history.pushState({ ...(window.history.state || {}), aynaAsk: 1 }, ''); }
      else if (!askAynaOpen && askHistRef.current) {
        askHistRef.current = false;
        // Closed with its own button: take back the step it added, unless she already moved on.
        if (window.history.state?.aynaAsk) { skipPopRef.current = true; window.history.back(); }
      }
    } catch { /* history unavailable */ }
  }, [askAynaOpen]);
  const [askAynaHistoryState, setAskAynaHistoryState] = useState({ userId: null, messages: [] });
  const [askSeed, setAskSeed] = useState(null);
  // The end-of-rundown questions, as the chat's starters for this session (founder, Oct 24 20:12).
  const [askStarters, setAskStarters] = useState([]);
  // Text for the chat box from a Siri / Shortcuts link (co.aynahealth.app://ask?q=...).
  const [askDraft, setAskDraft] = useState(null);
  // The quick product sheet over the Rundown or the chat (ProductSheet.jsx).
  const [sheetProduct, setSheetProduct] = useState(null);
  const askAynaHistory = askAynaHistoryState.userId === authUser?.id ? askAynaHistoryState.messages : [];
  const setAskAynaHistory = (messages) => setAskAynaHistoryState({ userId: authUser?.id, messages });
  // App-wide gate for Preferences > AI & Personalization > "Personalize with
  // my data", real, account-scoped (notification_preferences table), loaded
  // once on sign-in below. Defaults true (matches the DB column default) so
  // a signed-out or not-yet-loaded user keeps today's behavior.
  const [personalizeWithData, setPersonalizeWithData] = useState(true);
  // Distinguishes "Finish your profile" (resume with prior answers, jump to
  // the first thing left blank) from every other way into the quiz screen
  // (start quiz, retake, update health), which all start fresh on purpose.
  const [editingHealthProfile, setEditingHealthProfile] = useState(false);
  // Back from Wrapped reopens the quiz on its LAST step with every answer in
  // place (via the same draft the quiz already resumes from), and back from
  // the sign-up screen that follows Wrapped lands on Wrapped's last slide.
  const [resumeQuizDraft, setResumeQuizDraft] = useState(false);
  // "Make my matches more personal" opens the quiz at her next optional question.
  const [intakeAtOptional, setIntakeAtOptional] = useState(false);
  // "Update life stages" (Ecosystem): the quiz opens on the life stage question.
  const [intakeAtStep, setIntakeAtStep] = useState('');
  const [revealAtEnd, setRevealAtEnd] = useState(false);
  // Where a replayed story was opened from: leaving it goes back there
  // (team direction 35), never into setup. Null for the first-run story.
  const [revealFrom, setRevealFrom] = useState(null);
  const lastIntakeModeRef = useRef('new');
  // "Get matched" on a product page: after the quiz, land back on that product with her match.
  const returnProductRef = useRef(null);
  useEffect(() => {
    if (screen !== 'eco' || !returnProductRef.current) return;
    const item = returnProductRef.current;
    returnProductRef.current = null;
    Promise.resolve().then(() => setOverlay({ type: 'product', item }));
  }, [screen]);
  useEffect(() => {
    // Back in the quiz: her answers live in the quiz draft again until she finishes.
    // (Not for the reveal's optional questions: those add to the answers she just gave.)
    if (screen === 'quiz' && session.pendingQuiz && intakeFlow !== 'more') updateSession({ pendingQuiz: null });
  }, [screen, session.pendingQuiz, updateSession, intakeFlow]);
  useEffect(() => {
    try {
      if (['connect', 'plan', 'ready'].includes(screen)) sessionStorage.setItem(QUIZ_STEP_KEY, screen);
      else if (['quiz', 'building', 'reveal', 'eco', 'ecointro', 'browse'].includes(screen)) sessionStorage.removeItem(QUIZ_STEP_KEY);
    } catch { /* storage blocked */ }
  }, [screen]);
  useEffect(() => {
    if (screen !== 'quiz' && resumeQuizDraft) Promise.resolve().then(() => setResumeQuizDraft(false));
  }, [screen, resumeQuizDraft]);
  useEffect(() => {
    if (screen !== 'quiz' && intakeAtOptional) Promise.resolve().then(() => setIntakeAtOptional(false));
    if (screen !== 'quiz' && intakeAtStep) Promise.resolve().then(() => setIntakeAtStep(''));
  }, [screen, intakeAtOptional, intakeAtStep]);
  const resumeQuizAtLastStep = () => {
    // From the quiz-end steps, go back into the answers she just gave (not yet saved).
    const fromPending = Boolean(session.pendingQuiz?.answers);
    const snapshot = (fromPending ? session.pendingQuiz.answers : lastQuizAnswers)?.fullHealthIntake || null;
    if (fromPending) lastIntakeModeRef.current = session.pendingQuiz.mode || 'new';
    let resumed = false;
    if (snapshot) {
      try {
        const intake = reconstructIntakeFromSnapshot(snapshot);
        const steps = getIntakeSteps(intake);
        // Only the required minimum done: back to the checkpoint (results or "more personal").
        const didMore = steps.some((s) => !s.required && isStepAnswered(s.id, intake));
        const stepId = didMore ? steps[steps.length - 1]?.id : 'checkpoint';
        if (stepId) {
          localStorage.setItem(INTAKE_DRAFT_KEY, JSON.stringify({ version: 1, intake, stepId }));
          resumed = true;
        }
      } catch { /* storage unavailable: fall back to the saved profile */ }
    }
    setIntakeMode(lastIntakeModeRef.current);
    setResumeQuizDraft(resumed);
    setEditingHealthProfile(!resumed);
    setScreen('quiz');
  };
  // Falls back to the real Supabase identity whenever the locally-cached
  // session name is empty, covers a returning user whose device never
  // captured a name (e.g. signed in with Google before this fallback
  // chain existed), without needing a one-time migration.
  const resolvedName = userName || displayNameFromUser(authUser);
  const myAvatarUrl = useMyAvatarUrl(authUser?.id);

  // Load the signed-in user's existing website ecosystem into mobile.
  // Mobile still keeps its local session cache for instant rendering, but
  // Supabase is the shared cross-device source when a real user is signed in.
  useEffect(() => {
    if (!authUser?.id) return undefined;

    const supabase = getSupabaseClient();
    if (!supabase) return undefined;

    const userId = authUser.id;
    const firstName = displayNameFromUser(authUser);
    let cancelled = false;

    (async () => {
      // Mobile onboarding builds recommendations before sign-in. If that just
      // happened in this app session, save those recommendations for this
      // newly authenticated user before loading the canonical merged state.
      const pending = pendingQuizEcosystemRef.current || (session.pendingIntakeSync ? storedProducts : null);
      // A finished quiz still on its last step (signed in before "See my matches"):
      // her answers reach her account now, so a closed app can't lose them.
      const waiting = session.pendingQuiz?.mode === 'new' ? session.pendingQuiz.answers : null;
      if (waiting?.fullHealthIntake) await saveHealthIntakeForCurrentUser(waiting.fullHealthIntake).catch(() => null);
      if (session.pendingIntakeSync && lastQuizAnswers?.fullHealthIntake) {
        // A completed anonymous intake must travel with its picks through
        // OAuth redirects, including the recommendation-count preference.
        await saveHealthIntakeForCurrentUser(lastQuizAnswers.fullHealthIntake);
      }
      if (Array.isArray(pending) && pending.length > 0) {
        await upsertProductsBatch(supabase, userId, pending, {
          inEcosystem: true,
          isTracked: false,
          isOmitted: false,
        });

        if (cancelled) return;
        pendingQuizEcosystemRef.current = null;
      }

      // Loaded alongside the ecosystem itself, a synced ecosystem with no
      // synced intake behind it left `lastQuizAnswers` empty on any device
      // that didn't complete the intake locally, which silently disabled
      // every profile-gated feature (the Products/Reads "For You" toggles
      // in particular) even for a user with a complete, real profile.
      const [ecosystem, rawIntake, notificationPrefs] = await Promise.all([
        loadEcosystemForUser(supabase, userId),
        loadHealthIntakeForCurrentUser(),
        fetchNotificationPreferences().catch(() => null),
      ]);
      if (cancelled) return;

      if (typeof notificationPrefs?.personalizeWithDataEnabled === 'boolean') {
        setPersonalizeWithData(notificationPrefs.personalizeWithDataEnabled);
      }
      if (Number.isInteger(notificationPrefs?.textSizeIndex)) {
        setTextSizeIndex(notificationPrefs.textSizeIndex);
      }

      ecosystemFlagsRef.current = {
        trackedProducts: ecosystem?.trackedProducts || {},
        omittedProducts: ecosystem?.omittedProducts || {},
      };
      const remoteOmitted = Object.fromEntries(Object.keys(ecosystem?.omittedProducts || {}).map((id) => [id, true]));

      const remoteProducts = Object.values(ecosystem?.myProducts || {}).map((product) => {
        const area = resolveEcosystemProductArea(product, REAL_ECOSYSTEM_AREAS);
        return {
          ...product,
          areaKey: product.areaKey || area?.key || null,
        };
      });

      const restoredQuizAnswers = rawIntake ? mapIntakeToLegacyQuizProfile(rawIntake) : null;

      updateSession((prev) => {
        // Matches saved from a quiz finished just before sign-in may not be in
        // this read yet (their write races it): keep them.
        const remoteIds = new Set(remoteProducts.map((p) => p.id));
        const keepLocal = waiting ? (prev.myProducts || []).filter((p) => p?.id && !remoteIds.has(p.id)) : [];
        const merged = [...remoteProducts, ...keepLocal];
        return {
        userName: firstName || prev.userName,
        myProducts: merged,
        omittedProducts: { ...(prev.omittedProducts || {}), ...remoteOmitted },
        removedProducts: { ...(prev.removedProducts || {}), ...(ecosystem?.removedProducts || {}) },
        hasEcosystem: merged.length > 0,
        pendingIntakeSync: false,
        // Don't clobber a completion that just happened locally this same
        // session (e.g. mobile onboarding right before sign-in) with
        // possibly-older server data.
        // Nov 16: a failed or offline load (no answer from the server) keeps the answers she has on this
        // phone; only the server saying "no intake" (or a reset) clears them.
        lastQuizAnswers: restoredQuizAnswers || (Array.isArray(pending) || waiting || !intakeLoadConfirmed() ? prev.lastQuizAnswers : null),
        };
      });

      // Mid quiz-end steps: stay there so her new answers get applied.
      // Never pull her out of the first-run steps (her Wrapped right after sign-up, Nov 10:
      // the saved matches loading back sent her to Home and skipped it).
      // Nov 12 run-through (Eliz: the app "kicks you back" after sitting idle): her account reloading (a token
      // refresh after the phone wakes) no longer pulls her off the tab she is on; only the landing hands over to Home.
      if (remoteProducts.length > 0 && !session.pendingQuiz && !FIRST_RUN_SCREENS.has(screenNowRef.current) && !RESUME_SCREENS.has(screenNowRef.current)) setScreen('ayna');
      setLoadedAccountId(userId);
    })().catch((error) => {
      console.warn('[Ayna] mobile ecosystem sync failed:', error);
      if (!cancelled) setLoadedAccountId(userId);
    });

    return () => {
      cancelled = true;
    };
    // The current intake is captured on account transition. Including the
    // session here would restart hydration after every local product edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser, updateSession, setTextSizeIndex]);

  // Same loadProductCatalog() call Discovery.jsx makes, a live source
  // ('api'/'cache') means the bundle no longer has the full catalog, so
  // its 'discovered'-only items get folded into Browse too; a 'bundled'
  // fallback (API unavailable) contributes nothing, since the bundle
  // already has everything BROWSE_PRODUCTS needs in that case.
  const [discoveredProducts, setDiscoveredProducts] = useState([]);
  useEffect(() => {
    let cancelled = false;
    loadProductCatalog().then(({ source }) => {
      if (cancelled || source === 'bundled') return;
      // ALL_PRODUCTS now includes the live rows used by personalization.
      setDiscoveredProducts([]);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);
  const browseProducts = buildBrowseProducts(discoveredProducts);

  // Never paint an empty dashboard for a signed-out visitor, not even for the
  // one frame before the effect above moves her back to the landing.
  const emptyHome = showsEmptyHome({ screen, view: homeView, variant: homeVariant, signedIn: Boolean(authUser), hasProfile: Boolean(hasEcosystem || lastQuizAnswers), pendingQuiz: Boolean(session.pendingQuiz) });
  const Screen = emptyHome ? LandingScreen : screen === 'ayna' && chatFirst ? AynaHomeChatScreen : SCREENS[screen] || LandingScreen;

  // BrowseScreen/EcosystemScreen/EcosystemIntroScreen all default this to
  // the literal letter 'A' when it's not passed, that default was always
  // being used, since nothing here ever passed the signed-in user's real
  // initial down to them.
  const headerInitial = (resolvedName || '').trim().charAt(0).toUpperCase() || 'A';

  const topAreaLabels = [...new Set(myProducts.map((p) => p.areaKey).filter(Boolean))]
    .map((key) => AREA_LABELS.find((a) => a.key === key)?.label)
    .filter(Boolean)
    .slice(0, 3);
  // Save sheet: her picked needs (QA3 M11), from her latest answers.
  const saveAreaLabels = useMemo(() => needAreaLabels(lastQuizAnswers || session.pendingQuiz?.answers || null, getSelectedNeeds), [lastQuizAnswers, session.pendingQuiz]);
  const goalCount = lastQuizAnswers?.frustrations?.length || 0;
  // "Personalize with my data" (Preferences > AI & Personalization), off
  // suppresses ambient personalization (match %, the For You toggles, Ask
  // Ayna's profile context, safety-alert swaps) everywhere quizAnswers would
  // otherwise be read, without touching the real stored answers themselves
  // (still saved, still shown when editing your own profile).
  const effectiveQuizAnswers = personalizeWithData ? lastQuizAnswers : null;
  // Connected health data (You -> Health data) can strengthen needs she chose,
  // only while personalization is on, and only from sources whose terms allow
  // it (src/health/policy.js). Personal matching only: Browse ranking and
  // partner placement never read it.
  const selectedNeedIds = useMemo(() => {
    try { return effectiveQuizAnswers ? getSelectedNeeds(effectiveQuizAnswers).map((n) => n.id) : []; } catch { return []; }
  }, [effectiveQuizAnswers]);
  const health = useHealthData(authUser?.id || null, selectedNeedIds);
  // b) A new app connected (Oura, WHOOP, Apple Health...): say so, with picks that fit her.
  useEffect(() => {
    const n = health.connected.length;
    const prev = suggestRef.current.connected;
    if (health.status !== 'ready') { if (health.status === 'idle') suggestRef.current.connected = null; return; }
    suggestRef.current.connected = n;
    if (prev == null || n <= prev) return;
    const name = health.connected[n - 1]?.name || health.connected[n - 1]?.label || 'Your app';
    const picks = suggestedEcosystemProductsRef.current.slice(0, 3);
    popSuggest({ kicker: 'Connected', title: `${name} is connected`, sub: 'ayna now uses it for your charts, your Daily Rundown and your matches. Picks that fit you:', products: picks });
  }, [health.connected.length, health.status]); // eslint-disable-line react-hooks/exhaustive-deps
  const guideRecap = useMemo(() => {
    if (!authUser?.id || !personalizeWithData) return '';
    const sections = health.insights?.sections || [];
    const ready = sections.filter((section) => section.status === 'ready');
    const today = localToday();
    const week = buildDashboard(health.insightRows || [], { days: 30, today });
    const estimate = sections.find((section) => section.id === 'cycle')?.estimate || null;
    const explained = explainWeek(health.insightRows || [], { today, cycle: week.cycle?.cycleDay ? week.cycle : null, estimate, hormonalBC: usesHormonalBC(effectiveQuizAnswers), max: 2 });
    return explained.insights.length ? explained.insights.map((insight) => insight.text).join(' ') : weekSummary(ready) || '';
  }, [authUser?.id, personalizeWithData, health.insights, health.insightRows, effectiveQuizAnswers]);
  const guideSources = personalizeWithData ? [...new Set((health.insights?.sections || []).filter((section) => section.status === 'ready').flatMap((section) => section.sources || []))].map((source) => SOURCE_NAMES[source] || source).join(', ') : '';
  const guideRecapExportable = !(health.insights?.sections || []).some((section) => section.status === 'ready' && (section.sources || []).some((source) => LIVE_ONLY_SOURCES.includes(source)));
  // The recap may go to Ask ayna only with her opt-in, and never when any of it
  // came from Oura or WHOOP (their terms; src/health/policy.js).
  const askHealthPref = useAskHealthPref(authUser?.id || null);
  const guideRecapAskable = askHealthPref.on && !(health.insights?.sections || []).some((section) => section.status === 'ready' && (section.sources || []).some((source) => NEVER_TO_LLM.has(source)));
  // Her own switch for health data in matches (Preferences and Health data), shared with the website.
  const healthInMatches = useHealthMatchPref(authUser?.id || null).on;
  const healthDataOn = personalizeWithData && healthInMatches;
  const healthContext = healthDataOn ? health.matchContext : null;
  // Apple Health Records she saved on this phone: allergies and medicines for
  // safety, conditions as context. Never sent anywhere.
  const healthRecords = personalizeWithData ? health.records : null;
  // What she reported trying (routine check-ins and tries, src/health/outcomes.js).
  // Only recorded outcomes count; "Worse" and "Side effect" move that product down.
  const routineOutcomesForUser = authUser?.id ? session.routineOutcomesByUser?.[authUser.id] : null;
  const outcomeHistory = useMemo(() => {
    if (!authUser?.id) return null;
    const history = outcomesToProductHistory([...fromRoutineOutcomes(routineOutcomesForUser || {}, ALL_PRODUCTS), ...readTries()], ALL_PRODUCTS);
    return history.length ? history : null;
  }, [authUser?.id, routineOutcomesForUser]);
  const matchOpts = useMemo(() => {
    if (!healthContext && !healthRecords && !outcomeHistory) return baseMatchOpts;
    return { ...baseMatchOpts, ...(healthContext ? { healthContext } : {}), ...(healthRecords ? { healthRecords } : {}), ...(outcomeHistory ? { outcomeHistory } : {}) };
  }, [baseMatchOpts, healthContext, healthRecords, outcomeHistory]);
  const suggestedEcosystemProducts = useMemo(() => {
    if (!effectiveQuizAnswers) return [];
    // Only what she added herself is left out (utils/forYouPicks.js).
    return forYouPicks(seedEcosystemFromAnswers(effectiveQuizAnswers, matchOpts), myProducts, 6);
  }, [effectiveQuizAnswers, myProducts, matchOpts]);

  // Founder, Nov 11: "when you update your quiz, connect your Oura or log something, it pops up with
  // product suggestions and other suggestions, not just do nothing". One pop-up (UpdatePop, 'suggest'
  // mode): her matched products she doesn't have yet, with Add to routine; never more than once per
  // event, never during onboarding or while another sheet is open.
  const suggestRef = useRef({ quiz: null, connected: null });
  const popSuggest = (update) => { if (!update?.products?.length && !update?.tips?.length) return; setUpdatePop({ mode: 'suggest', ...update }); };
  // a) Her answers changed (founder brief Nov 15: three levels of feedback, from the real before/after).
  //    Only after something she did (an answer, a quiz update, a check-in, an undo), never because an
  //    account loaded. Both snapshots use the same engine and options, so only her change shows.
  //    0-1: a toast; 2: the pop-up; 3: the full-screen recap. Every change goes to "What's changed".
  const changeArmRef = useRef(null);
  const armChange = (source) => { changeArmRef.current = { source, at: Date.now() }; };
  const committedRef = useRef({ owner: undefined, answers: null });
  const [recap, setRecap] = useState(null);
  const [changesOpen, setChangesOpen] = useState(false);
  const answersKey = (a) => { try { return JSON.stringify(a?.fullHealthIntake || a || null); } catch { return ''; } };
  const snapshotFor = (answers) => {
    if (!answers) return snapshotOf({});
    let needs = [];
    try { needs = getSelectedNeeds(answers).map((n) => ({ id: n.id, label: n.phrase || n.label })); } catch { /* none */ }
    const matches = seedEcosystemFromAnswers(answers, matchOpts).slice(0, 8).map((p) => {
      let percent = null;
      try { const d = getProductMatchDetailsForProduct(p, answers, null, matchOpts); if (d?.matchStatus === 'scored') percent = shownMatchPercent(d.percent); } catch { /* unscored */ }
      return { ...p, percent };
    });
    return snapshotOf({ needs, matches });
  };
  useEffect(() => {
    const owner = authUser?.id || null;
    const ref = committedRef.current;
    const answers = lastQuizAnswers;
    const arm = changeArmRef.current && Date.now() - changeArmRef.current.at < 15 * 60000 ? changeArmRef.current : null;
    if (ref.owner !== owner || !ref.answers || !answers || !arm) { committedRef.current = { owner, answers }; return undefined; }
    if (answersKey(ref.answers) === answersKey(answers)) return undefined;
    const before = ref.answers;
    // Honest state while it works (founder brief Nov 15): saved, now updating; the result follows.
    if (arm.source !== 'undo') toast('Saved. Updating your matches…');
    // Wait a beat: a failed save rolls back, and then nothing changed.
    const t = window.setTimeout(() => {
      committedRef.current = { owner, answers };
      changeArmRef.current = null;
      const sb = snapshotFor(before);
      const sa = snapshotFor(answers);
      let profile = [];
      try { profile = profileChanges(reconstructIntakeFromSnapshot(before.fullHealthIntake || before), reconstructIntakeFromSnapshot(answers.fullHealthIntake || answers)); } catch { /* answers in an old shape */ }
      const needsAdded = sa.needs.filter((n) => !sb.needs.some((m) => m.id === n.id));
      let goal = null;
      try { goal = goalSuggestion(needsAdded, GOAL_PRESETS, readMyGoals()); } catch { /* goals unavailable */ }
      const d = diffPersonalization(sb, sa, { source: arm.source === 'undo' ? 'answer' : arm.source, profile, goal });
      if (arm.source === 'undo') { toast('Change undone. Your matches are back to before.'); return; }
      addChange(d);
      const products = [...(d.newTop ? [d.newTop] : []), ...d.matchesAdded.filter((p) => p.id !== d.newTop?.id)].map((p) => getProductById(p.id)).filter(Boolean);
      const undo = () => handleUpdateIntake(before.fullHealthIntake || before, { source: 'undo' });
      if (d.level === 3) { setRecap({ diff: d, undo }); return; }
      if (d.level === 2 && products.length) {
        const lines = diffLines(d);
        setUpdatePop({ mode: 'suggest', kicker: 'Your matches changed', title: lines[0], sub: lines.slice(1).join('. ') || 'From what you just told ayna. Tap one to see why it fits.', products: products.slice(0, 3), undo });
        return;
      }
      // A small change: the toast offers Undo (her answers, back to before); What's changed lives in Manage.
      toast(toastFor(d), d.level >= 1 ? { label: 'Undo', onClick: undo } : null);
    }, 700);
    return () => window.clearTimeout(t);
  }, [lastQuizAnswers, authUser?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // c) She logged something that brings a topic (low energy, pain...): what may help, and products for it.
  useEffect(() => {
    const onChange = (e) => {
      const day = e?.detail?.day;
      if (!day || day !== localToday()) return;
      let entry = null;
      try { entry = readLog()[day] || null; } catch { return; }
      const help = todayHelp(entry, {});
      const h = help.find((x) => x.id !== 'steady');
      if (!h) return;
      const key = `ayna_pop_topic_${day}_${h.id}`;
      try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch { /* blocked */ }
      setTimeout(() => popSuggest({ kicker: 'From what you logged', title: h.title, sub: h.tips[0], tips: h.tips.slice(1, 3), source: h.sources?.[0] || null, goal: h.goal || null, goalLabel: h.goalLabel || '', shop: h.shop || null, products: productsForTopic(h.id, suggestedEcosystemProductsRef.current) }), 450);
    };
    window.addEventListener(LOG_CHANGED_EVENT, onChange);
    return () => window.removeEventListener(LOG_CHANGED_EVENT, onChange);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const suggestedEcosystemProductsRef = useRef([]);
  suggestedEcosystemProductsRef.current = suggestedEcosystemProducts;

  // End of the quiz (connect -> plan -> matches): her new answers wait in
  // session.pendingQuiz until she taps "See my matches". Health data is read
  // against the goals she just chose, so it can strengthen them, never add one.
  const pendingQuiz = session.pendingQuiz || null;
  const pendingAnswers = pendingQuiz?.answers || null;
  const pendingNeedIds = useMemo(() => {
    try { return pendingAnswers ? getSelectedNeeds(pendingAnswers).map((n) => n.id) : []; } catch { return []; }
  }, [pendingAnswers]);
  const planHealthContext = useMemo(
    () => (healthDataOn && health.matchSignals?.length ? healthMatchContext(health.matchSignals, pendingNeedIds) : null),
    [healthDataOn, health.matchSignals, pendingNeedIds],
  );
  // Same behavior inputs the quiz always seeded with ("Not for me" only), plus health context.
  const planBaseOpts = useMemo(() => behaviorFrom({ omitted: omittedProducts }), [omittedProducts]);
  const planMatchOpts = useMemo(() => ({
    ...planBaseOpts,
    ...(planHealthContext ? { healthContext: planHealthContext } : {}),
    ...(healthRecords ? { healthRecords } : {}),
    ...(outcomeHistory ? { outcomeHistory } : {}),
  }), [planBaseOpts, planHealthContext, healthRecords, outcomeHistory]);
  const planSeeded = useMemo(() => {
    if (!pendingAnswers || !['connect', 'plan', 'ready'].includes(screen)) return [];
    try { return notRemoved(seedEcosystemFromAnswers(pendingAnswers, planMatchOpts)); } catch { return []; }
  }, [pendingAnswers, planMatchOpts, screen, notRemoved]);
  const planProducts = useMemo(() => {
    const existing = pendingQuiz?.mode === 'add' ? myProducts : [];
    const ids = new Set(existing.map((p) => p.id));
    return [...existing, ...planSeeded.filter((p) => !ids.has(p.id))];
  }, [pendingQuiz?.mode, myProducts, planSeeded]);
  const healthInsightsForPlan = personalizeWithData && authUser ? health.insights : null;

  // Only true right after a mobile-initiated Google sign-in completes, the
  // full-page OAuth redirect leaves this app entirely and comes back on
  // /auth/callback (rendered by desktop's App.jsx, since main.jsx picks
  // App vs MobileApp purely by URL path), which sends it on to
  // /mobile-preview per this same flag (see useSupabaseAuth.js). Checked
  // once per real sign-in event, not on every ordinary reopen with an old
  // session, a returning user's local device has no synced ecosystem data
  // to show, so forcing them into 'eco' on every mount would just be empty.
  const [signinProfileStep, setSigninProfileStep] = useState(false);
  const afterProfileRef = useRef(null);
  useEffect(() => {
    if (!authUser) return;
    let justSignedInViaOAuth = false;
    try { justSignedInViaOAuth = localStorage.getItem(MOBILE_OAUTH_PENDING_KEY) === '1'; } catch { /* private mode */ }
    if (!justSignedInViaOAuth) return;
    try { localStorage.removeItem(MOBILE_OAUTH_PENDING_KEY); } catch { /* private mode */ }
    const firstName = displayNameFromUser(authUser);
    // Deferred a tick so the state updates run from a callback rather than
    // directly in the effect body, same one-time transition, just shaped
    // the way react-hooks/set-state-in-effect expects it.
    Promise.resolve().then(async () => {
      updateSession((prev) => ({ userName: firstName || prev.userName }));
      // Dec 14 (Ameera: "make the username part of the sign-in at the beginning"): a Google/Apple account
      // with no username gets the photo + username step right here on the sign-in screen, then goes on,
      // instead of a popup later. Email sign-ups already had it (check-email -> profile).
      const go = () => {
        if (session.pendingQuiz?.answers && authReturnScreenRef.current === 'connect') { setScreen('connect'); return; }
        if (session.pendingQuiz?.answers && commitPendingQuizRef.current) { commitPendingQuizRef.current(); return; }
        setScreen('ayna');
      };
      let needsName = false;
      try { const p = await getMyCommunityProfile(getSupabaseClient(), authUser.id); needsName = !p?.username; } catch { needsName = false; }
      if (needsName) { afterProfileRef.current = go; setSigninProfileStep(true); setScreen('signin'); return; }
      // Focus group, Nov 9: quiz > connect > "Save my matches" > Google dropped her
      // on Home with the quiz never saved, and "Finish my quiz" started over at
      // "How old are you?". A quiz waiting on its last step is saved now and her
      // matches open, the same as tapping "See my matches".
      // Came to sign in from "Link your wearables": back to linking them, quiz kept (founder, Nov 9).
      go();
    });
  }, [authUser]); // eslint-disable-line react-hooks/exhaustive-deps

  // Real Supabase sign-out, on top of the existing local reset, the app's
  // own ecosystem/quiz data (useEcosystemSession) still lives on-device
  // only, so it's cleared the same way it always was; identity is what's
  // newly real here.
  // Brand-new empty account from a Google/Apple sign-in (not the save step):
  // offer the quiz first, once her saved data has loaded (oauthNewAccount.js).
  const [newAccountStart, setNewAccountStart] = useState(false);
  useEffect(() => {
    if (!authUser?.id || loadedAccountId !== authUser.id) return;
    const offer = shouldOfferEcosystemStart({ user: authUser, source: takeOAuthSource(), hasIntake: Boolean(lastQuizAnswers || session.pendingQuiz), productCount: myProducts.length });
    if (offer) Promise.resolve().then(() => setNewAccountStart(true));
  }, [loadedAccountId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSignOut = () => {
    setOverlay(null);
    setAskAynaOpen(false);
    setAskAynaHistory([]);
    setAskStarters([]);
    setSheetProduct(null);
    pendingQuizEcosystemRef.current = null;
    resetSession();
    if (authUser) clearLocalSaves();
    // Her medications and plan are in her account; they leave this phone when she signs out.
    if (forgetPlanOnSignOut()) syncPlanReminders().catch(() => {});
    signOutSupabase();
    setScreen('landing');
  };

  // "Add to routine" from a product detail overlay, was previously wired
  // to nothing (ProductDetailScreen called onAddToEcosystem, but MobileApp
  // never passed it), so the button did nothing at all.
  const ecoNudgeShownRef = useRef(false);
  // Home › Routine: close what's open, go Home, switch to the Routine view.
  function showRoutine() {
    setAskAynaOpen(false); setOverlay(null); setScreen('today'); setHomeView(homeRoot);
    window.setTimeout(() => window.dispatchEvent(new Event(SHOW_ROUTINE_EVENT)), 250);
  }

  const handleAddToEcosystem = (product) => {
    if (!product?.id) return;

    const alreadyAdded = myProducts.some((entry) => entry.id === product.id);
    if (alreadyAdded) {
      updateSession((prev) => ({
        myProducts: prev.myProducts.filter((entry) => entry.id !== product.id),
        hasEcosystem: prev.myProducts.some((entry) => entry.id !== product.id),
        removedProducts: { ...(prev.removedProducts || {}), [product.id]: Date.now() },
      }));
      const supabase = getSupabaseClient();
      if (authUser && supabase) {
        const removeFlags = { inEcosystem: false, isTracked: false, isOmitted: !!ecosystemFlagsRef.current.omittedProducts?.[product.id], removedByUser: true };
        { const once = () => upsertProductState(supabase, authUser.id, product, removeFlags).then((r) => { if (batchFailed(r)) throw new Error('not_synced'); return r; }); trackSave(once(), 'your routine', once); }
        delete ecosystemFlagsRef.current.trackedProducts[product.id];
      }
      noteRoutineRemove(product.id);
      toast(REMOVED_FROM_ROUTINE, { label: 'Undo', onClick: () => addToEcosystemRef.current?.(product) });
      return;
    }
    // Follow-ups at day 7 and cycle 3, and a review ask after 3 cycles (routineFollowUps.js).
    noteRoutineAdd(product);

    trackApp('product_added', { productId: product.id, category: product.category, type: product.type });
    const area = resolveEcosystemProductArea(product, REAL_ECOSYSTEM_AREAS);
    const ecosystemProduct = {
      ...product,
      areaKey: product.areaKey || area?.key || null,
      // She added it herself, so it is hers even if ayna suggested it first.
      intakeGenerated: false,
      userAdded: true,
    };

    addedHaptic();
    markPushMoment();
    updateSession((prev) => ({
      myProducts: prev.myProducts.some((p) => p.id === ecosystemProduct.id)
        ? prev.myProducts
        : [...prev.myProducts, ecosystemProduct],
      hasEcosystem: true,
      removedProducts: (() => { const r = { ...(prev.removedProducts || {}) }; delete r[ecosystemProduct.id]; return r; })(),
      // Signed out: kept on this phone (same as guest saves) and flagged so
      // the account load on sign-in uploads it instead of replacing it.
      ...(authUser ? {} : { pendingIntakeSync: true }),
    }));
    if (!authUser && !ecoNudgeShownRef.current) {
      ecoNudgeShownRef.current = true;
      setSaveNudge('eco');
    } else {
      // Nov 16 (founder): "Added to your routine" with a way to see it.
      toast(addedToRoutineText(), { label: 'See it', onClick: () => showRoutine() });
    }

    const supabase = getSupabaseClient();
    if (authUser && supabase) {
      const addFlags = { inEcosystem: true, isTracked: true, isOmitted: !!ecosystemFlagsRef.current.omittedProducts?.[ecosystemProduct.id] };
      { const once = () => upsertProductState(supabase, authUser.id, ecosystemProduct, addFlags).then((r) => { if (batchFailed(r)) throw new Error('not_synced'); return r; }); trackSave(once(), 'your routine', once); }

      ecosystemFlagsRef.current.trackedProducts[ecosystemProduct.id] = ecosystemProduct;
    }
  };

  // Answers saved in the background: a failure says so (founder brief Nov 15), signed-out is fine.
  const saveIntakeTracked = (intake) => {
    const once = () => saveHealthIntakeForCurrentUser(intake).then((r) => { if (intakeFailed(r)) throw new Error(r.reason || 'save_failed'); return r; });
    return trackSave(once(), 'your answers', once);
  };

  // One quiz answer changed in place (You > Your blend). Same save path as the
  // quiz; matches re-rank from the new answers. Rolls back if nothing saved.
  const handleUpdateIntake = async (rawIntake, { source = 'answer' } = {}) => {
    if (!rawIntake) return false;
    const previous = lastQuizAnswers;
    // Only the answers she changed get a new time (src/matching/factFreshness.js).
    const nextIntake = stampFactUpdates(rawIntake, previous?.fullHealthIntake || previous || null);
    armChange(source);
    updateSession({ lastQuizAnswers: mapIntakeToLegacyQuizProfile(nextIntake) });
    try {
      const r = await saveHealthIntakeForCurrentUser(nextIntake);
      if (r?.saved || r?.localSaved) return true;
    } catch { /* rolled back below */ }
    // Honest state (founder brief Nov 15): say it failed and that nothing changed, with a retry.
    updateSession({ lastQuizAnswers: previous });
    toast("Couldn't save. Your answers are back to before.", { label: 'Try again', onClick: () => handleUpdateIntake(rawIntake, { source }) });
    return false;
  };

  // Undo in a toast runs after later renders, so it calls the latest handler.
  const addToEcosystemRef = useRef(null);
  addToEcosystemRef.current = handleAddToEcosystem;

  // "Not for me" (same as the website's toggleOmitProduct): hides the product
  // from every recommendation, seed and swap, and takes it out of the
  // Ecosystem. Undo brings it back as a candidate.
  const handleToggleOmit = (product) => {
    if (!product?.id) return;
    const wasOmitted = !!omittedProducts[product.id];
    updateSession((prev) => {
      const nextOmitted = { ...(prev.omittedProducts || {}) };
      if (wasOmitted) delete nextOmitted[product.id];
      else nextOmitted[product.id] = true;
      const nextProducts = wasOmitted ? prev.myProducts : prev.myProducts.filter((entry) => entry.id !== product.id);
      return { omittedProducts: nextOmitted, myProducts: nextProducts, hasEcosystem: nextProducts.length > 0 };
    });
    const supabase = getSupabaseClient();
    if (authUser && supabase) {
      if (wasOmitted) delete ecosystemFlagsRef.current.omittedProducts[product.id];
      else {
        ecosystemFlagsRef.current.omittedProducts[product.id] = product;
        delete ecosystemFlagsRef.current.trackedProducts[product.id];
      }
      const omitFlags = {
        inEcosystem: wasOmitted ? myProducts.some((entry) => entry.id === product.id) : false,
        isTracked: wasOmitted ? !!ecosystemFlagsRef.current.trackedProducts[product.id] : false,
        isOmitted: !wasOmitted,
      };
      { const once = () => upsertProductState(supabase, authUser.id, product, omitFlags).then((r) => { if (batchFailed(r)) throw new Error('not_synced'); return r; }); trackSave(once(), 'that change', once); }
    }
  };

  const handleResetEcosystem = async () => {
    if (resettingEcosystem) return;
    setResettingEcosystem(true);
    try {
      const supabase = getSupabaseClient();
      if (authUser?.id && supabase) {
        await clearEcosystemForUser(supabase, authUser.id, { includeTracking: true });
      }
      await clearHealthIntakeForCurrentUser();
      pendingQuizEcosystemRef.current = null;
      ecosystemFlagsRef.current = { trackedProducts: {}, omittedProducts: {} };
      updateSession({ myProducts: [], lastQuizAnswers: null, hasEcosystem: false, pendingIntakeSync: false, pendingQuiz: null, routineHave: {}, routineExcluded: {}, routineOutcomesByUser: {} });
      setEcosystemNotice('');
      try { localStorage.removeItem('ayna_intake_draft_v1'); } catch { /* storage unavailable */ }
      resetRoutineData();
      setHasIntakeDraft(false);
      setIntakeMode('new');
      setEditingHealthProfile(false);
      setResetDialogOpen(false);
      setScreen('ecointro');
    } finally {
      setResettingEcosystem(false);
    }
  };

  // "See swap" on a Shopper Profile safety alert, reuses the same real
  // alternative-finding logic as the desktop ecosystem swap flow instead of
  // just linking back to the flagged product itself.
  const handleViewAlternative = (product) => {
    if (!product?.id) return;
    const tag = Array.isArray(product.tags) ? product.tags[0] : undefined;
    const alternatives = getEcosystemAlternatives(product.id, tag, effectiveQuizAnswers) || [];
    setOverlay({ type: 'product', item: alternatives[0] || product });
  };

  // "Add to my goals" on a health-data suggestion (You -> Health, Ecosystem):
  // the goal is added exactly as if she had picked it in the quiz, and the
  // new matches for it join her ecosystem. Nothing is added without the tap.
  // quiet (Home goals, Nov 12): only tell the matcher about the goal. Nothing is added to her
  // products behind her back and no pop-up; the goal's own sheet shows the picks to add herself.
  const handleAddGoal = (needId, { quiet = false } = {}) => {
    if (!lastQuizAnswers) {
      setEcosystemNotice('Take the quiz first, then you can add goals from your health data.');
      return false;
    }
    const nextAnswers = addNeedToAnswers(lastQuizAnswers, needId);
    if (nextAnswers === lastQuizAnswers) return false;
    let added = [];
    if (quiet) {
      updateSession({ lastQuizAnswers: nextAnswers });
      saveIntakeTracked(nextAnswers?.fullHealthIntake || nextAnswers);
      return true;
    }
    try {
      const ids = new Set(myProducts.map((p) => p.id));
      added = notRemoved(seedEcosystemFromAnswers(nextAnswers, behaviorFrom({ omitted: omittedProducts }))).filter((p) => p.needId === needId && !ids.has(p.id));
    } catch { added = []; }
    const nextProducts = [...myProducts, ...added];
    updateSession({ lastQuizAnswers: nextAnswers, myProducts: nextProducts, hasEcosystem: nextProducts.length > 0 });
    let label = needId;
    try { label = getSelectedNeeds(nextAnswers).find((n) => n.id === needId)?.phrase || needId; } catch { /* keep id */ }
    setEcosystemNotice(added.length ? `Added ${label} to your goals. ${added.length} new match${added.length === 1 ? '' : 'es'} in your routine.` : `Added ${label} to your goals. No new strong matches for it yet.`);
    if (added.length) setUpdatePop({ title: `${added.length} new ${added.length === 1 ? 'match' : 'matches'} for ${label}`, sub: 'Added to your products. Tap one to see why it fits, or take it out.', products: added });
    const supabase = getSupabaseClient();
    if (authUser && supabase && added.length) {
      const batch = () => upsertProductsBatch(supabase, authUser.id, added, { inEcosystem: true, isTracked: false, isOmitted: false }).then((r) => { if (batchFailed(r)) throw new Error('not_synced'); return r; });
      trackSave(batch(), 'your new matches', batch);
    }
    saveIntakeTracked(nextAnswers?.fullHealthIntake || nextAnswers);
    return true;
  };

  // Ecosystem shopping list -> a Community playlist (same tables and cover
  // upload as Community's own "New playlist"). Throws a readable message.
  const handleSaveShoppingPlaylist = async ({ title, visibility, productIds, cover }) => {
    const supabase = getSupabaseClient();
    if (!authUser?.id || !supabase) throw new Error('Sign in to save playlists.');
    let uploaded = null;
    let playlist = null;
    try {
      if (cover.mode === 'photo' && !cover.photo) throw new Error('Choose a cover photo first.');
      const file = cover.mode === 'photo' ? cover.photo : await makePlaylistCoverFile(cover.text || title, cover.color);
      uploaded = await uploadCommunityImage(supabase, file, { folder: 'covers', userId: authUser.id });
      playlist = await communityStore.createPlaylist(supabase, authUser.id, { title, visibility, coverUrl: uploaded.url });
    } catch (error) {
      if (uploaded && !playlist) await deleteCommunityImage(supabase, uploaded.path).catch(() => {});
      if (proLimitFeature(error) === 'playlists') openProPaywall({ feature: 'playlists' });
      throw new Error(error?.message && !/^\w+_\w+$/.test(error.message) ? error.message : 'The playlist could not be saved. Try again.');
    }
    // One request for all products instead of one per product.
    const added = await communityStore.addManyToPlaylist(supabase, playlist.id, productIds);
    return { playlist, added, missed: productIds.length - added };
  };

  // An unfinished quiz (draft saved, no finished answers yet): where she
  // stands, for the "Finish your quiz" card. Drafts live on this device.
  const quizDraft = hasIntakeDraft && !lastQuizAnswers?.fullHealthIntake && screen !== 'quiz' ? readDraftProgress() : null;
  const resumeQuiz = () => {
    setOverlay(null);
    setIntakeMode(hasEcosystem ? 'add' : 'new');
    setIntakeAtOptional(false);
    setEditingHealthProfile(false);
    setResumeQuizDraft(true);
    setScreen('quiz');
  };
  const startQuizOver = () => {
    clearIntakeDraft();
    setHasIntakeDraft(false);
    setOverlay(null);
    setIntakeMode(hasEcosystem ? 'add' : 'new');
    setIntakeAtOptional(false);
    setEditingHealthProfile(false);
    setResumeQuizDraft(false);
    setScreen('quiz');
  };
  const nav = {
    quizDraft,
    onResumeQuiz: resumeQuiz,
    onStartOverQuiz: startQuizOver,
    // Night mode is a persistent user preference (Preferences screen), it
    // stays on everywhere until turned off there, so navigation must never
    // force it back to light.
    // A finished quiz waiting on its last step goes back to that step, never to question 1.
    onStartQuiz: () => { if (session.pendingQuiz?.answers) { setScreen(quizStepToResume() || (session.pendingQuiz.mode === 'new' ? 'ready' : 'plan')); return; } setIntakeMode(hasEcosystem ? 'add' : 'new'); setEditingHealthProfile(hasEcosystem); setScreen('quiz'); },
    onOpenMonthlyCheckin: () => setScreen('checkin'),
    onReplayStory: () => { setRevealFrom(screen); setRevealAtEnd(false); setScreen('reveal'); },
    // Leaving a replayed story: back to where she opened it.
    onExitStory: revealFrom ? () => { const to = revealFrom; setRevealFrom(null); goBackTo(to); } : null,
    // An Ecosystem shelf's "Shop" passes its need label as the search.
    onBrowse: (query) => { setBrowseQuery(typeof query === 'string' ? query : ''); setScreen('browse'); },
    onGoCommunity: () => { setCommunitySeed(null); setScreen('community'); },
    onOpenSaved: () => setScreen('saved'),
    // Saved > Startups (waitlists), which lives in the You flow.
    onOpenStartups: () => setOverlay({ type: 'profile', screen: 'startups' }),
    onOpenCompare: openCompare,
    onToggleOmit: handleToggleOmit,
    onGoEco: () => setScreen(hasEcosystem ? 'eco' : 'ecointro'),
    onGoToday: () => setScreen('today'),
    exploreSection: screen === 'browse' ? 'products' : screen === 'library' ? 'resources' : exploreSection,
    onExploreSection: (key, search = '') => {
      if (key === 'products') { setBrowseQuery(search || ''); setScreen('browse'); return; }
      if (key === 'resources') { setScreen('library'); return; }
      setExploreSection(key);
      setScreen('explore');
    },
    onOpenCommunityPost: (postId) => { setOverlay(null); setCommunitySeed({ postId, token: Date.now() }); setScreen('community'); },
    onOpenCommunitySeed: (seed) => { setOverlay(null); setCommunitySeed({ ...(seed || {}), token: Date.now() }); setScreen('community'); },
    onGoLanding: openLanding,
    onOpenProduct: (p) => growTransition(() => setOverlay({ type: 'product', item: p }), { target: 'product', from: 'img' }),
    onOpenArticle: (a) => {
      setReadArticleIds((ids) => ids.includes(a.id) ? ids : [...ids, a.id]);
      setOverlay({ type: 'article', item: a });
    },
    onOpenProfile: openProfile,
    // Free account with nothing connected: the Pro sheet where she tapped, not a setup screen that locks (Oct 28).
    onOpenHealthData: () => {
      if (!authUser) { openProfile(); return; }
      const screen = health.insights.sections.length ? 'healthInsights' : 'healthData';
      // Locked for a free account even with an old connection on file (founder, Oct 29: a locked
      // Connect button opens Get ayna Pro, never the page). Managing or removing a connection stays
      // open in Settings > Health data.
      proDoor(screen === 'healthInsights' ? 'dashboard' : 'wearables', () => setOverlay({ type: 'profile', screen }));
    },
    healthSummary: authUser ? health.insights.sections.find((sec) => sec.status === 'ready') || null : null,
    healthConnectedCount: health.connected.length,
    healthSuggestions: healthDataOn && authUser ? health.matchContext?.suggestions || [] : [],
    healthInsights: healthInsightsForPlan,
    onAddGoal: handleAddGoal,
    // Today: open one quiz question, or save a quick answer she chose to keep (signed in).
    onEditIntakeStep: (step) => { setIntakeMode('add'); setIntakeAtOptional(false); setIntakeAtStep(step || 'lifeStage'); setEditingHealthProfile(true); setScreen('quiz'); },
    onUpdateIntake: authUser ? handleUpdateIntake : null,
    routineHave: session.routineHave || {},
    routineExcluded: session.routineExcluded || {},
    routineOutcomes: authUser?.id ? session.routineOutcomesByUser?.[authUser.id] || {} : {},
    onLogRoutineOutcome: authUser?.id ? (productId, rating) => {
      updateSession((prev) => ({
        routineOutcomesByUser: {
          ...(prev.routineOutcomesByUser || {}),
          [authUser.id]: recordRoutineOutcome(prev.routineOutcomesByUser?.[authUser.id] || {}, productId, rating),
        },
      }));
      // The same check-in as a try, so it reaches her account (src/health/outcomes.js).
      const next = recordRoutineOutcome(session.routineOutcomesByUser?.[authUser.id] || {}, productId, rating);
      const asTry = fromRoutineOutcomes({ [productId]: next[productId] }, ALL_PRODUCTS)[0];
      if (asTry) { setTriesOwner(authUser.id); saveTry(asTry); { const once = () => syncUserData({ userId: authUser.id, force: true }).then((r) => { if (r && !['synced', 'signed_out', 'waiting', 'not_ready'].includes(r.status)) throw new Error(r.status); return r; }); trackSave(once(), 'your check-in', once); } }
    } : null,
    onToggleRoutineProduct: (id) => updateSession((prev) => {
      const next = { ...(prev.routineExcluded || {}) };
      if (next[id]) delete next[id]; else next[id] = true;
      return { routineExcluded: next };
    }),
    onSavePlaylist: authUser ? handleSaveShoppingPlaylist : null,
    onOpenPlaylist: (playlistId) => { setOverlay(null); setCommunitySeed({ playlistId, token: Date.now() }); setScreen('community'); },
    onConnectHealth: () => { const go = () => setOverlay({ type: 'profile', screen: 'healthData' }); if (!authUser) { requestAuth('health data', () => proDoor('wearables', go)); return; } proDoor('wearables', go); },
    onToggleHave: (id) => updateSession((prev) => {
      const next = { ...(prev.routineHave || {}) };
      if (next[id]) delete next[id]; else next[id] = true;
      return { routineHave: next };
    }),
    onRequireAuth: (feature) => requestAuth(feature || 'this feature'),
    onAlreadyHaveAccount: () => openAuth('signin'),
    onAboutAyna: () => setOverlay({ type: 'about' }),
    onOpenWhyMatch: (p) => setOverlay({ type: 'why-match', item: p }),
    // onAskAyna() opens the drawer; onAskAyna({ question, context }) also asks
    // that question with what she's looking at (e.g. her dashboard numbers).
    onAskAyna: (opts) => {
      if (opts && typeof opts.question === 'string') setAskSeed({ id: Date.now(), question: opts.question, context: typeof opts.context === 'string' ? opts.context : '', buildContext: typeof opts.buildContext === 'function' ? opts.buildContext : null, usesHealth: opts.usesHealth === true, stats: Array.isArray(opts.stats) ? opts.stats.slice(0, 3) : null });
      // On Home the chat is one of its views: open it there instead of a sheet.
      if (screen === 'ayna' && !overlay) { setAskAynaOpen(false); setHomeView('chat'); return; }
      // Signed out too: the guided chat opens, answers what it can on this
      // phone, and asks to sign in only for questions that need the AI.
      setAskAynaOpen(true);
    },
    onBack: () => {
      // The Library is pushed from Explore (or a link): Back returns where she came from.
      if (screen === 'library') { if (navStackRef.current.length > 1) { try { window.history.back(); return; } catch { /* fall through */ } } setScreen('explore'); return; }
      if (screen === 'quiz' && intakeFlow === 'more') { setIntakeFlow('auto'); setScreen('ready'); return; }
      if (screen === 'reveal' && revealFrom) { const to = revealFrom; setRevealFrom(null); goBackTo(to); return; }
      // Linking wearables is reached from her matches now: Back returns there, answers kept.
      if (screen === 'connect' && session.pendingQuiz?.answers) { setScreen('ready'); return; }
      if (['building', 'reveal', 'connect'].includes(screen)) {
        resumeQuizAtLastStep();
        return;
      }
      if (screen === 'plan') { setScreen(session.pendingQuiz?.fromCheckin ? 'today' : 'connect'); return; }
      // My ecosystem sits under You: its back goes to You.
      if (screen === 'eco' || screen === 'saved' || (screen === 'ecointro' && authUser)) { openProfile(); return; }
      setScreen(screen === 'ecointro' ? 'landing' : homeTarget);
    },
    // Free accounts with this month's retake used see Pro before the quiz, not after answering it (Oct 28).
    onRetake: () => retakeDoor(() => { setIntakeMode('add'); setIntakeAtOptional(false); setEditingHealthProfile(true); setScreen('quiz'); }),
    onPersonalize: () => { setIntakeMode('add'); setIntakeAtOptional(true); setEditingHealthProfile(true); setScreen('quiz'); },
    onFixLifeStages: () => { setIntakeMode('add'); setIntakeAtOptional(false); setIntakeAtStep('lifeStage'); setEditingHealthProfile(true); setScreen('quiz'); },
    onRequestEcosystemReset: () => setResetDialogOpen(true),
    onOpenChanges: () => setChangesOpen(true),
    onUpdateHealth: () => { setIntakeMode('add'); setEditingHealthProfile(true); setScreen('quiz'); },
    onEditProfile: () => { setIntakeMode('add'); setEditingHealthProfile(true); setScreen('quiz'); },
    onComplete: (quizAnswers) => {
      reportAllergyTerms(quizAnswers?.fullHealthIntake || quizAnswers);
      // The reveal's optional questions: back to the reveal with the fuller answers.
      if (intakeFlow === 'more') {
        updateSession((prev) => ({ pendingQuiz: { ...(prev.pendingQuiz || { mode: 'new' }), answers: quizAnswers } }));
        setIntakeFlow('auto');
        setScreen('ready');
        return;
      }
      // Not saved as her answers yet: first the optional health step, then her plan.
      // Anonymous daily count, new quiz only (same rule as quiz_started).
      if (intakeMode === 'new') countJourneyStep('quiz_completed');
      else armChange('quiz');
      trackApp('intake_completed', {
        concernsCount: Array.isArray(quizAnswers?.primaryConcerns) ? quizAnswers.primaryConcerns.length : 0,
        mode: intakeMode,
      });
      updateSession({ pendingQuiz: { answers: quizAnswers, mode: intakeMode } });
      setPlanAddedGoals({});
      setResumeQuizDraft(false);
      setIntakeAtOptional(false);
      setIntakeMode('new');
      // First run: her matches straight away (focus group, Nov 9: the wearable step
      // before any matches read as "the quiz gave me nothing"). Connecting health data
      // is offered on the matches screen. Edits keep the plan step.
      // Nov 17 (founder: "it should just be the page that says link your wearables and take more questions"):
      // every quiz, a retake too, lands on her results page, which offers both.
      setScreen('ready');
    },
    // Monthly check-in: she already has an account and an ecosystem, so it
    // goes straight to her updated plan instead of back through the
    // onboarding "Connect your health data" step (deep round 2).
    onCheckinComplete: (quizAnswers) => {
      maybeAskForReview('checkin_done');
      trackApp('intake_completed', { concernsCount: Array.isArray(quizAnswers?.primaryConcerns) ? quizAnswers.primaryConcerns.length : 0, mode: 'checkin' });
      armChange('checkin');
      updateSession({ pendingQuiz: { answers: quizAnswers, mode: 'add', fromCheckin: true } });
      setPlanAddedGoals({});
      setResumeQuizDraft(false);
      setIntakeAtOptional(false);
      setIntakeMode('new');
      setScreen('plan');
    },
    // Nov 17: every quiz lands on her results, so linking wearables always returns there.
    onQuizConnectContinue: () => setScreen(session.pendingQuiz?.answers ? 'ready' : 'plan'),
    // The reveal (ReadyScreen): "See my Today" saves her first matches the
    // same way "See my matches" does, then opens Today instead of the story.
    // Signed out (Nov 2 audit, P0): Home is the landing for guests, so "See my
    // Today" landed back on "Slide to find your matches" with no sign her
    // matches were kept. Guests see their summary, which ends in saving them.
    onSeeMyToday: () => { nav.onSeeMatches(); markOnboardingDone(); if (authUser) setScreen('today'); else { setRevealFrom(null); setRevealAtEnd(false); setScreen('reveal'); } },
    // Nov 3: the reveal's main button plays the Wrapped story (signed in or out).
    onWatchWrapped: () => { nav.onSeeMatches(); markOnboardingDone(); setRevealFrom(null); setRevealAtEnd(false); setScreen('reveal'); },
    onReadyCreateAccount: () => { authResumeRef.current = null; authReturnScreenRef.current = 'ready'; setAuthMode('signup'); setScreen('signin'); },
    onReadyBack: () => resumeQuizAtLastStep(),
    onReadyConnect: () => setScreen('connect'),
    // Nothing matched yet (founder, Nov 10): Shop, to add what she uses or likes to her ecosystem.
    onReadyExplore: () => { nav.onSeeMatches(); markOnboardingDone(); setBrowseQuery(''); setExploreSection('overview'); setScreen('explore'); },
    readyConnected: Boolean(authUser && health.connected.length),
    readyMatchOpts: planMatchOpts,
    onMakeMorePersonal: () => { setIntakeFlow('more'); setScreen('quiz'); },
    onQuizConnectSignIn: () => { authResumeRef.current = null; authReturnScreenRef.current = 'connect'; setAuthMode('signup'); setScreen('signin'); },
    planProducts,
    planNewIds: planSeeded.map((p) => p.id),
    planAnswers: pendingAnswers,
    planInsights: healthInsightsForPlan,
    planSuggestions: planHealthContext?.suggestions || [],
    planAddedGoals,
    onAddPlanGoal: (needId) => {
      updateSession((prev) => (prev.pendingQuiz ? { pendingQuiz: { ...prev.pendingQuiz, answers: addNeedToAnswers(prev.pendingQuiz.answers, needId) } } : {}));
      setPlanAddedGoals((g) => ({ ...g, [needId]: true }));
    },
    onSeeMatches: async () => {
      if (!pendingQuiz) { setScreen(hasEcosystem ? 'eco' : 'ecointro'); return; }
      const quizAnswers = pendingQuiz.answers;
      const mode = pendingQuiz.mode;
      // A retake (she already has an ecosystem) uses the monthly allowance:
      // Free once a month, Pro anytime. Over it: the Pro sheet, answers kept.
      if (mode === 'add' && authUser) {
        const fp = fingerprintIntake(quizAnswers?.fullHealthIntake || quizAnswers);
        const { allowed } = await claimQuizRetake(buildIdFromFingerprint(fp || String(Date.now())));
        if (!allowed) { openProPaywall({ feature: 'quiz', featureName: 'Quiz retakes' }); return; }
      }
      const seededProducts = notRemoved(planSeeded.length ? planSeeded : seedEcosystemFromAnswers(quizAnswers, planMatchOpts));
      // iOS Update #1 (Dec 9 feedback: old matches stayed after she changed her answers or budget).
      // On a retake or edit, an ayna pick that no longer fits her new answers is taken out, unless she
      // added it herself, tracks it or saved it. Everything she chose stays exactly where it was.
      const freshIds = new Set(seededProducts.map((product) => product.id));
      const keptByHer = (product) => product.intakeGenerated === false || product.userAdded
        || Boolean(ecosystemFlagsRef.current.trackedProducts?.[product.id]) || Boolean(savedMap[product.id]);
      const staleProducts = mode === 'add' ? myProducts.filter((product) => product.intakeGenerated && !keptByHer(product) && !freshIds.has(product.id)) : [];
      const staleIds = new Set(staleProducts.map((product) => product.id));
      const existingProducts = mode === 'add' ? myProducts.filter((product) => !staleIds.has(product.id)) : [];
      const existingIds = new Set(existingProducts.map((product) => product.id));
      const addedProducts = seededProducts.filter((product) => !existingIds.has(product.id));
      const nextProducts = [...existingProducts, ...addedProducts];

      updateSession({
        myProducts: nextProducts,
        lastQuizAnswers: quizAnswers,
        hasEcosystem: nextProducts.length > 0,
        pendingIntakeSync: !authUser,
        pendingQuiz: null,
      });
      if (mode === 'add') {
        const swapped = staleProducts.length ? ` ${staleProducts.length} older pick${staleProducts.length === 1 ? '' : 's'} that no longer fit your answers ${staleProducts.length === 1 ? 'was' : 'were'} taken out.` : '';
        setEcosystemNotice(addedProducts.length
          ? `${addedProducts.length} new product${addedProducts.length === 1 ? '' : 's'} added.${swapped || ' Your products stayed the same.'}`
          : `No new strong matches this time.${swapped || ' Your products stayed the same.'}`);
        if (addedProducts.length) setUpdatePop({ title: `${addedProducts.length} new ${addedProducts.length === 1 ? 'pick' : 'picks'} from your answers`, sub: staleProducts.length ? `Added to your products.${swapped}` : 'Added to your products. Your existing ones stayed in place.', products: addedProducts });
      } else {
        setEcosystemNotice('');
      }

      const supabase = getSupabaseClient();
      if (authUser && supabase) {
        upsertProductsBatch(supabase, authUser.id, addedProducts, {
          inEcosystem: true,
          isTracked: false,
          isOmitted: false,
        }).catch((error) => {
          console.warn('[Ayna] mobile generated ecosystem sync failed:', error);
        });
        if (staleProducts.length) {
          upsertProductsBatch(supabase, authUser.id, staleProducts, { inEcosystem: false, isTracked: false, isOmitted: false }).catch((error) => {
            console.warn('[Ayna] mobile stale-pick sync failed:', error);
          });
        }
      } else {
        pendingQuizEcosystemRef.current = nextProducts;
      }
      // Same real save desktop's App.jsx makes after quiz completion, was
      // never ported to mobile (a real signed-in session didn't exist here
      // yet at the time), so a mobile-only user's intake answers lived on
      // that one device only, invisible to "Manage/Download my data" and to
      // that user on any other device. No-ops harmlessly when signed out.
      const rawIntake = quizAnswers?.fullHealthIntake || quizAnswers;
      saveIntakeTracked(rawIntake);
      lastIntakeModeRef.current = mode;
      setScreen('building');
    },
    // The reveal->sign-in funnel is for a first-time, still-anonymous build:
    // "here's your products, sign in to save them." Someone already signed in
    // (a monthly check-in, a retaken quiz, an edited profile) already has an
    // account and this same ecosystem attached to it, routing them through
    // "sign in" again after finishing is a dead end, not a next step.
    onFinish: () => { setRevealFrom(null); setRevealAtEnd(false); setScreen('reveal'); },
    // Nov 16: the end of a guest's summary offers the "make my matches more personal" page again.
    onRevealMore: () => { setRevealFrom(null); setScreen('ready'); },
    onContinue: () => authUser ? setScreen('eco') : openAuth('signup'),
    initialMode: authMode,
    onAuthBack: () => {
      const resume = authResumeRef.current;
      authResumeRef.current = null;
      if (resume) resume();
      else {
        setRevealAtEnd(authReturnScreenRef.current === 'reveal');
        setScreen(authReturnScreenRef.current);
      }
    },
    onStartEcosystem: startEcosystemFlow,
    // Real Supabase auth (src/mobile/hooks/useSupabaseAuth.js), the name
    // comes from whatever SigninScreen already has in its own form state
    // (the person just typed it) rather than from authUser here, since
    // authUser's own state update from onAuthStateChange can lag behind
    // this call by a render or two and there's no reason to race it when
    // the real value is sitting right there in the caller.
    authUser,
    onSignUp: signUpWithPassword,
    onSignIn: signInWithPassword,
    // Her first name from the quiz: sign-up never asks again (onboarding audit #1).
    firstName: lastQuizAnswers?.firstName || session.pendingQuiz?.firstName || '',
    // Remember where Google/Apple started: the post-quiz save may create an
    // account; a plain sign-in that does gets the "build it first" step.
    onGoogleSignIn: () => { const mode = authMode === 'signup' || lastQuizAnswers || session.pendingQuiz ? 'save' : 'signin'; markOAuthSource(mode); return signInWithGoogle({ mode }); },
    onAppleSignIn: () => { const mode = authMode === 'signup' || lastQuizAnswers || session.pendingQuiz ? 'save' : 'signin'; markOAuthSource(mode); return signInWithApple({ mode }); },
    onResendConfirmation: resendConfirmation,
    profileStep: signinProfileStep,
    onProfileDone: () => { setSigninProfileStep(false); const next = afterProfileRef.current; afterProfileRef.current = null; if (next) next(); else setScreen('ayna'); },
    onAuthenticated: (name) => {
      updateSession((prev) => ({ userName: name || prev.userName }));
      const resume = authMode === 'signin' ? authResumeRef.current : null;
      authResumeRef.current = null;
      // Her finished quiz is saved the moment she has an account (focus group, Nov 9).
      // Signed up to link her wearables: straight back to linking them, quiz kept (founder, Nov 9).
      if (session.pendingQuiz && authReturnScreenRef.current === 'connect') setScreen('connect');
      else if (session.pendingQuiz?.answers && session.pendingQuiz.mode === 'new') nav.onSeeMatches();
      else if (resume) resume();
      // Back to where she signed in from (Community invites, Saved, Today...), not always the
      // first tab: signing in should never move her away from what she was doing (team direction 55).
      else if (authReturnScreenRef.current && !AUTH_NO_RETURN.has(authReturnScreenRef.current)) setScreen(authReturnScreenRef.current);
      else setScreen('ayna');
    },
    hasEcosystem,
  };
  commitPendingQuizRef.current = nav.onSeeMatches;

  // The chat is the Ask ayna tab (all-pages brief, Oct 25), so the tab bar stays under it.
  // Nov 12 audit: signed out on the landing, one action (the quiz) and "Explore first"; no five-tab
  // bar competing with it (Hick's law). The bar appears once she explores or has an account.
  const landingFocus = (screen === 'landing' || emptyHome) && !authUser;
  const showTabBar = !landingFocus && !['quiz', 'building', 'reveal', 'signin', 'checkin', 'connect', 'plan', 'ready'].includes(screen) && (!overlay || ['profile', 'profile-auth', 'product', 'article', 'why-match'].includes(overlay.type));
  // Deep round 2: the tab bar stays on drilled-in screens (product, read, why
  // this match), as in iOS; tapping a tab pops back to that tab's root.
  // Reads ranked from her app answers (personalReads.js): matching reads
  // first, reads for another life stage (e.g. menopause at 24) last.
  const rankedEcosystemReads = rankReadsForProfile(ARTICLES, effectiveQuizAnswers);
  const ecosystemReads = rankedEcosystemReads
    .filter((article) => !readArticleIds.includes(article.id))
    .concat(rankedEcosystemReads.filter((article) => readArticleIds.includes(article.id)))
    .slice(0, 3);
  // Ask ayna is a tab (all-pages brief, Oct 25): the chat view of 'ayna', or the drawer when it is open.
  const activeTab = askAynaOpen && !chatFirst && !overlay ? 'ask' : navTabFor(screen, overlay?.type, { view: homeView, variant: homeVariant, section: exploreSection });

  // "New in Community" for the Daily Rundown: real public posts for her topics and follows.
  const rundownCommunity = useRundownCommunity(authUser?.id || null, effectiveQuizAnswers);
  // The Daily Rundown ended (or she closed it): its questions become the chat's
  // starters; finishing it lands her in the chat (founder, Oct 24 20:12), X
  // mid-story stays on Home (QA, Oct 25: toChat is false then).
  const handleRundownFinish = ({ starters = [], toChat = false } = {}) => {
    setAskStarters(Array.isArray(starters) ? starters.slice(0, 3) : []);
    if (!toChat) return;
    setOverlay(null);
    setAskAynaOpen(false);
    setAskSeed(null);
    setHomeView('chat');
    setScreenRaw('ayna');
  };
  // Siri and Shortcuts (when the iOS App Intent lands, see the report):
  // co.aynahealth.app://ask opens the chat; ?q= puts the question in the box.
  useEffect(() => {
    let remove = null;
    let live = true;
    (async () => {
      try {
        const { Capacitor } = await import('@capacitor/core');
        if (!Capacitor.isNativePlatform()) return;
        const { App } = await import('@capacitor/app');
        const handle = await App.addListener('appUrlOpen', ({ url }) => {
          // Dec 15: an invite link (www.aynahealth.co/join?ref=CODE) opened the app: keep the friend's code for her sign-up.
          const inv = /^https:\/\/(?:www\.)?aynahealth\.co\/join\/?\?(.*)$/i.exec(String(url || ''));
          if (inv) { try { const ref = new URLSearchParams(inv[1]).get('ref'); if (ref) savePendingReferralCode(ref); } catch { /* bad link */ } return; }
          if (/^co\.aynahealth\.app:\/\/free-product\/?(\?.*)?$/i.test(String(url || ''))) { setOverlay(null); setAskAynaOpen(false); setSheetProduct(null); setFreeLinkOpen(true); return; }
          const m = /^co\.aynahealth\.app:\/\/ask\/?(?:\?(.*))?$/i.exec(String(url || ''));
          if (!m) return;
          let q = '';
          try { q = new URLSearchParams(m[1] || '').get('q') || ''; } catch { q = ''; }
          setOverlay(null);
          setAskAynaOpen(false);
          setSheetProduct(null);
          setHomeView('chat');
          setScreenRaw('ayna');
          if (q) setAskDraft({ id: Date.now(), text: q });
        });
        if (live) remove = handle; else handle.remove();
        // Dec 16 review: an invite link that cold-starts the app may arrive before this listener exists; read the
        // launch URL too (saving the same code twice is harmless).
        try {
          const launch = await App.getLaunchUrl();
          const inv = /^https:\/\/(?:www\.)?aynahealth\.co\/join\/?\?(.*)$/i.exec(String(launch?.url || ''));
          if (inv) { const ref = new URLSearchParams(inv[1]).get('ref'); if (ref) savePendingReferralCode(ref); }
        } catch { /* no launch URL */ }
      } catch { /* not native */ }
    })();
    return () => { live = false; remove?.remove?.(); };
  }, []);
  // Header: You is the round profile button beside Ask ayna (founder, Oct 26), and
  // on the five tab roots a slim row of Ask suggestions sits under the header.
  const suggestOn = !overlay && !askAynaOpen && ['explore', 'browse', 'library', 'community', 'eco', 'ecointro', 'saved'].includes(screen); // Today has its own Ask bar
  const suggestSurface = screen === 'explore'
    ? (exploreSection === 'services' ? 'services' : exploreSection === 'resources' ? 'library' : 'explore')
    : screen;
  const headerValue = {
    onOpenProfile: () => { setAskAynaOpen(false); authResumeRef.current = null; setOverlay({ type: 'profile' }); },
    initial: String(resolvedName || '').trim().charAt(0).toUpperCase(),
    // Her photo in the round profile button (founder, Oct 26 23:38), else her initial, else the person icon.
    avatarUrl: myAvatarUrl,
    // Focus group, Oct 26: Saved was hard to find. A heart with the count, beside Ask ayna and You.
    savedCount: Object.keys(savedMap || {}).length,
    onOpenSaved: () => { setAskAynaOpen(false); setOverlay(null); setScreen('saved'); },
    suggest: suggestOn ? { signedIn: Boolean(authUser?.id), hasProfile: Boolean(effectiveQuizAnswers), surface: suggestSurface } : null,
    // The ayna wordmark opens the landing, signed in or out (founder, Oct 27 01:13).
    onOpenLanding: openLanding,
    // The updates bell (founder, Nov 10): what it needs, and where each item goes.
    userId: authUser?.id || null,
    quizAnswers: effectiveQuizAnswers || null,
    theme: resolvedTheme,
    onUpdate: (kind) => {
      setAskAynaOpen(false); setOverlay(null);
      if (kind === 'checkin') { setScreen('checkin'); return; }
      if (kind === 'community' || kind === 'news') {
        setCommunitySeed(null); setScreen('community');
        if (kind === 'community') setTimeout(() => { try { window.dispatchEvent(new CustomEvent('ayna:open-community-notifications')); } catch { /* old browser */ } }, 350);
        return;
      }
      if (kind === 'signin') { openAuth('signin'); return; }
      setHomeView(homeRoot); setScreenRaw(homeTarget);
    },
  };
  const sheetValue = {
    open: (product) => { if (product?.id) setSheetProduct(product); },
    isOpen: Boolean(sheetProduct),
    isSaved: (id) => isSaved(id),
    toggleSaved: (product) => handleToggleSaved(product),
    inRoutine: (id) => myProducts.some((p) => p.id === id),
    addToRoutine: (product) => handleAddToEcosystem(product),
    matchStateFor: (product) => productMatchState(product, effectiveQuizAnswers, matchOpts),
    // The same engine inputs as every other card, for the product card inside the Rundown.
    quizAnswers: effectiveQuizAnswers,
    matchOpts,
  };

  if (authLoading || (authUser?.id && !DEV_HEALTH_DEMO && loadedAccountId !== authUser.id)) {
    return <div className="ayna-mobile" data-theme={resolvedTheme} style={{ display: 'grid', placeItems: 'center', minHeight: '100dvh', background: 'var(--ayna-bg)' }} role="status" aria-live="polite"><div style={{ textAlign: 'center', color: 'var(--ayna-heading)' }}><div style={{ fontFamily: "var(--ayna-font-display)", fontSize: 34 }}>ayna</div><p style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 400, lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))' }}>Opening your products…</p></div></div>;
  }

  return (
    <div ref={rootRef} className="ayna-mobile" data-theme={resolvedTheme} data-screen={screen} data-preview={window.location.pathname === '/mobile-preview' ? 'true' : undefined} style={{ '--ayna-text-scale': textScale }} onTouchStart={handleMainTouchStart} onTouchEnd={handleMainTouchEnd}>
      <ProPaywallHost priority={2} onRequireAuth={() => requestAuth('ayna Pro')} />
      <ProductSheetContext.Provider value={sheetValue}>
      <AskContext.Provider value={nav.onAskAyna}>
      <AppHeaderContext.Provider value={headerValue}>
      <Screen
        key={screen === 'community' ? communitySeed?.token || 'community' : screen === 'signin' ? `signin-${authMode}` : screen === 'browse' && browseQuery ? `browse-${browseQuery}` : screen}
        {...nav}
        {...(screen === 'checkin' ? { onComplete: nav.onCheckinComplete } : {})}
        seedKind={communitySeed?.kind}
        seedProductId={communitySeed?.productId}
        seedPlaylistId={communitySeed?.playlistId}
        seedPostId={communitySeed?.postId}
        seedUsername={communitySeed?.username}
        onGoBrowse={() => { setBrowseQuery(''); setScreen('browse'); }}
        initialSearch={screen === 'browse' ? browseQuery : ''}
        onGoLibrary={() => setScreen('library')}
        onGoEco={() => setScreen(hasEcosystem ? 'eco' : 'ecointro')}
        authUser={authUser}
        theme={theme}
        onToggleTheme={setThemeMode}
        themeChoice={themeChoice}
        personalized={personalized}
        onPersonalizedChange={setPersonalized}
        products={browseProducts}
        articles={ARTICLES}
        readArticleIds={readArticleIds}
        readProgress={readProgress}
        savedProducts={savedMap}
        onToggleSaved={handleToggleSaved}
        onAddToEcosystem={handleAddToEcosystem}
        myProducts={myProducts}
        omittedProducts={omittedProducts}
        matchOpts={matchOpts}
        suggestedEcosystemProducts={suggestedEcosystemProducts}
        quizAnswers={effectiveQuizAnswers}
        lastQuizAnswers={lastQuizAnswers}
        hasIntakeDraft={hasIntakeDraft && !hasEcosystem}
        onDraftChange={setHasIntakeDraft}
        flow={screen === 'quiz' ? intakeFlow : undefined}
        initialSnapshot={intakeFlow === 'more' ? session.pendingQuiz?.answers?.fullHealthIntake || null : editingHealthProfile && !resumeQuizDraft ? lastQuizAnswers?.fullHealthIntake || null : null}
        startAtBeginning={intakeMode === 'add' && !resumeQuizDraft && !intakeAtOptional && editingHealthProfile}
        startAtOptional={intakeAtOptional && !resumeQuizDraft}
        startAtStep={intakeAtStep && !resumeQuizDraft ? intakeAtStep : ''}
        introEnabled={!resumeQuizDraft && !intakeAtOptional && !intakeAtStep}
        revealStartAtEnd={revealAtEnd}
        ecosystemNotice={ecosystemNotice}
        name={resolvedName}
        headerInitial={headerInitial}
        tags={topAreaLabels.length ? `${topAreaLabels.length} area${topAreaLabels.length === 1 ? '' : 's'} covered` : ''}
        relatedReads={ecosystemReads}
        topAreas={topAreaLabels}
        saveAreas={saveAreaLabels}
        productCount={myProducts.length}
        readCount={ARTICLES.length}
        goalCount={goalCount}
        stats={[
          { label: 'Products', value: myProducts.length },
          { label: 'Reads', value: ARTICLES.length },
          { label: 'Pillars', value: topAreaLabels.length },
        ]}
        homeView={homeView}
        onHomeView={(v) => { setAskAynaOpen(false); setHomeView(v); }}
        healthInsightRows={health.insightRows || []}
        rundownCommunity={rundownCommunity}
        onRundownFinish={handleRundownFinish}
        recentAsks={screen === 'ayna' ? askAynaHistory : undefined}
      />
      </AppHeaderContext.Provider>
      </AskContext.Provider>
      {newAccountStart && authUser && !['quiz', 'building', 'connect', 'plan', 'ready'].includes(screen) && (
        <NewAccountStart
          name={resolvedName}
          onStart={() => { setNewAccountStart(false); startEcosystemFlow(); }}
          onSignOut={() => { setNewAccountStart(false); handleSignOut(); }}
          onClose={() => setNewAccountStart(false)}
        />
      )}
      {showTabBar && <MobileTabBar
        active={activeTab}
        onExplore={() => { setAskAynaOpen(false); setOverlay(null); setBrowseQuery(''); setExploreSection('overview'); setScreen('explore'); }}
        // Services is a section inside Shop now (founder, Nov 10). Library: the reads.
        onLibrary={() => { setAskAynaOpen(false); setOverlay(null); setExploreSection('resources'); setScreen('library'); }}
        // Home always opens on its root (the dashboard, or the chat in the chat-first variant).
        // Signed out with nothing on this phone, Home is the landing (founder, Oct 27 01:10).
        onHome={() => {
          // Already on Home: Home scrolls back to the top (founder, Oct 27 13:57: it looked unclickable).
          if (screen === homeTarget && (screen !== 'ayna' || homeView === homeRoot) && !overlay && !askAynaOpen) { scrollAppToTop(rootRef.current); return; }
          setHomeView(homeRoot); setAskAynaOpen(false); setOverlay(null); setAskSeed(null); setScreenRaw(homeTarget);
        }}
        // Ask ayna: the full chat as a tab screen (the 'ayna' screen's chat view).
        onAsk={() => { setAskAynaOpen(false); setOverlay(null); setHomeView('chat'); setScreenRaw('ayna'); }}
        tabList={chatFirst ? APP_TABS_CHAT_FIRST : APP_TABS}
        onCommunity={() => { setAskAynaOpen(false); setOverlay(null); setCommunitySeed(null); setScreen('community'); }}
        // You opens for everyone: signed out it says what an account keeps, and Settings still works.
        onProfile={() => { setAskAynaOpen(false); authResumeRef.current = null; setOverlay({ type: 'profile' }); }}
      />}
      <FeedbackSheet authUser={realAuthUser || null} />
      {recap && <UpdateRecap
        diff={recap.diff}
        resolve={(p) => getProductById(p.id) || p}
        onClose={() => setRecap(null)}
        onOpenProduct={(p) => { setRecap(null); setOverlay({ type: 'product', item: p }); }}
        onAdd={(p) => handleAddToEcosystem(p)}
        inEcosystem={(id) => myProducts.some((x) => x.id === id)}
        onNotForMe={(p) => handleToggleOmit(p)}
        onUndo={recap.undo || null}
        onSeeAll={() => { setRecap(null); setOverlay(null); setBrowseQuery(''); setExploreSection('overview'); setScreen('explore'); }}
        onHistory={() => { setRecap(null); setChangesOpen(true); }}
        onAddGoal={(g) => { addMyGoal({ text: g.text, topic: g.topic }); }}
        goalTipFor={(g) => { const help = TODAY_HELP[g.topic]; const text = goalTip(g, help); return text ? { text, source: help?.sources?.[0] || null } : null; }}
      />}
      {changesOpen && <ChangeHistory onClose={() => setChangesOpen(false)} onReplay={(e) => { setChangesOpen(false); setRecap({ diff: e.diff }); }} />}
      <UpdatePop
        update={updatePop}
        onClose={() => setUpdatePop(null)}
        onOpenProduct={(p) => { setUpdatePop(null); setOverlay({ type: 'product', item: p }); }}
        onRemove={(p) => handleAddToEcosystem(p)}
        inEcosystem={(id) => myProducts.some((p) => p.id === id)}
        onSeeAll={() => { setUpdatePop(null); setOverlay(null); openMyProducts(); }}
        onGoal={(g) => { setUpdatePop(null); handleAddGoal?.(g); }}
        onShop={(q) => { setUpdatePop(null); setOverlay(null); nav.onBrowse?.(q); }}
      />
      {saveNudge && !authUser && (
        <div className="ay-save-nudge" role="status">
          <span>{saveNudge === 'eco' ? 'Added to your routine on this phone. Sign in to keep it on every device.' : 'Saved on this phone. Sign in to keep your saves on every device.'}</span>
          <button type="button" onClick={() => { setSaveNudge(false); openAuth('signin'); }}>Sign in</button>
          <button type="button" className="ay-save-nudge-x" aria-label="Dismiss" onClick={() => setSaveNudge(false)}><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        </div>
      )}
      {!overlay && !authPrompt && <SaveFollowUpStrip onCompare={openCompare} variant="app" />}
      {saveSheet && (
        <SaveAuthSheet
          product={saveSheet}
          onContinue={() => { stashPendingSave(saveSheet); setSaveSheet(null); openAuth('signin'); }}
          onKeepHere={() => { const p = saveSheet; setSaveSheet(null); finishSave(p); }}
          onClose={() => setSaveSheet(null)}
        />
      )}
      {/* Photo + username for every account without one, whatever way she signed in (founder, Oct 29). */}
      {authUser && <ProfileSetupGate variant="app" user={authUser} firstName={lastQuizAnswers?.firstName || ''} blocked={['signin', 'quiz', 'building', 'reveal', 'connect', 'ecointro'].includes(screen) || Boolean(overlay) || (!heardDismissed && shouldAskHeardAbout(authUser))} />}
      <EcosystemResetDialog open={resetDialogOpen} busy={resettingEcosystem} onCancel={() => setResetDialogOpen(false)} onConfirm={handleResetEcosystem} />
      {(overlay?.type === 'profile-auth' || authPrompt) && (
        <div className="ayna-profile-auth-backdrop ay-sheet-dim" style={authPrompt ? { zIndex: 100, bottom: 0 } : undefined} onClick={closeAuthSheet}>
          <section ref={authSheet.sheetRef} className="ayna-profile-auth-sheet ay-sheet-in" role="dialog" aria-modal="true" aria-labelledby="ayna-profile-auth-title" onClick={(event) => event.stopPropagation()}>
            <button {...authSheet.grabberProps} aria-label="Close sign in" />
            <button type="button" className="ayna-profile-auth-close" aria-label="Close" onClick={closeAuthSheet}><svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
            <h2 id="ayna-profile-auth-title">{authPrompt ? `Sign in for ${authPrompt.feature}` : 'Sign in to ayna'}</h2>
            {authPrompt && AUTH_VALUE[authPrompt.feature] && <p className="ayna-profile-auth-why">{AUTH_VALUE[authPrompt.feature]}</p>}
            <button type="button" className="ayna-profile-auth-primary" onClick={() => openAuth('signin', !!authPrompt)}>Sign in</button>
            {!authPrompt && quizDraft && <FinishQuizCard progress={quizDraft} onContinue={resumeQuiz} onStartOver={startQuizOver} />}
            {!(quizDraft && !authPrompt) && <button type="button" className="ayna-profile-auth-new" onClick={startEcosystemFlow}>{hasEcosystem || lastQuizAnswers ? <>New here? <b>Keep your profile and matches with a free account</b></> : <>Don’t have an account? <b>Set up my ayna</b></>}</button>}
          </section>
        </div>
      )}
      {overlay?.type === 'about' && <PushLayer zIndex={80} onBack={() => setOverlay(null)}><AboutAynaScreen onBack={() => setOverlay(null)} /></PushLayer>}
      {overlay?.type === 'product' && (
        <PushLayer key={`p-${overlay.item?.id}`} onBack={() => setOverlay(null)}>
          <ProductDetailScreen
            userId={authUser?.id || null}
            onAddNeed={(needId) => handleAddGoal(needId, { quiet: true })}
            product={overlay.item}
            onBack={() => setOverlay(null)}
            isSaved={isSaved(overlay.item?.id)}
            onToggleSaved={() => handleToggleSaved(overlay.item)}
            isInEcosystem={myProducts.some((p) => p.id === overlay.item?.id)}
            onAddToEcosystem={() => handleAddToEcosystem(overlay.item)}
            isOmitted={!!omittedProducts[overlay.item?.id]}
            onToggleOmit={() => handleToggleOmit(overlay.item)}
            onCompare={openCompare}
            onOpenHealthData={() => { const go = () => setOverlay({ type: 'profile', screen: 'healthData' }); if (!authUser) { requestAuth('health data', go); return; } proDoor('wearables', go); }}
            matchOpts={matchOpts}
            onOpenReview={(postId) => { setCommunitySeed({ postId, token: Date.now() }); setOverlay(null); setScreen('community'); }}
            onCommunityAction={(kind) => {
              if (!authUser && ['review', 'playlist', 'recommend'].includes(kind)) {
                const productId = overlay.item?.id;
                requestAuth(kind === 'review' ? 'reviews' : kind === 'playlist' ? 'playlists' : 'friend recommendations', () => {
                  setCommunitySeed({ kind, productId, token: Date.now() });
                  setScreen('community');
                });
                return;
              }
              setCommunitySeed({ kind, productId: overlay.item?.id, token: Date.now() });
              setOverlay(null);
              setScreen('community');
            }}
            onFixSafety={(step) => { setOverlay(null); nav.onEditIntakeStep(step); }}
            onStartQuiz={() => { returnProductRef.current = overlay.item || null; setOverlay(null); setIntakeMode(hasEcosystem ? 'add' : 'new'); setEditingHealthProfile(hasEcosystem); setScreen('quiz'); }}
            authUser={authUser}
            onRequireAuth={(feature) => requestAuth(feature || 'Ask ayna', () => { setScreen(screen); setOverlay({ type: 'product', item: overlay.item }); })}
            quizAnswers={effectiveQuizAnswers}
            ecosystemProducts={myProducts}
            onOpenProduct={(item) => growTransition(() => setOverlay({ type: 'product', item }), { target: 'product', from: 'img' })}
            reads={readsForProduct(overlay.item, 3).map((r) => {
              const article = ARTICLES.find((x) => x.id === r.id);
              return article ? { id: r.id, title: r.title, onClick: () => { setReadArticleIds((ids) => (ids.includes(r.id) ? ids : [...ids, r.id])); setOverlay({ type: 'article', item: article }); } } : null;
            }).filter(Boolean)}
            theme={theme}
            onToggleTheme={setThemeMode}
            themeChoice={themeChoice}
          />
        </PushLayer>
      )}
      {overlay?.type === 'article' && (
        <PushLayer key={`a-${overlay.item?.id}`} onBack={() => setOverlay(null)}>
          <ArticleDetailScreen
            key={overlay.item.id}
            article={overlay.item}
            onBack={() => setOverlay(null)}
            savedProgress={readProgress[overlay.item.id] || 0}
            onProgress={(value) => recordReadProgress(overlay.item.id, value)}
            topic={topicNeighbors(overlay.item.id, ARTICLES)}
            nextRead={getNextArticle(overlay.item, ARTICLES, readArticleIds, rankReadsForProfile(ARTICLES, effectiveQuizAnswers), (article) => readFitsStage(article, effectiveQuizAnswers))}
            onNext={(article) => {
              setReadArticleIds((ids) => ids.includes(article.id) ? ids : [...ids, article.id]);
              setOverlay({ type: 'article', item: article });
            }}
            products={productsForRead(overlay.item.id, browseProducts, 4)}
            productsNote={ROW_NOTES[overlay.item.id] || ''}
            onOpenProduct={(item) => setOverlay({ type: 'product', item })}
            renderProduct={(item) => <ProductCard product={item} quizAnswers={effectiveQuizAnswers} matchOpts={matchOpts} onClick={() => setOverlay({ type: 'product', item })} />}
            onAsk={nav.onAskAyna}
            theme={theme}
          />
        </PushLayer>
      )}
      {overlay?.type === 'compare' && (
        <PushLayer key="compare" onBack={() => setOverlay(null)}>
          <CompareScreen
            onBack={() => setOverlay(null)}
            onOpenProduct={(item) => setOverlay({ type: 'product', item })}
            savedProducts={savedMap}
            quizAnswers={effectiveQuizAnswers}
            matchOpts={matchOpts}
          />
        </PushLayer>
      )}
      {overlay?.type === 'why-match' && (
        <PushLayer key={`w-${overlay.item?.id}`} onBack={() => setOverlay(null)}>
          <WhyMatchScreen
            product={overlay.item}
            quizAnswers={effectiveQuizAnswers}
            matchOpts={matchOpts}
            onBack={() => setOverlay(null)}
            onUpdateHealth={() => { setOverlay(null); setIntakeMode('add'); setEditingHealthProfile(true); setScreen('quiz'); }}
            onAddNeed={(needId) => handleAddGoal(needId, { quiet: true })}
            onFixSafety={(step) => { setOverlay(null); nav.onEditIntakeStep(step); }}
            onViewDetails={() => setOverlay({ type: 'product', item: overlay.item })}
          />
        </PushLayer>
      )}
      {overlay?.type === 'profile' && (
        <AskContext.Provider value={nav.onAskAyna}>
        <ProfileFlow
          onUpdateIntake={authUser ? handleUpdateIntake : null}
          onUpdateIntakeLocal={handleUpdateIntake}
          onEditProfileAt={nav.onEditIntakeStep}
          healthConnected={health.connected}
          key={overlay.screen || 'hub'}
          initialScreen={overlay.screen || null}
          onClose={() => setOverlay(null)}
          theme={theme}
          onToggleTheme={setThemeMode}
          themeChoice={themeChoice}
          onSignOut={handleSignOut}
          onSignIn={() => openAuth('signin')}
          authUser={authUser}
          name={resolvedName}
          onNameChanged={(next) => updateSession({ userName: next })}
          ecosystemCount={myProducts.length}
          savedCount={Object.keys(savedMap || {}).length}
          quizAnswers={effectiveQuizAnswers}
          ownAnswers={lastQuizAnswers}
          myProducts={myProducts}
          matchProducts={suggestedEcosystemProducts}
          savedProducts={savedMap}
          onViewAlternative={handleViewAlternative}
          onBrowse={() => setScreen('browse')}
          // Founder, Nov 11 ("buttons take you to the wrong pages"): Products opens Your products, the same
          // page as Home's tile, not the old ecosystem intro.
          onGoEcosystem={() => { setOverlay(null); openMyProducts(); }}
          onOpenSaved={() => setScreen('saved')}
          personalizeWithData={personalizeWithData}
          onPersonalizeWithDataChange={setPersonalizeWithData}
          askAynaHistoryCount={askAynaHistory.length}
          onClearAskAynaHistory={() => setAskAynaHistory([])}
          textSizeIndex={textSizeIndex}
          onTextSizeChange={setTextSizeIndex}
          onEditProfile={() => { setIntakeMode('add'); setEditingHealthProfile(true); setScreen('quiz'); }}
          onRequestEcosystemReset={hasEcosystem ? () => setResetDialogOpen(true) : null}
          quizDraft={quizDraft}
          onResumeQuiz={resumeQuiz}
          onStartOverQuiz={startQuizOver}
          onAddGoal={handleAddGoal}
          onOpenRoutine={() => { setOverlay(null); setScreen('today'); }}
          onOpenMonthlyCheckin={() => setScreen('checkin')}
          readProgress={readProgress}
          onOpenProduct={(product) => growTransition(() => setOverlay({ type: 'product', item: product }), { target: 'product', from: 'img' })}
          onOpenArticle={(article) => { setReadArticleIds((ids) => ids.includes(article.id) ? ids : [...ids, article.id]); setOverlay({ type: 'article', item: article }); }}
          onOpenCommunity={(seed) => { setOverlay(null); setCommunitySeed({ ...seed, token: Date.now() }); setScreen('community'); }}
          recentAsks={askAynaHistory}
        />
        </AskContext.Provider>
      )}
      <AskAynaModal
        key={authUser?.id || 'anonymous'}
        open={askAynaOpen || (screen === 'ayna' && homeView === 'chat' && !overlay)}
        asTab={screen === 'ayna' && homeView === 'chat' && !askAynaOpen}
        // Home: the chat full screen with Back to Home; chat-first variant: the switch on top.
        renderHomeTop={chatFirst && screen === 'ayna' && !askAynaOpen ? (leading) => <HomeSwitch view={homeView} onChange={(v) => { setAskAynaOpen(false); setHomeView(v); }} leading={leading} /> : null}
        // Opened from Home's Ask ayna button the chat fills the screen with a Back to Home (TestFlight,
        // Nov 12: no visible way out of the chat). The chat-first Home keeps its switch instead.
        onBackHome={!chatFirst && screen === 'ayna' && homeView === 'chat' && !askAynaOpen ? () => setHomeView(homeRoot) : null}
        starters={askStarters}
        onStarter={(st) => nav.onAskAyna(st)}
        draft={askDraft}
        seed={askSeed}
        enabled
        profile={effectiveQuizAnswers}
        guide={guide}
        onGuideChange={updateGuide}
        recap={guideRecap}
        recapSources={guideSources}
        recapExportable={guideRecapExportable}
        recapAskable={guideRecapAskable}
        productNotes={productNotesFromRoutine(myProducts, authUser?.id ? session.routineOutcomesByUser?.[authUser.id] || {} : {})}
        allowGuideContext={personalizeWithData}
        onProfileUpdate={(answers) => updateSession({ lastQuizAnswers: answers })}
        chatHistory={askAynaHistory}
        onChatHistoryUpdate={setAskAynaHistory}
        name={resolvedName}
        onClose={screen === 'ayna' && homeView === 'chat' && !askAynaOpen ? null : () => setAskAynaOpen(false)}
        onNavigateToDiscovery={() => { setAskAynaOpen(false); setScreen('browse'); }}
        products={myProducts}
        matchOpts={matchOpts}
        focusProduct={overlay?.type === 'product' ? overlay.item : null}
        reads={rankedEcosystemReads}
        hasHealthData={!!authUser && health.connected.length > 0}
        resolveProduct={(id) => myProducts.find((p) => String(p.id) === String(id)) || browseProducts.find((p) => String(p.id) === String(id)) || null}
        // A product in the chat opens the quick sheet over it; the chat keeps its place.
        onOpenProduct={(product) => setSheetProduct(product)}
        onBrowse={(intent) => { setAskAynaOpen(false); setOverlay(null); setBrowseQuery(String(intent?.query || intent?.category || '').replace(/[-_]/g, ' ')); setScreen('browse'); }}
        onOpenDashboard={hasEcosystem ? () => { setAskAynaOpen(false); setOverlay(null); setScreen('today'); } : null}
        onOpenRead={(article) => { setAskAynaOpen(false); setReadArticleIds((ids) => ids.includes(article.id) ? ids : [...ids, article.id]); setOverlay({ type: 'article', item: article }); }}
        onViewRecommendations={() => { setAskAynaOpen(false); setScreen(hasEcosystem ? 'eco' : 'ecointro'); }}
        onRequireAuth={(feature) => requestAuth(feature || 'Ask ayna', () => { setScreen(screen); setAskAynaOpen(true); })}
      />
      {sheetProduct && (
        <ProductSheet
          key={sheetProduct.id}
          product={sheetProduct}
          onClose={() => setSheetProduct(null)}
          matchState={productMatchState(sheetProduct, effectiveQuizAnswers, matchOpts)}
          details={effectiveQuizAnswers ? getProductMatchDetailsForProduct(sheetProduct, effectiveQuizAnswers, null, matchOpts) : null}
          pregnancyFirst={pregnancyFirstFrom(effectiveQuizAnswers)}
          answers={effectiveQuizAnswers}
          onAsk={(q) => { setSheetProduct(null); nav.onAskAyna({ question: q }); }}
          saved={isSaved(sheetProduct.id)}
          onToggleSaved={handleToggleSaved}
          inRoutine={myProducts.some((p) => p.id === sheetProduct.id)}
          onAddToRoutine={handleAddToEcosystem}
          // "Read more": the full product page fills the sheet; Back returns to the sheet.
          renderFull={(item, back) => (
            <ProductDetailScreen
            userId={authUser?.id || null}
              onAddNeed={(needId) => handleAddGoal(needId, { quiet: true })}
              product={item}
              onBack={back}
              isSaved={isSaved(item.id)}
              onToggleSaved={() => handleToggleSaved(item)}
              isInEcosystem={myProducts.some((p) => p.id === item.id)}
              onAddToEcosystem={() => handleAddToEcosystem(item)}
              isOmitted={!!omittedProducts[item.id]}
              onToggleOmit={() => handleToggleOmit(item)}
              matchOpts={matchOpts}
              authUser={authUser}
              onRequireAuth={(feature) => requestAuth(feature || 'Ask ayna', () => {})}
              quizAnswers={effectiveQuizAnswers}
              ecosystemProducts={myProducts}
              onOpenProduct={(next) => setSheetProduct(next)}
              theme={theme}
              onToggleTheme={setThemeMode}
              themeChoice={themeChoice}
            />
          )}
        />
      )}
      </ProductSheetContext.Provider>
      {/* Same 14-day feedback survey as the website, only on resting screens. */}
      {/* Dec 15 (founder: "how are you liking ayna should be the Apple message to rate ayna, and it shouldn't show that early"):
          the app uses only Apple's rating prompt (utils/appReview.js, after 3+ days of use); the custom survey stays on the website. */}
      {!Capacitor.isNativePlatform() && <FeedbackPrompts key={realAuthUser?.id || 'guest'} user={realAuthUser} authLoading={authLoading} currentView={overlayType || askAynaOpen ? 'busy' : screen} safeViews={APP_FEEDBACK_SCREENS} />}
      {splash && <AppSplash onDone={endSplash} />}
      <OfflineBanner rootRef={rootRef} />
      {/* Nov 19: ask once. Dec 8 (founder): not as a website bar on the first screen; an app card once she is on a
          normal screen (not the landing page or sign-in), nothing else open, and the "where did you hear" step done. */}
      {!splash && <ConsentBanner app ready={APP_CONSENT_SCREENS.has(screen) && !overlayType && !askAynaOpen && !(authUser && !heardDismissed && shouldAskHeardAbout(authUser))} />}
      <GlobalToast variant="app" />
      {/* "Where did you hear about us?" once after sign-up, optional (onboarding audit #1). */}
      {authUser && !heardDismissed && screen !== 'signin' && shouldAskHeardAbout(authUser) && <HeardAboutPrompt variant="app" onDone={() => setHeardDismissed(true)} />}
      {/* Nov 16 (founder): right after sign-up (once the "where did you hear" step is done), offer the free Pro week. */}
      {freeLinkOpen && <FreeProductSheet onClose={() => setFreeLinkOpen(false)} onSignIn={() => { setFreeLinkOpen(false); openAuth('signup'); }} onStartQuiz={() => { setFreeLinkOpen(false); startQuizOver(); }} />}
      {authUser && screen !== 'signin' && !(!heardDismissed && shouldAskHeardAbout(authUser)) && Date.now() - Date.parse(authUser.created_at || 0) < 2 * 864e5 && <TrialOffer />}
      {/* Dec 15 (founder): new accounts get one "invite 3 friends" prompt once nothing else is open. */}
      {/* Dec 15: invite friends is its own screen after sign-up (PostSignupSteps), not a popup. */}
      {/* First-visit tips (src/mobile/tutorial): one overlay, reads data-tour anchors. */}
      <TutorialLayer userId={authUser?.id || null} accountCreatedAt={authUser?.created_at || null} ready={Boolean(lastQuizAnswers || hasEcosystem)} />
    </div>
  );
}
