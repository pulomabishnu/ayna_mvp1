import { saveDraft, draftKey } from '../../utils/community/composerDraft.js';
import { postFromRundown } from '../../utils/community/quickPost.js';
import { getSupabaseClient } from '../../utils/supabaseClient.js';
import { complementsFor, ownsProduct } from '../../matching/complements.js';
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildRundown, cyclePosition, sleepChange, todaySignals } from './buildRundown.js';
import { NEED_BY_ID } from '../../matching/ontology.js';
import { buildWeeklyRecap } from './weeklyRecap.js';
import RundownStory from './RundownStory.jsx';
import { markCardSeen, markNotUseful, markPeriodAnswer, markRundownHidden, markRundownViewed, markWeeklySeen, readRundownMemory, setRundownOwner, finishedRundown } from './rundownStore.js';
import { autoLaunchDecision, listenForExternalOpens, openedExternally, urlIsDeepLink } from './autoLaunch.js';
import { setTodayAskContext } from '../../utils/askToday.js';
import { getAskHealthPref } from '../../health/askHealthPref.js';
import { getProductById, getProductMatchDetailsForProduct, getRecommendations, getSelectedNeeds, useCatalogReady } from '../../data/catalog.js';
import { whyLine } from '../../utils/whyLine.js';
import { isBleedingEvaluation } from '../../utils/matchDisplay.js';
import { evidenceLevel } from '../pdp/evidenceLevel.js';
import { addDays } from '../../health/dailyLog.js';
import { trackToday } from '../../health/todayAnalytics.js';
import { localAt, RUNDOWN_HOUR, scheduleTodayReminder } from '../../health/todayReminders.js';
import { rememberedOnDevice, withoutRemembered } from '../../health/remembered.js';
import { withoutMedicines } from '../../health/medicineProduct.js';
import { readRoutinePrefs } from '../../health/routines.js';
import { onboardingDoneAt, onboardingJustFinished } from '../../health/onboardingSignal.js';
import './rundown.css';
import { getCampaignStatus } from '../freeProduct/campaignClient.js';
import { freeProductSteps } from '../../utils/freeProductSteps.js';
// The app's free-product flow (pick, claim, shipping), only loaded when she opens it from the rundown.
const FreeProductSheet = lazy(() => import('../../mobile/components/FreeProductSheet.jsx'));
import ItemMenu from '../today/ItemMenu.jsx';
import { rebookIfOn } from '../today/rundownPush.js';
import { planSummary, recordActivity, undoActivity, planFor } from '../../health/dayPlan.js';
import { routineFor, autoTickWalks, stepsToday } from '../../health/routine.js';
import { toggleDone } from '../../health/myGoals.js';
import { recordDose, undoDose } from '../../health/medications.js';
import { enteredSleepRows, readSleepEntries } from '../../health/sleepReport.js';
import { logStreak, logWeek } from '../../home/widgets/widgetData.js';
import { localDay as planDay } from '../../health/medications.js';

const REMIND_TEXT = {
  scheduled: 'We will send “Your daily rundown is ready.” tomorrow morning, if notifications are on in the ayna app.',
  signed_out: 'Sign in to get a reminder on your phone.',
  offline: 'You are offline, so we could not set the reminder.',
  error: 'We could not set the reminder. Try again in a moment.',
};

/**
 * Your Daily Rundown hero on Today, the story it opens, and the weekly recap
 * entry (UX spec 7 to 10). Self-contained: Today hands in what it already
 * has (the useToday result `t`, her answers, products, saved items) and the
 * handlers it can offer. A card with no handler simply has no button for it.
 */
export default function Rundown({
  t, userId = null, intake = null, products = [], saved = [], community = [], variant = 'app', matchOpts = undefined, healthProfile = null,
  onAsk, onSeeData, onOpenProduct, onWhyMatch, onToggleSaved, onCompare, onOpenRead, onExplore, onFindCare, onEditAnswers,
  // No profile yet: the Rundown card still leads Today and says how to get one.
  onSetUp,
  // A Community card's "Read the post".
  onOpenPost,
  // The app: when the daily rundown ends or she exits, onFinish({ starters, toChat })
  // hands the end-of-rundown questions to the ayna chat as its starters. toChat is
  // always false now (founder, Oct 27 13:51: finishing stays where she was; the
  // questions are the story's last card instead).
  onFinish,
  // The app's one-screen Home: the card only (the weekly recap is on the full dashboard).
  compact = false,
  // Website Today: the weekly recap's entry moves to the right column ("Your
  // week"); onWeekly(info | null) hands it the recap's real lines and opener.
  onWeekly = null,
  // Called when the story closes (Today shows the notification ask after her first Rundown).
  onClosed = null,
  // Dec 27 ayna sync: the community prompt card's "Write a post", and the routine nudge's "Change it".
  onWritePost = null,
  onOpenRoutine = null,
  // Dec 31 huddle (Eliz): her first name on the opening page.
  firstName = '',
}) {
  // Ticking a routine step in the story rebuilds the cards (the count and the week change).
  const [routineTick, setRoutineTick] = useState(0);
  const [memory, setMemory] = useState(() => { setRundownOwner(userId); return readRundownMemory(); });
  const [open, setOpen] = useState(null); // 'daily' | 'weekly' | null
  // Focus group, Nov 11: the page count changed under her ("9 of 10", then "9 of 9") because each
  // card she saw was written to memory and the rundown rebuilt without it. While it is open, build
  // from the memory as it was when she opened it; "Not useful" still hides a card in the story.
  const [memAtOpen, setMemAtOpen] = useState(memory);
  if (!open && memAtOpen !== memory) setMemAtOpen(memory);
  const catalogReady = useCatalogReady();
  const today = t.today;
  // Update #2 (Dec 27): the free-product card. Its real status from /api/campaign, signed in only.
  const [campaign, setCampaign] = useState(null);
  const [rewardSheet, setRewardSheet] = useState(null); // 'progress' | 'reward' (app)
  useEffect(() => {
    if (!userId) return undefined;
    let live = true;
    getCampaignStatus().then((s) => { if (live) setCampaign({ uid: userId, s: s || null }); }).catch(() => { if (live) setCampaign(null); });
    return () => { live = false; };
  }, [userId, today]);
  const reward = useMemo(() => {
    // Only her own status (an account switch never shows the last account's progress).
    const st = campaign?.uid === userId ? campaign.s : null;
    if (!userId || !st || st.error) return null;
    const r = freeProductSteps(st, { signedIn: true, hasQuiz: Boolean(intake) });
    return r.state === 'ready' || r.state === 'progress' ? r : null;
  }, [userId, campaign, intake]);

  // Her matches, scored by the one engine (no other source of a percent),
  // with the same inputs as Shop and the product page (health profile,
  // history), so the Rundown never shows a different number. Not what she
  // already has, said no to, tried without luck, saved (Saved has its own
  // card), or accessories (team direction 65; src/health/remembered.js).
  // Nov 9 (founder: "every day at least one new product, based on her health data"): what her data
  // says today (short sleep, pain, period, PMS, low mood, the days before her period) also asks the
  // one engine for those needs, even when she never picked them as goals. Same safety gates.
  const signalOptions = useMemo(() => {
    let sig = [];
    try { sig = todaySignals({ log: t.log, healthRows: t.healthRows, today, pos: cyclePosition(t.log, today) }); } catch { sig = []; }
    return [...new Set(sig.flatMap((x) => x.needs).map((id) => NEED_BY_ID[id]?.option).filter(Boolean))];
  }, [t.log, t.healthRows, today]);
  const matches = useMemo(() => {
    if (!catalogReady || (!intake && !signalOptions.length)) return [];
    const fh = intake?.fullHealthIntake || {};
    const own = fh.supportSelections || [];
    const extra = signalOptions.filter((o) => !own.includes(o));
    const withToday = extra.length ? { ...(intake || {}), fullHealthIntake: { ...fh, supportSelections: [...own, ...extra] } } : intake;
    const seen = new Set();
    const remembered = rememberedOnDevice({ tries: t.tries, saved: Object.fromEntries((saved || []).filter((p) => p?.id).map((p) => [p.id, true])), prefs: readRoutinePrefs() });
    // Nov 5 (founder): the Rundown suggests something NEW from her data, never what is already in her
    // ecosystem or already recommended to her there. Candidates are her best catalog matches (the one
    // engine, with her health data) minus everything in her ecosystem; she can add it or say no.
    const inEcosystem = new Set((products || []).map((p) => p?.id).filter(Boolean));
    let candidates = [];
    try { candidates = (intake ? getRecommendations(intake, healthProfile, matchOpts) || [] : []).filter((p) => p?.id && !inEcosystem.has(p.id)).slice(0, 40); } catch { candidates = []; }
    const scoredWith = new Map(candidates.map((p) => [p.id, intake]));
    if (withToday !== intake) {
      try { for (const p of (getRecommendations(withToday, healthProfile, matchOpts) || []).filter((x) => x?.id && !inEcosystem.has(x.id)).slice(0, 40)) if (!scoredWith.has(p.id)) { candidates.push(p); scoredWith.set(p.id, withToday); } } catch { /* her goals still count */ }
    }
    // No medicine as a Rundown pick (src/health/medicineProduct.js).
    return withoutMedicines(withoutRemembered(candidates, remembered)).filter((p) => p?.id && !seen.has(p.id) && seen.add(p.id)).map((product) => {
      let details = null;
      try { details = getProductMatchDetailsForProduct(product, scoredWith.get(product.id) || withToday, healthProfile, matchOpts); } catch { details = null; }
      if (!details || details.matchStatus !== 'scored' || !Number.isFinite(details.percent)) return null;
      if (details.recommendable === false || ['dismissed', 'tried', 'not_for_me'].includes(details.history)) return null;
      // Held back for safety: never a Rundown match (founder decision 3).
      if (details.eligibility === 'restricted' || details.restricted === true) return null;
      return { product, percent: details.percent, needId: details.needId, needSignal: details.needSignal || null, why: whyLine(product, details), evidence: evidenceLevel(product).level };
    }).filter(Boolean);
  }, [products, intake, catalogReady, t.tries, saved, healthProfile, matchOpts, signalOptions]);

  // Bleeding after menopause: a saved period or bleeding product is not
  // brought back on the Saved card (founder, Oct 24: no products for it).
  const savedForRundown = useMemo(() => {
    if (!intake || !catalogReady) return saved;
    return (saved || []).filter((product) => {
      try { return !isBleedingEvaluation(getProductMatchDetailsForProduct(product, intake, healthProfile, matchOpts)); } catch { return true; }
    });
  }, [saved, intake, catalogReady, healthProfile, matchOpts]);

  // Her goals in her own words, for the match card's title ("A match for your hot flashes goal").
  const needLabels = useMemo(() => {
    if (!intake || !catalogReady) return {};
    try { return Object.fromEntries(getSelectedNeeds(intake).map((n) => [n.id, n.phrase || n.label || ''])); } catch { return {}; }
  }, [intake, catalogReady]);
  // Goes with what she owns (founder, Nov 3: Saalt Cup -> Saalt Steamer). Not something she
  // already has or saved; the same safety gates as everything else (src/matching/complements.js).
  const complements = useMemo(() => {
    if (!catalogReady) return [];
    const exclude = new Set([...(products || []).filter(ownsProduct).map((p) => p.id), ...(saved || []).map((p) => p?.id).filter(Boolean)]);
    return complementsFor({
      owned: products || [], byId: getProductById, exclude,
      details: (p) => (intake ? getProductMatchDetailsForProduct(p, intake, healthProfile, matchOpts) : null),
    });
  }, [products, saved, intake, catalogReady, healthProfile, matchOpts]);
  const daily = useMemo(() => buildRundown({
    today, decision: t.decision, patterns: t.patterns, log: t.log, tries: t.tries,
    // Nights she typed (no watch) count too, only where nothing else recorded that night.
    healthRows: (() => { try { return [...(t.healthRows || []), ...enteredSleepRows(t.healthRows || [])]; } catch { return t.healthRows; } })(),
    matches, complements, saved: savedForRundown, reads: Boolean(onOpenRead), community,
    // The rest of memory stays as it was when she opened (cards don't reshuffle as she reads), but her answer to
    // "Are you still on your period?" is live: Nov 25 (founder: "you can't click yes"), it was saved but the card
    // never changed, because the rundown kept building from the copy taken when it opened.
    memory: memory.periodAnswers === memAtOpen.periodAnswers ? memAtOpen : { ...memAtOpen, periodAnswers: memory.periodAnswers }, hasProfile: Boolean(intake), needLabels,
    hormonalBC: Boolean(t.hormonalBC), postCycle: Boolean(t.postCycle), pregnant: Boolean(t.pregnant),
    reward,
    // Her day plan, read when the rundown builds (on this phone only).
    ...(() => { try { const y = new Date(); y.setDate(y.getDate() - 1); return { plan: planSummary(planDay()), planYesterday: planSummary(planDay(y), { now: new Date() }) }; } catch { return {}; } })(),
    // Dec 27 ayna sync: her day as Morning / Afternoon / Night. A planned walk ticks itself off at 7,000 steps.
    routine: (() => { try { const day = planDay(); autoTickWalks({ day, steps: stepsToday(t.healthRows || [], day) }); return routineFor(day, { healthRows: t.healthRows || [] }); } catch { return null; } })(),
    // Dec 30: her log streak and the last 7 days, for the end page (the same count as Home).
    streak: (() => { try { const st = logStreak(t.log, today); return { days: st.days, today: st.today, week: logWeek(t.log, today) }; } catch { return null; } })(),
    canPost: Boolean(onWritePost),
    // Dec 31 huddle: last night typed by hand keeps its page (she can change it); a product she uses, as a post idea.
    sleepTyped: (() => { try { return Boolean(readSleepEntries()[planDay()]); } catch { return false; } })(),
    myProduct: (() => { const p = (products || []).find((x) => x?.name && String(x.name).length <= 44); return p ? String(p.name) : null; })(),
    canPlan: Boolean(onOpenRoutine),
  }), [today, t.decision, t.patterns, t.log, t.tries, t.healthRows, matches, complements, savedForRundown, onOpenRead, community, memAtOpen, memory.periodAnswers, intake, needLabels, t.hormonalBC, t.postCycle, t.pregnant, reward, routineTick, onWritePost]); // eslint-disable-line react-hooks/exhaustive-deps
  const weekly = useMemo(() => buildWeeklyRecap({ today, log: t.log, tries: t.tries, patterns: t.patterns, saved }), [today, t.log, t.tries, t.patterns, saved]);
  const cards = open === 'weekly' ? weekly.cards : daily.cards;

  const [highlight, setHighlight] = useState(false);
  const start = (kind, { auto = false } = {}) => {
    const list = kind === 'weekly' ? weekly.cards : daily.cards;
    trackToday('rundown_opened', { kind, count: list.length, categories: [...new Set(list.map((c) => c.category))] });
    if (kind === 'weekly') markWeeklySeen(today);
    else { setMemory(markRundownViewed(today, { auto })); rebookIfOn(today); }
    setHighlight(false);
    setOpen(kind);
  };

  // Ask ayna reads today's picture from here (on this device only; see utils/askToday.js).
  useEffect(() => {
    const y = addDays(today, -1);
    const has = (e) => Boolean(e && ['pain', 'flow', 'pms', 'sleep', 'mood', 'skin'].some((f) => e[f] != null));
    const content = daily.cards.filter((c) => c.category !== 'frame');
    const weekChanges = weekly.cards.find((c) => c.key === 'weekly:changes')?.lines || [];
    setTodayAskContext({
      today,
      signals: {
        hasRundown: content.length > 0,
        hasYesterdayLog: has(t.log?.[y]),
        lowSleepOrEnergy: [t.log?.[today], t.log?.[y]].some((e) => e?.sleep === 1 || e?.mood === 1) || content.some((c) => c.explain?.kind === 'sleep'),
        hasRecentChanges: weekChanges.length > 0 || content.some((c) => c.category === 'change'),
        hasHistory: (t.tries || []).some((x) => x?.outcome),
      },
      // With what each item and card says, so "Ask why" and the card questions
      // are answered on this device too (askToday.js answerItemQuestion).
      focus: (t.decision?.items || []).map((it) => ({ title: it.title, reason: it.reason, body: it.body, tier: it.tier, sources: it.basis?.sources || [] })),
      rundown: content.map(({ category, title, changed, canDo, explain, body, reason, basisLine, ask, followUps, sources }) => ({ category, title, changed, canDo, explain, body, reason, basisLine, ask, followUps, sources })),
      log: { today: t.log?.[today] || null, yesterday: t.log?.[y] || null },
      recent: weekChanges,
    });
  }, [today, daily.cards, weekly.cards, t.log, t.tries, t.decision]);

  // The health dashboard's one-line "Today's Rundown · N things · Start" (HealthHome
  // RundownEntry): say how many cards there are, and start when it asks.
  const cardCount = daily.cards.filter((c) => c.category !== 'frame').length;
  useEffect(() => {
    const say = () => { try { window.dispatchEvent(new CustomEvent('ayna:rundown-state', { detail: { count: cardCount } })); } catch { /* old browser */ } };
    const go = () => { if (cardCount) start('daily'); };
    say();
    window.addEventListener('ayna:rundown-ask', say);
    window.addEventListener('ayna:rundown-start', go);
    return () => { window.removeEventListener('ayna:rundown-ask', say); window.removeEventListener('ayna:rundown-start', go); };
  }, [cardCount]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-launch: the first open of the day at or after 8 (autoLaunch.js).
  // Hidden for today from its "…" menu: no auto-open either (safety and care never hide).
  const heroRef = useRef(null);
  const hasContent = daily.cards.length > 0 && !(memory.hiddenDay === today && !daily.cards.some((c) => c.protected));
  useEffect(() => {
    listenForExternalOpens();
    const check = () => {
      if (document.visibilityState === 'hidden') return;
      // Backlog Nov 14 (M12: "it threw me back to the rundown after a few seconds"): coming back to the
      // app opens the rundown only if she is looking at it on Home, never over another page she has open.
      const el = heroRef.current;
      if (el && typeof el.checkVisibility === 'function' && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return;
      if (el) { const r = el.getBoundingClientRect(); if (r.width === 0 || r.right <= 0 || r.left >= window.innerWidth) return; }
      const mem = readRundownMemory();
      let reduced = false;
      try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { reduced = false; }
      // Never right after setup: the onboarding signal when this device has one
      // (set on "See my Today"), else the old guess from empty history.
      const firstTime = onboardingDoneAt()
        ? onboardingJustFinished({ hours: 12 })
        : !Object.keys(mem.shown || {}).length && !Object.keys(t.log || {}).some((d) => d < today);
      const decision = autoLaunchDecision({
        now: new Date(), today, surface: variant, hasContent, memory: mem, reducedMotion: reduced,
        externalOpen: openedExternally() || urlIsDeepLink(), firstTime,
        dialogOpen: Boolean(document.querySelector('[aria-modal="true"]')),
      });
      if (decision === 'open') {
        trackToday('rundown_opened', { kind: 'daily', count: daily.cards.length, categories: [...new Set(daily.cards.map((c) => c.category))] });
        setMemory(markRundownViewed(today, { auto: true }));
        rebookIfOn(today);
        setOpen('daily');
      }
      else if (decision === 'highlight') setHighlight(true);
    };
    const id = setTimeout(check, 600); // after the screen settles (and any deep link has landed)
    document.addEventListener('visibilitychange', check);
    return () => { clearTimeout(id); document.removeEventListener('visibilitychange', check); };
  }, [today, variant, hasContent]); // eslint-disable-line react-hooks/exhaustive-deps

  // End of the rundown: Ask about a card she just saw. Answers that need
  // her health data only get it when Ask's health switch is on.
  const askExtra = (f) => {
    const card = daily.cards.find((c) => c.key === f.cardKey);
    const text = card ? [card.title, card.changed, card.canDo].filter(Boolean).join(' ') : '';
    const context = text ? `From her Daily Rundown today: ${text}` : '';
    return { usesHealth: Boolean(context), buildContext: (on) => (on ? context : ''), context: getAskHealthPref()?.on ? context : '' };
  };
  // The closing card's questions, as the chat's starters for this session.
  const starters = () => (daily.cards.find((c) => c.kind === 'closing')?.followUps || []).map((f) => ({ question: f.question, cardKey: f.cardKey, ...askExtra(f) }));
  const finish = (toChat) => { if (open === 'daily' && onFinish) onFinish({ starters: starters(), toChat }); };
  const askFollowUp = onAsk ? (f) => {
    close({ seen: daily.cards.length, count: daily.cards.length });
    finish(false);
    onAsk(f.question, askExtra(f));
  } : undefined;
  const onSeen = useCallback((card) => { if (open === 'daily') markCardSeen(card, today); }, [open, today]);
  const onAction = (card, action) => trackToday('rundown_card_action', { kind: open, category: card.category, action });
  const close = ({ seen, count }) => {
    trackToday('rundown_closed', { kind: open, seen, count });
    setOpen(null);
    setMemory(readRundownMemory());
    onClosed?.();
  };

  // "Your week · 3 changes" (Today audit, issue 6): say what the row opens.
  const weekChanges = weekly.cards.find((c) => c.key === 'weekly:changes')?.lines || [];
  const weekStats = weekly.cards.filter((c) => c.kind === 'stat').map((c) => c.title);
  // The logged-days figure as data (Today's week bento draws it as dots).
  const weekLogged = weekly.cards.find((c) => c.key === 'weekly:days')?.figure || null;
  const weekLabel = weekChanges.length ? `Play your week recap · ${weekChanges.length} ${weekChanges.length === 1 ? 'change' : 'changes'}` : 'Play your week recap';
  const weekKey = weekly.cards.length ? `${weekLabel}|${weekStats.join('|')}|${weekChanges.join('|')}` : '';
  const onWeeklyRef = useRef(onWeekly);
  useEffect(() => { onWeeklyRef.current = onWeekly; });
  const startRef = useRef(null);
  useEffect(() => { startRef.current = start; });
  useEffect(() => {
    if (!onWeeklyRef.current) return;
    onWeeklyRef.current(weekKey ? { label: weekLabel, changes: weekChanges, stats: weekStats, logged: weekLogged, open: () => startRef.current?.('weekly') } : null);
  }, [weekKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const protectedToday = daily.cards.some((c) => c.protected);
  const hiddenToday = memory.hiddenDay === today && !protectedToday;
  const hide = (on) => { setMemory(markRundownHidden(today, on)); trackToday('rundown_card_action', { kind: 'daily', category: 'frame', action: on ? 'hide_today' : 'show_today' }); };
  const things = daily.cards.filter((c) => c.category !== 'frame').length;
  // Nov 3 (founder: "ugly, boring, sizes weird; make it worth looking at, informative without
  // wearables"): the card leads with today's real headline and three at-a-glance tiles from her
  // own data (cycle day, last night's sleep, check-ins this week), then the rest as plain rows.
  const content = daily.cards.filter((c) => c.category !== 'frame');
  const lead = content[0] || null;
  const glance = (() => {
    const out = [];
    const pos = cyclePosition(t.log || {}, today);
    if (pos && !t.hormonalBC && !t.postCycle && !t.pregnant) out.push({ k: 'cycle', n: `Day ${pos.cycleDay}`, l: pos.daysToNext > 0 ? `Period in about ${pos.daysToNext} ${pos.daysToNext === 1 ? 'day' : 'days'}` : 'Of your cycle', ring: Math.min(1, pos.cycleDay / Math.max(1, pos.avgLength)) });
    const sl = sleepChange(t.healthRows || [], today);
    if (sl) out.push({ k: 'sleep', n: `${Math.floor(sl.lastNight / 60)}h ${Math.round(sl.lastNight % 60)}m`, l: `Sleep · ${Math.abs(Math.round(sl.diff)) < 15 ? 'about your usual' : `${Math.abs(Math.round(sl.diff))} min ${sl.diff < 0 ? 'less' : 'more'} than usual`}` });
    const days = Array.from({ length: 7 }, (_, i) => addDays(today, -6 + i));
    const on = days.map((d) => Boolean(t.log?.[d] && Object.values(t.log[d]).some((v) => v != null)));
    const week = on.filter(Boolean).length;
    out.push({ k: 'checkins', n: `${week}/7`, l: week ? 'Days checked in' : 'Check in to start', dots: on });
    return out.slice(0, 3);
  })();
  const hasWearable = (t.healthRows || []).length > 0;
  const dateLine = new Date(`${today}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  if (!daily.cards.length && !weekly.cards.length) {
    if (intake || !onSetUp) return null;
    return (
      <section className={`ay-rd-hero${compact ? ' is-compact' : ''}`} aria-labelledby="ay-rd-hero-h">
        <div className="ay-rd-hero__card is-setup">
          <p className="ay-rd-hero__kicker">Today</p>
          <h2 id="ay-rd-hero-h">Your Daily Rundown</h2>
          <p>Your health in 60 seconds, and one new pick a day for what your data shows.</p>
          <button type="button" className="ay-rd-hero__go" onClick={onSetUp}>Create your health profile</button>
        </div>
      </section>
    );
  }
  return (
    <section ref={heroRef} className={`ay-rd-hero${compact ? ' is-compact' : ''}`} aria-labelledby="ay-rd-hero-h">
      {daily.cards.length > 0 && hiddenToday && (
        <p className="ay-rd-hero__hidden">Your Daily Rundown is hidden for today. <button type="button" onClick={() => hide(false)}>Show it</button></p>
      )}
      {daily.cards.length > 0 && !hiddenToday && (
        <div className={`ay-rd-hero__card${highlight ? ' is-new' : ''}`} data-tour="rundown-card">
          {highlight && <p className="ay-rd-hero__new">Ready for today</p>}
          <p className="ay-rd-hero__kicker">{protectedToday ? 'Something important today' : `Your daily rundown · ${dateLine}`}</p>
          <h2 id="ay-rd-hero-h">{lead?.title || 'Your daily rundown'}</h2>
          {!compact && glance.length > 0 && (
            <ul className="ay-rd-glance" aria-label="At a glance">
              {glance.map((g) => (
                <li key={g.k} className={`is-${g.k}`}>
                  {g.ring != null && <span className="ay-rd-ring" style={{ '--p': g.ring }} aria-hidden="true" />}
                  {g.k === 'sleep' && <span className="ay-rd-moon" aria-hidden="true" />}
                  <b>{g.n}</b><span>{g.l}</span>
                  {g.dots && <i className="ay-rd-dots" aria-hidden="true">{g.dots.map((d, i) => <i key={i} className={d ? 'is-on' : ''} />)}</i>}
                </li>
              ))}
            </ul>
          )}
          {!compact && content.length > 1 && (
            <ul className="ay-rd-rows" aria-label="Also in today's rundown">
              {content.slice(1).filter((c) => c.category !== 'win').slice(0, 4).map((c) => <li key={c.key} className={`is-${c.category}`}>{c.product?.image && <img className="ay-rd-rows__shelf" src={c.product.image} alt="" loading="lazy" />}<p><span>{c.kicker}</span>{c.title}</p></li>)}
            </ul>
          )}
          <button type="button" className="ay-rd-hero__go" onClick={() => start('daily')}>{things > 1 ? `Play my rundown · ${things} things` : 'Play my rundown'}</button>
          {!compact && !hasWearable && !protectedToday && variant !== 'app' && (
            <a className="ay-rd-connect" href="/health-data">
              <span><b>Make this sharper</b><small>Connect Apple Health or Oura for sleep and heart data. ayna Pro.</small></span>
              <svg className="ay-rd-connect__line" viewBox="0 0 52 24" aria-hidden="true"><polyline points="2,18 10,12 18,15 26,6 34,10 42,4 50,8" /></svg>
            </a>
          )}
          {!compact && !protectedToday && (
            <ItemMenu label="More for your Daily Rundown" className="is-rundown">
              <button type="button" onClick={() => hide(true)}>Hide today</button>
            </ItemMenu>
          )}
        </div>
      )}
      {weekly.cards.length > 0 && !compact && !onWeekly && (
        <button type="button" className="ay-rd-hero__week" onClick={() => start('weekly')}>
          <span><b>{weekLabel}</b></span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      )}
      {open && cards.length > 0 && (
        <RundownStory
          firstName={firstName}
          cards={cards}
          title={open === 'weekly' ? 'Your week on ayna' : 'Your daily rundown'}
          // Finishing or closing returns her to where she was (founder, Oct 27 13:51): Ask opens only
          // from a question on the story's last card. The questions still carry over as Ask's starters.
          onClose={(s) => { close(s); finish(false); if (finishedRundown(s)) { try { window.dispatchEvent(new CustomEvent('ayna:rundown-state', { detail: { completed: true, kind: open } })); } catch { /* old browser */ } } }}
          onSeen={onSeen}
          onAction={onAction}
          onCheckIn={(field, value) => t.saveLog(today, { [field]: value })}
          onPeriodAnswer={(answer) => {
            // "No, ended yesterday" is a real log answer (no flow today); "Yes"
            // and "Not sure" are kept for today on this device (rundownStore.js).
            if (answer === 'ended') t.saveLog(today, { flow: 'none' });
            setMemory(markPeriodAnswer(today, answer));
          }}
          onOutcome={(item, outcome) => t.recordOutcome(item, outcome)}
          onAsk={onAsk ? (q) => { close({ seen: 0, count: cards.length }); finish(false); onAsk(q); } : undefined}
          onAskFollowUp={open === 'daily' ? askFollowUp : undefined}
          onSeeData={onSeeData ? (d) => { close({ seen: 0, count: cards.length }); onSeeData(d); } : undefined}
          onWhyMatch={onWhyMatch || onOpenProduct ? (p) => { close({ seen: 0, count: cards.length }); (onWhyMatch || onOpenProduct)(p); } : undefined}
          onSave={onToggleSaved ? (p) => onToggleSaved(p) : undefined}
          onUnsave={onToggleSaved ? (p) => onToggleSaved(p) : undefined}
          onCompare={onCompare ? (p) => { close({ seen: 0, count: cards.length }); onCompare(p); } : undefined}
          onOpenRead={onOpenRead ? (id) => { close({ seen: 0, count: cards.length }); finish(false); onOpenRead(id); } : undefined}
          onOpenPost={onOpenPost ? (id) => { close({ seen: 0, count: cards.length }); finish(false); onOpenPost(id); } : undefined}
          onExplore={onExplore ? () => { close({ seen: 0, count: cards.length }); onExplore(); } : undefined}
          onFindCare={onFindCare}
          onToggleRoutine={(item) => {
            try {
              const day = planDay();
              const cur = planFor(day).find((x) => x.key === item.key);
              if (!cur) return;
              const done = cur.state === 'done';
              if (cur.type === 'activity') { if (done && cur.record) undoActivity(cur.record.id); else recordActivity({ activityId: cur.id, day, status: 'done' }); }
              else if (cur.type === 'goal') toggleDone(cur.id, day);
              else if (cur.type === 'med') { if (done && cur.record?.id) undoDose(cur.record.id); else recordDose({ medId: cur.id, day, time: cur.time, status: 'taken' }); }
              setRoutineTick((n) => n + 1);
            } catch { /* storage unavailable */ }
          }}
          // Text typed in the rundown goes into the Community composer's saved draft, so the composer opens with it in.
          // Dec 27 sync: posts straight from the rundown when she has a Community profile; otherwise the card offers the composer.
          onPostNow={userId ? async (text, { anonymous = false } = {}) => {
            let supabase = null; try { supabase = getSupabaseClient(); } catch { supabase = null; }
            const r = await postFromRundown({ supabase, userId, text, anonymous, topics: daily.cards.find((c) => c.kind === 'post')?.topics || [] });
            trackToday('rundown_post', { ok: r.ok, reason: r.ok ? null : r.reason, anonymous: Boolean(anonymous) });
            return r;
          } : undefined}
          onWritePost={onWritePost ? (text) => { if (text) saveDraft(draftKey('app', userId || 'guest'), { kind: 'post', body: text }); close({ seen: 0, count: cards.length }); finish(false); onWritePost(); } : undefined}
          onOpenRoutine={onOpenRoutine ? () => { close({ seen: 0, count: cards.length }); finish(false); onOpenRoutine(); } : undefined}
          onOpenReward={reward ? (stage) => {
            close({ seen: 0, count: cards.length }); finish(false);
            if (variant === 'app') setRewardSheet(stage);
            else if (typeof window !== 'undefined') window.location.assign(stage === 'reward' ? '/free-product/reward' : '/free-product');
          } : undefined}
          onNotUseful={(card, reason) => {
            setMemory(markNotUseful(card, reason, today));
            trackToday('rundown_card_action', { kind: open, category: card.category, action: 'not_useful' });
            if (reason === 'info_changed') onEditAnswers?.();
          }}
          onRemindTomorrow={open === 'daily' ? async () => REMIND_TEXT[await scheduleTodayReminder({ kind: 'rundown', sendAt: localAt(addDays(today, 1), RUNDOWN_HOUR) })] || REMIND_TEXT.error : undefined}
        />
      )}
      {rewardSheet && (
        <Suspense fallback={null}>
          <FreeProductSheet stage={rewardSheet} onClose={() => { setRewardSheet(null); getCampaignStatus().then((s) => setCampaign({ uid: userId, s: s || null })).catch(() => {}); }} />
        </Suspense>
      )}
    </section>
  );
}
