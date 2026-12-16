/**
 * Dec 15 app sync ("pressing the top bar should scroll back up"): a tap on a screen's top bar, or in the status bar
 * strip, scrolls the page back to the top, like iOS apps do. The app's screens scroll inside their own containers,
 * so iOS's built-in status-bar tap doesn't reach them. Taps on buttons, links and fields in the bar keep working.
 */
const BAR = 'header, .am-top, .ay-shop-titlebar, [class*="-header"]:not([class*="-header-"]), [class*="topbar"], [data-tap-top]';
const INTERACTIVE = 'button, a, input, textarea, select, label, [role="button"], [role="tab"], [role="switch"], summary';

export function shouldScrollToTop(target, clientY, topInset = 0) {
  if (!target || typeof target.closest !== 'function') return false;
  if (target.closest(INTERACTIVE)) return false;
  if (target.closest('[role="dialog"], .pro-sheet, .fpq')) return false;
  if (clientY <= topInset + 20) return true;
  // Only a bar at the top of the screen (a card's own header further down never scrolls the page).
  const bar = target.closest(BAR);
  return Boolean(bar && bar.getBoundingClientRect().top < topInset + 100 && clientY < topInset + 160);
}

export function scrollAllToTop(root) {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduce ? 'auto' : 'smooth';
  const els = [document.scrollingElement, ...(root ? root.querySelectorAll('*') : [])].filter(Boolean);
  let moved = false;
  for (const el of els) {
    if (el.scrollTop > 0 && el.scrollHeight > el.clientHeight + 4) {
      const oy = el === document.scrollingElement ? 'auto' : getComputedStyle(el).overflowY;
      if (oy === 'auto' || oy === 'scroll' || el === document.scrollingElement) { el.scrollTo({ top: 0, behavior }); moved = true; }
    }
  }
  return moved;
}

export function installTapToTop() {
  if (typeof document === 'undefined') return () => {};
  const inset = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat') || '0') || 47;
  const onClick = (e) => {
    const root = e.target?.closest?.('.ayna-mobile');
    if (root && shouldScrollToTop(e.target, e.clientY, inset())) scrollAllToTop(root);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
