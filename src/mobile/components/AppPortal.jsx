import { createPortal } from 'react-dom';

/* Dec 15 (TestFlight: the tab bar covered the bottom of the invite and free product sheets): full-screen sheets
   render at the top of the app (the .ayna-mobile root), outside any screen's stacking context, so their z-index
   puts them above the tab bar. */
export default function AppPortal({ children }) {
  if (typeof document === 'undefined') return children;
  const root = document.querySelector('.ayna-mobile') || document.body;
  return createPortal(children, root);
}
