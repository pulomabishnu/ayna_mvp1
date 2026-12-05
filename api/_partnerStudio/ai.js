/**
 * Ask ayna and Analyze for Brand Studio (POST /api/partner-studio).
 *
 * The model only ever sees what the brand's own dashboard shows: aggregate
 * product counts (different people per product), category shares, the brand's
 * matching, evidence and opportunity summaries, and the text of the panel or
 * page the brand asked about. No shopper, answer, search, health or wearable data exists in
 * this payload, so none can reach the model. Questions are not stored.
 */
import { brandIntel } from '../../src/partnerStudio/engine/intel.js';
import { callWithFallback, parseProviderOrder, providerConfigured, withNamingNote, LlmError } from '../_llm.js';

const MAX_Q = 600;
const MAX_TEXT = 9000;
const MAX_TURNS = 6;

const clip = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

/** Compact facts about one brand from the payload the brand is allowed to see. */
export function brandFacts(payload) {
  const brand = payload?.brand?.name || '';
  const cat = payload?.catalog || [];
  const eng = (p) => ({ seen: p.eng?.seen || 0, opened: p.eng?.opened || 0, buy: p.eng?.buy || 0 });
  const mine = cat.filter((p) => p.brand === brand).map((p) => ({ name: p.name, category: p.category, partner: !!p.partner, ...eng(p) }));
  const myCats = [...new Set(mine.map((p) => p.category))];
  const categories = myCats.map((c) => {
    const ps = cat.filter((p) => p.category === c);
    const by = new Map();
    for (const p of ps) { const r = by.get(p.brand) || { brand: p.brand, partner: !!p.partner, opened: 0, buy: 0, products: 0 }; const e = eng(p); r.opened += e.opened; r.buy += e.buy; r.products += 1; by.set(p.brand, r); }
    const brands = [...by.values()].sort((a, b) => b.opened - a.opened);
    const total = brands.reduce((a, r) => a + r.opened, 0);
    return { category: c, products: ps.length, brands: brands.length, productViews: total, top: brands.slice(0, 6), you: by.get(brand) || null };
  });
  // Brand intelligence from real listings, matching rules and claim research (no simulation).
  const intel = brandIntel(payload, brand);
  const matching = { products: intel.eligibility.total, fullReach: intel.eligibility.eligible, limited: intel.eligibility.limited, notRecommended: intel.eligibility.notEligible, issues: intel.eligibility.groups.map((g) => ({ issue: g.title, products: g.products.length, fix: g.fix })) };
  const evidence = { claims: intel.evidence.claims, citeProductStudy: intel.evidence.productStudy, citeIngredientResearch: intel.evidence.ingredientStudy, unnamedSource: intel.evidence.unnamed, nothingCited: intel.evidence.none, review: intel.evidence.review || 'not researched yet' };
  const opportunities = intel.opportunities.slice(0, 6).map((o) => ({ title: o.title, found: o.found, todo: o.todo }));
  return { brand, period: 'Aug 29 to Nov 27, 2026 for activity counts', yourProducts: mine, categories, matching, evidence, opportunities };
}

export const SYSTEM = withNamingNote([
  'You are ayna, the analyst inside ayna Brand Studio. Brand Studio shows women\'s health brands what ayna knows about their products: how ayna\'s matching rules treat each listing, what their product pages claim and cite, how they compare with similar products, and real shopper activity on ayna.',
  'You speak to a brand\'s marketing or ecommerce lead. Be specific, commercial and practical, like a sharp category analyst. Plain words, short sentences, no jargon, no hype, no emojis, no em dashes.',
  'Use ONLY the numbers in the DATA and PAGE sections. Never invent, estimate or extrapolate a number. If something isn\'t in the data, say ayna doesn\'t track it yet.',
  'Metric names: Product appearances, Product views, Website page views, Clicks to retailer, Click-through rate (clicks to retailer divided by product views). A click to a retailer is never a purchase or a sale.',
  'Counts are different people per product. Numbers are small; when a count is under 30, say so once and treat it as direction, not proof.',
  'Matching describes eligibility: who a product can be shown to under ayna\'s rules. It is not ranking, recommendations or demand. Claim research describes what a page cites, never whether a product works, and is a draft until ayna reviews it.',
  'Never give medical advice or judge whether a product works. Never suggest removing safety rules to win selections. Partner status never changes rankings.',
  'Format: start with a one-sentence headline answer in bold. Then 2 to 4 short bullet points with the specific numbers that support it. Then a line starting "Do next:" with one or two concrete actions the brand can take on ayna (for example confirm an allergen, correct a listing fact, name the source behind a claim). Keep it under 170 words.',
].join('\n'));

/** Validate and build the prompt. Pure, so it is testable. */
export function buildPrompt(body, payload) {
  const mode = body?.mode === 'analyze' ? 'analyze' : 'ask';
  const question = clip(body?.question, MAX_Q);
  if (mode === 'ask' && !question) return { error: 'empty_question' };
  const page = clip(body?.context?.page, 80);
  const filters = clip(body?.context?.filters, 200);
  const text = clip(body?.context?.text, MAX_TEXT);
  const title = clip(body?.context?.title, 120);
  const history = (Array.isArray(body?.history) ? body.history : []).slice(-MAX_TURNS)
    .filter((t) => t && (t.role === 'user' || t.role === 'assistant'))
    .map((t) => `${t.role === 'user' ? 'Brand' : 'ayna'}: ${clip(t.content, 1200)}`);
  const facts = brandFacts(payload);
  const ask = mode === 'analyze'
    ? `Analyze the "${title || page}" section shown in PAGE for ${facts.brand}. Say what it shows, what stands out against competitors or averages, what it means for the brand commercially, and what to do next.${question ? ` The brand also asked: ${question}` : ''}`
    : question;
  const prompt = [
    `DATA (aggregate, brand view, ${facts.period}):`,
    JSON.stringify(facts),
    page || text ? `PAGE: ${page}${title ? ` / ${title}` : ''}${filters ? ` (filters: ${filters})` : ''}\n${text}` : '',
    history.length ? `CONVERSATION SO FAR:\n${history.join('\n')}` : '',
    page || text ? 'PAGE shows the brand\'s current filters (period, category, comparison). When PAGE and DATA differ, use the PAGE numbers and say which period they cover.' : '',
    `REQUEST: ${ask}`,
  ].filter(Boolean).join('\n\n');
  // What the brand typed and saw, so PRISM shows the conversation, not the rendered prompt.
  const said = mode === 'analyze' ? `Explain: ${title || page || 'this page'}${question ? ` (${question})` : ''}` : question;
  const turns = (Array.isArray(body?.history) ? body.history : []).slice(-MAX_TURNS)
    .filter((t) => t && (t.role === 'user' || t.role === 'assistant'))
    .map((t) => ({ role: t.role, content: clip(t.content, 1200) }));
  return { mode, prompt, messages: [...turns, { role: 'user', content: said }], brand: facts.brand };
}

export const aiConfigured = () => ['anthropic', 'openai'].some((p) => providerConfigured(p));

export async function answerAi(body, payload, { call = callWithFallback } = {}) {
  const built = buildPrompt(body, payload);
  if (built.error) return { status: 400, body: { error: built.error } };
  if (!aiConfigured() && call === callWithFallback) return { status: 503, body: { error: 'ai_unavailable' } };
  try {
    const order = parseProviderOrder('PARTNER_STUDIO_LLM_ORDER', 'anthropic,openai');
    const sessionId = typeof body?.conversationId === 'string' && body.conversationId ? body.conversationId.slice(0, 80) : undefined;
    const r = await call(order, { system: SYSTEM, prompt: built.prompt, maxTokens: 700, temperature: 0.2, timeoutMs: 25000, maxAttempts: 2, trace: { name: `brand-studio-ask-${built.mode}`, sessionId, messages: built.messages } });
    return { status: 200, body: { answer: String(r.text || '').trim(), mode: built.mode } };
  } catch (e) {
    console.error('[partner-studio ai]', e instanceof LlmError ? `${e.provider} ${e.status}` : e?.message);
    return { status: 502, body: { error: 'ai_failed' } };
  }
}
