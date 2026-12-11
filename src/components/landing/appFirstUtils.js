import { useEffect } from 'react';
import { motionOff } from '../../utils/motion.js';
import { AYNA_APP_URL } from '../AppOnlySheet.jsx';

/* Shared by AppFirst.jsx and its tests (Website Update #1, Dec 10). */

export const APP_LINK = `${AYNA_APP_URL}?ct=website`;

/** 'ios' | 'android' | 'desktop'. Server render and tests: 'desktop'. iPads that report a Mac
 *  user agent are told apart by touch points. */
export function deviceKind(ua = typeof navigator === 'undefined' ? '' : navigator.userAgent, touch = typeof navigator === 'undefined' ? 0 : navigator.maxTouchPoints) {
  const s = String(ua || '');
  if (/android/i.test(s)) return 'android';
  if (/iphone|ipad|ipod/i.test(s) || (/macintosh/i.test(s) && Number(touch) > 1)) return 'ios';
  return 'desktop';
}

/** The members line from the live count, only from 100 up (a small number reads as "nobody uses this", NN/g). */
export function membersLine(n) {
  return Number.isFinite(n) && n >= 100 ? `Join ${n}+ members on ayna` : null;
}

/** Sections fade up a little as they scroll in, once (her ask, Dec 10: "add animations").
 *  Everything is visible without JS, under reduced motion and with Pause motion on. */
export function useAfReveal(rootRef, deps = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined' || motionOff()) return undefined;
    const els = [...root.querySelectorAll('.af-rise:not(.is-in)')];
    if (!els.length) return undefined;
    root.classList.add('af-anim');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
