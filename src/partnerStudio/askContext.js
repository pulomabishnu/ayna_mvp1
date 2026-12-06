/* Shared pieces for Ask ayna and the Analyze buttons. */
import { createContext, useContext } from 'react';

/** Panels call analyze({ title, el }) to send their own content to Ask ayna. */
export const AnalyzeContext = createContext(null);
export const useAnalyze = () => useContext(AnalyzeContext);

/** Suggested questions per section, so the first click is always useful. */
const SUGGEST = {
  overview: ['How am I doing this period?', 'Who is beating me, and why?', 'What should I fix first?', 'Which product should I push?'],
  // Listing questions work with no traffic; click-through ones only once a brand has 30+ views.
  products: ['Which listing should I fix first?', 'What is holding back my lowest-scoring product?', 'Which safety facts are missing, and why do they matter?', 'How do my listings compare with my category?'],
  matching: ['What is holding back my products?', 'Which fix reaches the most shoppers?', 'Who can’t my products be recommended to, and why?', 'What should I fix first?'],
  evidence: ['Which claims have no source?', 'How does my evidence compare with my category?', 'What could I send to strengthen my claims?', 'What should I fix first?'],
  performance: ['How am I doing this period?', 'Which products get views but no clicks?', 'How do shoppers find my products?', 'What should I fix first?'],
  market: ['Which category should I grow in?', 'Who leads my categories and by how much?', 'Is there a category I should enter?', 'How does my share compare with the average competitor?'],
  share: ['Why am I not in more top 3s?', 'Which shopper needs am I winning?', 'Would a lower price help?', 'Who gets picked when I don’t?'],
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
