import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PillTabs, pillPanelProps } from '../../components/ui/ay/index.js';
import './today-views.css';
import { trackFeature } from '../../utils/featureUsage.js';

/**
 * Home's one toggle (founder Oct 26: "toggles instead of stacking"): Your
 * week (her metrics), Today (her 1 to 3 things and her log), Routine (her day
 * timeline). One view at a time; every panel stays mounted (hidden), so
 * nothing is removed. Her products are the shortcut tile above, so they are
 * not a view here. The chosen view is remembered for the session; with health
 * data the first view is Your week (the data leads, founder 21:46).
 */
const KEY = 'ayna_today_view_v1';
/** Fired to open Home › Routine (a plan reminder tap, "See it" after Add to routine). */
export const SHOW_ROUTINE_EVENT = 'ayna:show-routine';
const VIEWS = ['today', 'week', 'routine'];
const readView = (fallback) => { try { const v = sessionStorage.getItem(KEY); return VIEWS.includes(v) ? v : fallback; } catch { return fallback; } };
const saveView = (v) => { try { sessionStorage.setItem(KEY, v); } catch { /* private mode */ } };

export default function TodayViews({ today, week, routine, initial = 'today' }) {
  const tabs = [
    ...(week ? [{ id: 'week', label: 'Your week' }] : []),
    { id: 'today', label: 'For today' },
    { id: 'routine', label: 'Routine' },
  ];
  const [view, setView] = useState(() => readView(initial));
  const current = tabs.some((t) => t.id === view) ? view : tabs[0].id;
  const root = useRef(null);
  // Dec 16 (founder: "the routine page is so glitchy"): the panels have very different heights, so switching
  // made the page jump under her thumb. Keep the toggle exactly where it was on screen across the switch.
  const anchor = useRef(null);
  const pick = (v) => { if (v !== view) trackFeature('home', 'clicked', { element: v === 'routine' ? 'routine_tab' : v === 'week' ? 'week_tab' : 'today_tab' }); anchor.current = root.current?.getBoundingClientRect().top ?? null; setView(v); saveView(v); };
  useLayoutEffect(() => {
    const before = anchor.current;
    anchor.current = null;
    if (before == null || !root.current) return;
    const delta = root.current.getBoundingClientRect().top - before;
    if (Math.abs(delta) < 1) return;
    let el = root.current.parentElement;
    while (el && !(el.scrollHeight > el.clientHeight && /(auto|scroll)/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
    (el || document.scrollingElement)?.scrollBy({ top: delta, behavior: 'auto' });
  }, [current]);
  useEffect(() => {
    const show = () => { setView('routine'); saveView('routine'); window.setTimeout(() => root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
    window.addEventListener(SHOW_ROUTINE_EVENT, show);
    return () => window.removeEventListener(SHOW_ROUTINE_EVENT, show);
  }, []);
  return (
    <section ref={root} className="ay-tv" aria-label="Your day" data-tour="home-views">
      <PillTabs tabs={tabs} active={current} onChange={pick} label="Your day" idBase="ay-tv" />
      {week && <div {...pillPanelProps('ay-tv', 'week', current)} className="ay-tv__panel">{week}</div>}
      <div {...pillPanelProps('ay-tv', 'today', current)} className="ay-tv__panel">{today}</div>
      <div {...pillPanelProps('ay-tv', 'routine', current)} className="ay-tv__panel">{routine}</div>
    </section>
  );
}
