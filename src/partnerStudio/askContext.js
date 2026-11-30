/* Shared pieces for Ask ayna and the Analyze buttons. */
import { createContext, useContext } from 'react';

/** Panels call analyze({ title, el }) to send their own content to Ask ayna. */
export const AnalyzeContext = createContext(null);
export const useAnalyze = () => useContext(AnalyzeContext);

/** Suggested questions per section, so the first click is always useful. */
const SUGGEST = {
  overview: ['How am I doing this period?', 'Who is beating me, and why?', 'What should I fix first?', 'Which product should I push?'],
  products: ['Which product has the best click-through rate, and why?', 'Which products get views but no clicks?', 'How do my products compare with the category average?', 'What would move my click-through rate?'],
  market: ['Which category should I grow in?', 'Who leads my categories and by how much?', 'Is there a category I should enter?', 'How does my share compare with the average competitor?'],
  share: ['Why am I not in more top 3s?', 'Which shopper needs am I winning?', 'Would a lower price help?', 'Who wins the scenarios I lose?'],
  losses: ['What is the quickest fix?', 'Why is my match score too low?', 'What are shelf variety rules?', 'Which product loses the most?'],
  default: ['How am I doing overall?', 'What should I fix first?', 'Who is beating me?', 'Where am I strongest?'],
};
const SECTION = { discovery: 'products', readiness: 'products', infogaps: 'products', edit: 'products', competitors: 'market', advantage: 'market', retail: 'market', recalls: 'market', needs: 'share' };
export const suggestionsFor = (view) => SUGGEST[view] || SUGGEST[SECTION[view]] || SUGGEST.default;

/** Visible text of a panel or page, numbers included, for Analyze. SVG labels count; hover titles don't. */
export function textOf(el, max = 9000) {
  if (!el) return '';
  const clone = el.cloneNode(true);
  clone.querySelectorAll('button, select, input, textarea, title, .ps-tip-pop, details:not([open]) > :not(summary)').forEach((n) => n.remove());
  return String(clone.innerText || clone.textContent || '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
}
