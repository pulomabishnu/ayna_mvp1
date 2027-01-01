import { useEffect, useMemo, useState } from 'react';
import RoutineGoals from '../../components/today/RoutineGoals.jsx';
import { syncEngagementNudges } from '../utils/engagementNudges.js';
import TodayScreen from './TodayScreen.jsx';
import DayPlan from '../../components/routine/DayPlan.jsx';
import EcosystemScreen from './EcosystemScreen.jsx';
import MobileHeader from '../components/MobileHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FinishQuizCard from '../../components/FinishQuizCard.jsx';
import LegalFooter from '../components/LegalFooter.jsx';
import TodayFeed from '../../components/today/TodayFeed.jsx';
import { openTodayLog } from '../../components/today/openLog.js';
import { buildDashboard } from '../../health/dashboard.js';
import { explainWeek, usesHormonalBC } from '../../health/weekInsights.js';
import { localToday } from '../hooks/useHealthData.js';
import HomeWidgets from '../../home/HomeWidgets.jsx';
import { glanceCharts } from '../../components/today/WeekBento.jsx';
import { findingTitle, usualBand } from '../../health/dashView.js';
import { logStreak } from '../../health/streak.js';
import { HomeHero, HomeHighlights, HomeShortcuts } from '../components/HomeHero.jsx';
import MetricSheet from '../components/MetricSheet.jsx';
import MonthSheet from '../components/MonthSheet.jsx';
import { buildInsights } from '../../health/insights.js';
import { comingUp } from '../../health/comingUp.js';
import { flowRowsFromLog, readLog, sleepFromLog } from '../../health/dailyLog.js';
import '../../styles/week-explained.css';
import TodayViews from '../components/TodayViews.jsx';
import StarterRoutine from '../../components/today/StarterRoutine.jsx';
import TodayPlan from '../../components/today/TodayPlan.jsx';
import RoutineTimeline from '../../components/routine/RoutineTimeline.jsx';
import '../ayna-home.css';
import HealthRefreshPrompt from '../../components/health/HealthRefreshPrompt.jsx';
import { trackFeature } from '../../utils/featureUsage.js';

/**
 * The app's centre tab, Home (team sync, Oct 25; founder, Oct 24 22:05):
 * dashboard first, on ONE phone screen with no scrolling. The "Ask ayna"
 * bar (its sheet has prompts from her data, the box and the mic), the Daily
 * Rundown card, 1 to 3 things for today (each the fact, then "Ask why"), one
 * health data / log row, and the rest one tap away:
 *   dashboard  everything else from Today (routine, the log, health data,
 *              More for you), Back to Home
 *   products   her matches and My ecosystem shelves, Back to Home
 *   chat       Ask ayna full screen (MobileApp draws AskAynaModal), Back to Home
 * Home stays mounted (hidden) under the chat and Products, so the Daily
 * Rundown still opens on its own each morning (autoLaunch.js). Only one
 * Today feed is ever mounted: the full dashboard replaces it while open.
 */
export default function AynaHomeScreen(props) {
  const {
    homeView = 'home', onHomeView, onAskAyna, hasEcosystem = false, myProducts = [], suggestedEcosystemProducts = [],
    quizDraft = null, onResumeQuiz, onStartOverQuiz, onStartQuiz, onBrowse, lastQuizAnswers = null, quizAnswers = null, matchOpts, authUser = null,
    onOpenProduct, onEditIntakeStep, onRetake, onUpdateIntake, savedProducts = {}, onToggleSaved, onOpenWhyMatch, articles = [], onOpenArticle,
    rundownCommunity = [], onOpenCommunityPost, onRundownFinish, healthInsightRows = [], healthSummary = null, healthConnectedCount = 0, onOpenHealthData, onConnectHealth,
    omittedProducts = {}, routineHave = {}, onAddGoal = null, onOpenSaved, onOpenCommunitySeed, recentAsks = [], readProgress = {},
  } = props;
  const goHome = () => onHomeView?.('home');
  // Founder, Nov 10 ("the period and symptom log doesn't take you anywhere"): logging is free and
  // happens right here on Home. It used to switch to the dashboard, which is behind ayna Pro.
  const logHere = () => openTodayLog('app');
  const openDashboard = (thenLog = false) => { onHomeView?.('dashboard'); if (thenLog) setTimeout(() => openTodayLog('app'), 400); };
  const hasProfile = Boolean(lastQuizAnswers || quizAnswers);
  // Nov 16 (founder: Your products was a blank page with no quiz): an old 'has ecosystem' flag alone isn't
  // something to show; without products or answers she gets the take-the-quiz page.
  const hasProducts = myProducts.length > 0 || (hasEcosystem && Boolean(lastQuizAnswers || quizAnswers));
  const today = localToday();
  const hbc = usesHormonalBC(quizAnswers);
  // Her own log (TodayFeed reports changes; the calendar saves into it too).
  const [dayLog, setDayLog] = useState(() => { try { return readLog(); } catch { return {}; } });
  // Nov 16 (founder): phone nudges (log tonight, come back, moving more than usual), re-planned as things change.
  const loggedToday = Boolean(dayLog?.[today] && Object.keys(dayLog[today]).some((k) => !['day', 'updatedAt', 'fieldAt'].includes(k) && dayLog[today][k] != null));
  const stepRows = useMemo(() => (healthInsightRows || []).filter((r) => r?.metric === 'steps').map((r) => ({ day: r.day, value: r.value })), [healthInsightRows]);
  useEffect(() => { syncEngagementNudges({ loggedToday, steps: stepRows }); }, [loggedToday, stepRows]);
  // Her synced rows, read the dashboard's way (30-day charts, 90-day usual band); nothing new is computed.
  // Founder, Nov 11: periods she logs on ayna count too, so the cycle dial works without another app.
  const data = useMemo(() => {
    const rows = [...(healthInsightRows || []), ...flowRowsFromLog(dayLog)];
    const w = buildDashboard(rows, { days: 30, today });
    const long = buildDashboard(rows, { days: 90, today });
    const all = w.groups.flatMap((g) => g.charts);
    const chartOf = (m) => all.find((c) => c.metric === m) || null;
    const bandOf = (m) => usualBand(long.groups.flatMap((g) => g.charts).find((c) => c.metric === m)?.points, today);
    const cycle = w.cycle?.cycleDay ? w.cycle : null;
    return { rows, cycle, chartOf, bandOf, charts: rows.length ? glanceCharts(w) : [] };
  }, [healthInsightRows, today, dayLog]);
  const { cycle, chartOf, bandOf, charts } = data;
  // Founder, Nov 11 ("I've been logging my sleep on ayna and it hasn't been showing"): with no watch
  // or ring, the Sleep dial shows her own sleep log for the last 7 days.
  const sleepLog = useMemo(() => sleepFromLog(dayLog, today), [dayLog, today]);
  // This week's highlights: the same findings as Your data (explainWeek), one sentence each with its chart.
  const highlights = useMemo(() => {
    if (!data.rows.length) return [];
    return explainWeek(data.rows, { today, cycle, estimate: null, hormonalBC: hbc, max: 5 }).insights.map((i) => {
      const c = chartOf(i.metric);
      return { id: i.id, metric: c ? i.metric : null, title: findingTitle(i), label: c ? (c.metric === 'sleep_minutes' ? 'Sleep' : c.metric === 'steps' ? 'Steps' : c.label) : 'Your week', chart: c, band: c ? bandOf(c.metric) : null };
    });
  }, [data, today, cycle, hbc, chartOf, bandOf]);
  // Her logging streak, from the days her log has entries (TodayFeed reports them).
  const [loggedDays, setLoggedDays] = useState([]);
  const onLogged = (days, log) => { setLoggedDays(days); setDayLog(log || {}); };
  const streak = logStreak(loggedDays, today);
  // "Your month" (the streak row opens it): the existing cycle estimate and coming-up dates, nothing new.
  const [monthOpen, setMonthOpen] = useState(false);
  // My health › Log today lands here with Your month open (Nov 16).
  useEffect(() => { const open = () => setMonthOpen(true); window.addEventListener('ayna:open-month', open); return () => window.removeEventListener('ayna:open-month', open); }, []);
  const monthData = useMemo(() => {
    if (!monthOpen) return null;
    // Her own period logs count too (founder, Nov 11), so the estimate works without another app.
    const rows = data.rows;
    const estimate = rows.length ? buildInsights(rows, { today }).sections.find((s) => s.id === 'cycle')?.estimate || null : null;
    return { estimate, coming: comingUp(cycle, estimate, today, { hormonalBC: hbc, hasProducts: myProducts.length > 0 }) };
  }, [monthOpen, data, today, cycle, hbc, myProducts.length]);
  // For today's insight: the first finding of her week. Sleep under her usual becomes a "Sleep better" topic.
  const todayInsight = useMemo(() => {
    const hl = highlights[0];
    if (!hl) return null;
    const sleepLow = highlights.find((x) => x.metric === 'sleep_minutes' && /under|less|short/i.test(x.title));
    if (sleepLow) return { topic: 'sleep', line: sleepLow.title, metric: 'sleep_minutes', label: 'Sleep' };
    return { topic: null, line: hl.title, metric: hl.metric, label: hl.label };
  }, [highlights]);
  // Things to add to her routine: her own matches (already cleared by the engine), minus what she has.
  const todayPicks = useMemo(() => {
    const mine = new Set(myProducts.map((p) => p.id));
    return (suggestedEcosystemProducts || []).filter((p) => p?.id && !mine.has(p.id) && !omittedProducts?.[p.id]).slice(0, 6);
  }, [suggestedEcosystemProducts, myProducts, omittedProducts]);
  const [goalsAdded, setGoalsAdded] = useState([]);
  // One metric's detail as a bottom sheet (the dials, the highlights and the week tiles all open it).
  const [sheet, setSheet] = useState(null);
  const openMetric = (m) => { if (m === 'cycle' ? cycle : m && chartOf(m)) setSheet(m); else openDashboard(); };
  // Backlog Nov 14 (M12: "Good afternoon, [first name]"): Google and Apple accounts carry the name as
  // given_name / full_name, not first_name, so Home showed no name for them.
  const meta = authUser?.user_metadata || {};
  const firstName = String(meta.first_name || meta.given_name || meta.full_name || meta.name || '').trim().split(/\s+/)[0] || '';
  const ask = (q, extra) => onAskAyna?.(typeof q === 'string' ? { question: q, ...(extra || {}) } : q);
  // feature_used { feature: 'home', element }: which part of Home she tapped (never what it showed).
  const tap = (element, fn) => (typeof fn === 'function' ? (...args) => { trackFeature('home', 'clicked', { element }); return fn(...args); } : fn);

  // One toggle, one view at a time (founder Oct 26 evening): nothing stacked, nothing removed.
  // TodayFeed keeps safety and care above it and hands in her 1 to 3 things for the Today view.
  // Home, in the order the founder ranked it (Oct 26 21:46): the hero (dials, Rundown bubble, streak),
  // then this week's highlights, then Your data / Your products, then one toggle. TodayFeed keeps safety
  // and care above all of this and hands in her 1 to 3 things for the Today view.
  const renderViews = ({ count, hasCheckIn, flags = {} }) => (
    <>
      <HomeHighlights items={highlights} today={today} onOpen={tap('highlight', openMetric)} />
      {/* Nov 15 (founder): what she adds in Edit sits up here with her charts, like Apple Health's Pinned, not at the bottom. */}
      <HomeWidgets
        title="Pinned"
        // The dials and Your week already show sleep; the default health row would repeat it (unless she chose it in Edit).
        // With no health data, the default row is just "Your log" again under the Check in row above (Oct 28 audit).
        hideDefault={charts.length || (!hasCheckIn && !healthConnectedCount) ? ['health'] : []}
        surface="app"
        userId={authUser?.id || null}
        data={{
          healthRows: healthInsightRows || [], healthSummary, healthConnectedCount, hormonalBC: usesHormonalBC(quizAnswers), quizAnswers,
          saved: Object.values(savedProducts || {}), myProducts,
          routineSource: { userId: authUser?.id || null, quizAnswers, matchOpts, products: myProducts, saved: savedProducts, omitted: omittedProducts },
          askHistory: recentAsks, readProgress, articles, newPosts: rundownCommunity,
        }}
        on={{
          ask: tap('pinned_ask', ask), openLog: tap('log', () => setMonthOpen(true)), // Nov 16: logs right here in a sheet; closing it leaves her where she was. openHealth: tap('health_data', authUser && onOpenHealthData ? onOpenHealthData : () => openDashboard()),
          connect: tap('connect_health', authUser ? onOpenHealthData || onConnectHealth : onConnectHealth), openProduct: tap('product', onOpenProduct), openSaved: tap('saved', onOpenSaved),
          openEcosystem: tap('your_products', () => onHomeView?.('products')), openRoutine: tap('routine', () => openDashboard()), openPost: tap('community_post', onOpenCommunityPost),
          openPlaylist: onOpenCommunitySeed ? tap('playlist', (playlistId) => onOpenCommunitySeed({ playlistId })) : null,
          openCommunity: onOpenCommunitySeed ? tap('community', () => onOpenCommunitySeed({})) : null, openArticle: tap('article', onOpenArticle),
        }}
      />
      <div data-tour="home-links">
        <HomeShortcuts cycle={cycle} sleep={chartOf('sleep_minutes')} products={myProducts} onData={tap('your_data', () => openDashboard())} onProducts={tap('your_products', () => onHomeView?.('products'))} />
      </div>
      {/* Founder, Nov 10: the set-up steps live on You, not Home (too crowded here). */}
      <TodayViews
        todayCount={count}
        initial="today"
        // Founder, Nov 11 ("less repetitive"): the dials and highlights already show her week, so
        // Home has no third copy of it; the full week is one tap away in Your data.
        routine={<><RoutineGoals today={today} log={dayLog} />{/* The one place for her day plan (Ameera, Nov 15: say each thing once). Goals show just above. */}<DayPlan includeGoals={false} heading="Today's plan" headingLevel={3} onAddProducts={!myProducts.length && onBrowse ? () => onBrowse() : null} /><StarterRoutine quizAnswers={lastQuizAnswers || quizAnswers} myProductIds={myProducts.map((p) => p.id)} onAddToRoutine={props.onAddToEcosystem || null} onOpenProduct={onOpenProduct} />{/* Nov 16: with no products yet, a second empty timeline under Today's plan repeated it; just the way to Shop. */}{myProducts.length > 0 ? <RoutineTimeline onRemove={props.onAddToEcosystem || null} suggested={suggestedEcosystemProducts} cycle={hbc ? null : cycle} userId={authUser?.id || null} quizAnswers={lastQuizAnswers || quizAnswers} matchOpts={matchOpts} products={myProducts} saved={savedProducts} omitted={omittedProducts} have={routineHave} onOpenRoutine={onHomeView ? () => onHomeView('products') : undefined} onOpenProduct={onOpenProduct} onCheckIn={() => openDashboard(true)} emptyAction={onBrowse ? <button type="button" className="ay-tv__more" onClick={() => onBrowse()}>Explore products</button> : null} /> : null}</>}
        today={<>
          {/* Founder, Nov 11: For today is insights and actions (goals, matched products, things to
              add to her routine) as a bento; the check-in itself lives in the period and symptom log. */}
          <TodayPlan entry={dayLog?.[today] || null} pregnant={Boolean(flags.pregnant)} postCycle={Boolean(flags.postCycle)}
            insight={todayInsight} picks={todayPicks} myProductIds={myProducts.map((p) => p.id)}
            onOpenLog={tap('log', () => setMonthOpen(true))} onOpenRead={tap('article', (id) => { const a = articles.find((x) => x.id === id); if (a) onOpenArticle?.(a); })}
            onExplore={onBrowse ? tap('explore', (q) => onBrowse(q)) : undefined} onOpenProduct={tap('product', onOpenProduct)} onAddToRoutine={tap('add_to_routine', props.onAddToEcosystem || null)}
            onAddGoal={onAddGoal ? tap('add_goal', (g, opts) => { onAddGoal(g, opts); setGoalsAdded((x) => [...x, g]); }) : null} goalsAdded={goalsAdded}
            onOpenInsight={todayInsight?.metric ? tap('insight', () => openMetric(todayInsight.metric)) : null}
            log={dayLog} today={today} name={firstName} onLogSaved={setDayLog} />
          {/* Focus group, Nov 11: a visible way to tell us. Nov 14: it is the pink Send app feedback pill in
              the footer of every page now, so Home no longer shows a second one here. */}
          {/* Founder, Nov 12 ("way too overcrowded"): For today is the plan above; the extra deck of
              cards under it is gone. Safety and care still show above For today. */}
        </>}
      />
    </>
  );

  if (homeView === 'dashboard') {
    return (
      <div className="ay-home" data-view="dashboard">
        <div className="ay-home__view">
          <TodayScreen {...props} homeTop={<MobileHeader onBack={goHome} />} />
        </div>
      </div>
    );
  }
  return (
    <div className="ay-home" data-view={homeView}>
      {homeView === 'products' && (
        <div role="region" aria-label="Your products" className="ay-home__view">
          {hasProducts
            ? <EcosystemScreen {...props} onBack={goHome} />
            : <div className="ayna-fresh-ecosystem eco-app">
              <MobileHeader onBack={goHome} />
              <h1 className="sr-only">Your products</h1>
              {quizDraft && onResumeQuiz
                ? <FinishQuizCard progress={quizDraft} onContinue={onResumeQuiz} onStartOver={onStartOverQuiz} />
                : <EmptyState art="spark" title={lastQuizAnswers ? 'Find your products' : 'Take the quiz to see your products'} body={lastQuizAnswers ? 'Add the products you use or like from Shop. ayna learns from them and suggests similar ones in your Daily Rundown.' : 'One minute of questions, and ayna shows the products that fit you, each with the reason why.'} actionLabel={lastQuizAnswers ? 'Explore Shop' : 'Take the quiz'} onAction={lastQuizAnswers ? () => onBrowse?.() : onStartQuiz} secondaryLabel={lastQuizAnswers ? null : 'Explore products'} onSecondary={() => onBrowse?.()} />}
              <LegalFooter />
            </div>}
        </div>
      )}
      <div className="ay-home__view ay-homescreen" hidden={homeView !== 'home'} data-tour="home">
        <MobileHeader />
        <h1 className="sr-only">Home</h1>
        {!hasProfile && quizDraft && onResumeQuiz && <FinishQuizCard progress={quizDraft} onContinue={onResumeQuiz} onStartOver={onStartOverQuiz} />}
        {/* The data is the hero (founder Oct 26 21:46): greeting, three dials, the Rundown bubble and her streak. */}
        <HomeHero name={firstName} today={today} cycle={cycle} hormonalBC={hbc} sleep={chartOf('sleep_minutes')} sleepLog={sleepLog} activity={chartOf('steps')}
          onOpenMetric={tap('dial', openMetric)} onConnect={tap('connect_health', authUser ? onOpenHealthData || onConnectHealth : onConnectHealth)} streak={streak} onLog={tap('streak_log', logHere)} onMonth={tap('calendar', () => setMonthOpen(true))}
          // Nov 16 (founder): the takeaway leaves the hero; the rundown opens with her week's findings.
          takeaway={null} />
        {/* "Is this still right?" for an old safety answer (src/health/healthRefresh.js). */}
        {authUser && quizAnswers && onUpdateIntake && <HealthRefreshPrompt variant="app" quizResults={quizAnswers} onSave={onUpdateIntake} onUpdate={onEditIntakeStep || null} />}
        {/* .ay-hd: the dashboard's own tokens and card styles, as on the full dashboard. */}
        <div className="ay-hd ay-homefeed">
        {/* Picture first (founder Oct 26 16:43): with health data, her week as a bento of real charts; else the hero art. */}
        <TodayFeed
          firstName={firstName}
          compact
          variant="app"
          userId={authUser?.id || null}
          intake={quizAnswers}
          healthRows={healthInsightRows || []}
          cycle={cycle}
          hormonalBC={usesHormonalBC(quizAnswers)}
          products={[...myProducts, ...suggestedEcosystemProducts]}
          onOpenProduct={tap('product', onOpenProduct)}
          onAsk={tap('ask_why', ask)}
          onEditAnswers={onEditIntakeStep || onRetake}
          onSaveToProfile={onUpdateIntake || null}
          matchOpts={matchOpts}
          saved={Object.values(savedProducts || {})}
          onToggleSaved={tap('save', onToggleSaved)}
          onWhyMatch={tap('why_match', onOpenWhyMatch)}
          onOpenRead={tap('article', (id) => { const a = articles.find((x) => x.id === id); if (a) onOpenArticle?.(a); })}
          onExplore={onBrowse ? tap('explore', () => onBrowse()) : undefined}
          onAddGoal={tap('add_goal', onAddGoal)}
          onSetUp={!hasProfile && !quizDraft ? tap('take_quiz', onStartQuiz) : undefined}
          community={rundownCommunity}
          onOpenPost={tap('community_post', onOpenCommunityPost)}
          onWritePost={onOpenCommunitySeed ? tap('write_post', () => onOpenCommunitySeed({ kind: 'post' })) : undefined}
          onOpenRoutine={tap('routine', () => openDashboard())}
          onRundownFinish={onRundownFinish}
          // Rundown details and the log open right here on Home (founder, Nov 10: no dead end behind Pro).
          homeLog
          moreHeading={false}
          renderViews={renderViews}
          onLogged={onLogged}
        />
        </div>
        {/* Founder call, Nov 14 (Puloma): the privacy policy belongs at the bottom of Home, where her data shows. */}
        <LegalFooter />
      </div>
      {monthOpen && monthData && (
        <MonthSheet today={today} rows={data.rows} log={dayLog} cycle={cycle} estimate={monthData.estimate} coming={monthData.coming} hormonalBC={hbc}
          onLog={() => { setMonthOpen(false); logHere(); }} onSaved={setDayLog} onClose={() => setMonthOpen(false)} />
      )}
      {sheet && (
        <MetricSheet metric={sheet} today={today} cycle={cycle} hormonalBC={hbc} bandOf={bandOf}
          chartFor={(m, n) => buildDashboard(data.rows, { days: n, today }).groups.flatMap((g) => g.charts).find((c) => c.metric === m) || null}
          areaLabel="in Your data" onSeeArea={() => openDashboard()} onClose={() => setSheet(null)} />
      )}
    </div>
  );
}
