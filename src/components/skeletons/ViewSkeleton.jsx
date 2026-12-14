import React, { useEffect, useState } from 'react';
import './skeletons.css';
import { shouldAutoReload } from './skeletonReload.js';

/**
 * Generic page skeleton used as the Suspense fallback for lazy-loaded views
 * and as the ecosystem data-loading placeholder. Calm blocks in the brand
 * palette instead of a bare "Loading…" line or a blank screen.
 *
 * Also owns the "never spin forever" rule: after `slowAfterMs` it names what
 * is slow and, when the caller provides `onRetry`, offers a retry. It only
 * ever REPLACES the placeholder copy; it never clears any data.
 *
 * Dec 14 (Website Update #1, AYNA-390 "yellow bars / infinite loading"): as a Suspense fallback there is
 * no onRetry, so a hung code download (Safari, older iPhones, a stale deploy) left the bars up forever.
 * Now it offers Reload, and after `autoReloadMs` reloads once by itself (at most once a minute per tab,
 * so it can never loop).
 */
const reloadPage = () => { try { window.location.reload(); } catch { /* no window */ } };
export default function ViewSkeleton({
  label = 'Loading',
  cards = 0,
  lines = 3,
  slowAfterMs = 8000,
  onRetry = null,
  autoReloadMs = 20000,
}) {
  const [slow, setSlow] = useState(false);
  const retry = onRetry || reloadPage;

  useEffect(() => {
    if (onRetry || !autoReloadMs) return undefined;
    const t = setTimeout(() => { if (shouldAutoReload()) reloadPage(); }, autoReloadMs);
    return () => clearTimeout(t);
  }, [onRetry, autoReloadMs]);

  useEffect(() => {
    if (!slowAfterMs) return undefined;
    const t = setTimeout(() => setSlow(true), slowAfterMs);
    return () => clearTimeout(t);
  }, [slowAfterMs]);

  return (
    <div className="ay-skel" role="status" aria-label={label}>
      <div className="ay-skel__bar is-title" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`ay-skel__bar ${i === lines - 1 ? 'is-short' : 'is-sub'}`} />
      ))}
      {cards > 0 && (
        <div className="ay-skel__grid">
          {Array.from({ length: cards }).map((_, i) => (
            <div key={i} className="ay-skel__card" />
          ))}
        </div>
      )}
      <div className="ay-skel__status" aria-live="polite">
        {slow ? (
          <>
            This is taking longer than usual.
            <button type="button" className="ay-skel__retry" onClick={retry}>{onRetry ? 'Retry' : 'Reload'}</button>
          </>
        ) : (
          `${label}…`
        )}
      </div>
    </div>
  );
}
