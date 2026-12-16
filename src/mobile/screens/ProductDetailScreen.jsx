import { repeatsName } from '../../utils/productCardFacts.js';
import { useEffect, useMemo, useRef, useState } from 'react';
import IngredientCheck from '../../components/pdp/IngredientCheck.jsx';
import BrandStrip from '../../components/ui/ay/BrandStrip.jsx';
import { trackApp } from '../utils/appAnalytics.js';
import { productIdentity, countBuyClick } from '../../utils/productEventProps.js';
import { PANEL_ICONS } from '../components/pdpIcons.jsx';
import { ALL_PRODUCTS, getProductMatchDetailsForProduct } from '../../data/products.js';
import { matchPercentFor } from '../utils/matchScore.js';
import { getSupabaseClient } from '../../utils/supabaseClient.js';
import { renderMarkdownLite } from '../../utils/renderMarkdownLite.jsx';
import WhyMatchScreen from './WhyMatchScreen.jsx';
import ProductHabits from '../habits/ProductHabits.jsx';
import { isBleedingEvaluation } from '../../utils/matchDisplay.js';
import { whyLine } from '../../utils/whyLine.js';
import ProductEvidence from '../../components/pdp/ProductEvidence.jsx';
import AskQuick from '../../components/pdp/AskQuick.jsx';
import { SafetyLine, MatchLockup, PriceRow, AskPanel } from '../../components/pdp/PdpParts.jsx';
import ProductVideos from '../../components/pdp/ProductVideos.jsx';
import { costPerUse, highlightsFor, metaLineFor, matchBreakdownFor, retailerOf } from '../../components/pdp/decision.js';
import { trackPdpRetailerClicked, eventSurface } from '../../utils/analyticsEvents.js';
import { haptic } from '../../utils/haptics.js';
import { buyModel } from '../../components/pdp/buyModel.js';
import { heroPriceView, MAX_PRICE_CHIPS } from '../../components/pdp/heroPrice.js';
import ProPartnerOffer from '../../pro/ProPartnerOffer.jsx';
import { memberPriceFor } from '../../pro/partnerOffers.js';
import { useProStatus } from '../../pro/useProStatus.js';
import { priceParts } from '../../data/passport/priceParts.js';
import { matchLineState, topWarningFor, pageRecall, heroNotes, pregnancyFirstFrom, safetyLineFor, hasIud, cupOrDisc, keyFormat } from '../../components/pdp/pdpParts.js';
import { useResearchState } from '../../data/researchLoader.js';
import { matchLine } from '../../data/passport/content.js';
import { buildGlance, perUnitLabel } from '../../components/pdp/glance.js';
import { galleryImages, similarProducts, sameNeedProducts } from '../../components/pdp/commerce.js';
import ProductGallery from '../../components/pdp/ProductGallery.jsx';
import '../../components/pdp/pdp.css';
import ComparePanel from '../../components/pdp/ComparePanel.jsx';
import { bigPurchasePrice } from '../../components/pdp/BigPurchase.jsx';
import { parsePrice } from '../../matching/productProfile.js';
import { worksWith } from '../../utils/aynaIntegrations.js';
import LegalFooter from '../components/LegalFooter.jsx';
import ProductImage from '../components/ProductImage.jsx';
import { PlateName } from '../../components/cards/CardBits.jsx';
import { SaveFollowUpInline } from '../../components/save/SaveFollowUp.jsx';
import { ADD_TO_ROUTINE, IN_ROUTINE } from '../../utils/routineCopy.js';
import { safeProductImageSrc } from '../../utils/resolveProductImage.js';
import { productImageOverride } from '../../data/productImageOverrides.js';
import { apiUrl } from '../../utils/apiUrl.js';
import { productHref } from '../../utils/productRoute.js';
import { HEART_PATH } from '../utils/heart.js';
import { formatPrice, shownPriceText } from '../../utils/formatPrice.js';
import { displayName } from '../utils/displayName.js';
import { cardKind } from '../../utils/productCardFacts.js';
import '../eco-needs.css';
import '../app-pdp.css';
import './pdp-dec16.css';
import { fetchWithTimeout } from '../../utils/network.js';
import { variantGroups } from '../../utils/variantGroups.js';
import { productAskStarters, productMatchContext, PRODUCT_ASK_TITLE, PRODUCT_ASK_PLACEHOLDER } from '../../utils/productAsk.js';
import { localMatchAnswer } from '../../utils/askMatch.js';
import AiConsentCard from '../../components/AiConsentCard.jsx';
import { grantAiConsent, hasAiConsent } from '../../utils/aiConsent.js';

/**
 * Ask Ayna, ported from AskAynaProductTab in src/components/ProductModal.jsx
 *, same /api/product-chat contract, same getSupabaseClient() bearer-token
 * auth, same not-signed-in / weekly-limit-reached handling. Only the markup
 * changed (mobile's own inline-style patterns instead of the desktop
 * pdp-* classes).
 */
function AskAynaTab({ product, quizAnswers, ecosystemProducts, onRequireAuth, matchOpts, starters = null, initialQuestion = '' }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [aiAsk, setAiAsk] = useState('');
  const [error, setError] = useState('');
  const [session, setSession] = useState(undefined); // undefined = still checking

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setSession(null);
      return undefined;
    }
    supabase.auth.getSession().then(({ data }) => {
      if (!cancelled) setSession(data?.session || null);
    }).catch(() => { if (!cancelled) setSession(null); });
    return () => { cancelled = true; };
  }, []);

  const suggestions = starters || productAskStarters({ hasProfile: Boolean(quizAnswers) });
  // A quick question tapped on the page (AskQuick) is asked as soon as the sheet knows who she is.
  const askedRef = useRef('');

  const ask = async (question) => {
    const q = String(question || '').trim();
    if (!q || sending) return;
    // Her match comes from ayna's engine on this device (same % as the page), no account needed.
    const local = await localMatchAnswer(q, { quizAnswers, matchOpts, focusProduct: product }).catch(() => null);
    if (local) { setError(''); setInput(''); setMessages((prev) => [...prev, { role: 'user', text: q }, { role: 'assistant', text: local.answer }]); return; }
    if (!session?.access_token) { onRequireAuth?.('Ask ayna'); return; }
    // Nov 25 (App Review 5.1.2(i)): nothing goes to the AI provider until she agrees.
    if (!hasAiConsent(session)) { setInput(q); setAiAsk(q); return; }
    setError('');
    setInput('');
    const nextMessages = [...messages, { role: 'user', text: q }];
    setMessages(nextMessages);
    setSending(true);
    try {
      const token = session?.access_token;
      if (!token) throw Object.assign(new Error('not_signed_in'), { code: 'not_signed_in' });
      const res = await fetchWithTimeout(apiUrl('/api/product-chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          question: q,
          product,
          aiInsights: {},
          userContext: quizAnswers?.fullHealthIntake ? JSON.stringify(quizAnswers.fullHealthIntake).slice(0, 4000) : '',
          ecosystemProducts: Array.isArray(ecosystemProducts) ? ecosystemProducts.slice(0, 20) : [],
          matchContext: quizAnswers ? productMatchContext(product, getProductMatchDetailsForProduct(product, quizAnswers, null, matchOpts)) : '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) throw Object.assign(new Error('not_signed_in'), { code: 'not_signed_in' });
      if (res.status === 429) throw Object.assign(new Error('weekly_limit_reached'), { code: 'weekly_limit_reached' });
      if (!res.ok || !data?.answer) throw new Error(data?.error || 'Could not get an answer right now.');
      setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
    } catch (e) {
      if (e?.code === 'not_signed_in') {
        onRequireAuth?.('Ask ayna');
      } else if (e?.code === 'weekly_limit_reached') {
        setError("You've used your free chats for this week. They reset weekly.");
      } else {
        setError(e?.message || 'ayna couldn’t answer just now. Check your connection and ask again in a moment.');
      }
      setMessages(nextMessages); // keep the question visible even though it failed
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (!initialQuestion || session === undefined || askedRef.current === initialQuestion) return;
    askedRef.current = initialQuestion;
    ask(initialQuestion);
  }, [initialQuestion, session]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ay-pdp-ask" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Anchored to the product: every question here is about it. */}
      {messages.length === 0 && (
        <>
          <div className="ayv-askstarters" style={{ display: 'grid', gap: 8 }}>
            {suggestions.map((s) => (
              <button
                type="button"
                disabled={sending}
                key={s}
                onClick={() => ask(s)}
                style={{ width: '100%', textAlign: 'left', fontSize: 'calc(14px * var(--ayna-text-scale, 1))', fontWeight: 600, minHeight: 48, border: '1.5px solid currentColor', padding: '10px 16px', borderRadius: 16, background: 'transparent', color: 'var(--ayna-text)', cursor: 'pointer' }}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}

      {messages.length > 0 && (
        <div className="ay-askmsgs" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`ay-askmsg ${m.role === 'user' ? 'is-user' : 'is-ayna'}`}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                background: m.role === 'user' ? 'var(--ayna-cta-bg)' : 'var(--ayna-chip-bg)',
                color: m.role === 'user' ? 'var(--ayna-cta-text)' : 'var(--ayna-text)',
                borderRadius: 14,
                padding: '10px 13px',
                fontWeight: 400, fontSize: 'calc(15px * var(--ayna-text-scale, 1))',
                lineHeight: 1.45,
                whiteSpace: 'normal',
                overflowWrap: 'anywhere',
              }}
            >
              {m.role === 'assistant' ? renderMarkdownLite(m.text) : m.text}
            </div>
          ))}
          {sending && <div style={{ alignSelf: 'flex-start', fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: 'var(--ayna-text-faint)' }}>Looking into it…</div>}
        </div>
      )}

      {aiAsk && <AiConsentCard onAgree={() => { const pending = aiAsk; setAiAsk(''); grantAiConsent(session).finally(() => ask(pending)); }} onDecline={() => setAiAsk('')} />}
      {error && <div style={{ fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: 'var(--ayna-heading)', lineHeight: 1.5 }}>{error}</div>}

      <form onSubmit={(e) => { e.preventDefault(); ask(input); }} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={session === undefined ? 'One moment…' : PRODUCT_ASK_PLACEHOLDER}
          disabled={sending || session === undefined}
          style={{ flex: 1, minWidth: 0, padding: '11px 14px', borderRadius: 99, border: '1px solid var(--ayna-border)', fontSize: 'max(16px, calc(13.5px * var(--ayna-text-scale, 1)))', background: 'var(--ayna-surface)', color: 'var(--ayna-text)' }}
        />
        <button
          type="submit"
          disabled={sending || !input.trim() || session === undefined}
          style={{
            padding: '11px 18px',
            borderRadius: 99,
            border: 'none',
            background: 'var(--ayna-cta-bg)',
            color: 'var(--ayna-cta-text)',
            fontFamily: "var(--ayna-font-ui)",
            fontWeight: 500,
            fontSize: 'calc(13px * var(--ayna-text-scale, 1))',
            cursor: 'pointer',
            opacity: sending || !input.trim() || session === undefined ? 0.5 : 1,
          }}
        >
          Ask
        </button>
      </form>

      <div className="ay-pdp-ask-note">ayna's answers are educational, not medical advice.</div>
    </div>
  );
}

export default function ProductDetailScreen({
  onAddNeed = null,
  product: catalogProduct,
  onBack,
  isSaved = false,
  onToggleSaved,
  isInEcosystem = false,
  onAddToEcosystem,
  onCommunityAction,
  // Opens one community review in Community (from the Reviews list below).
  onOpenReview = null,
  onRequireAuth,
  onStartQuiz,
  // A safety hold's fix: open that setup question (e.g. 'medications').
  onFixSafety = null,
  whyMatched,
  reads = [],
  quizAnswers = null,
  ecosystemProducts = [],
  onOpenProduct,
  // Matching engine behavior signals and the "Not for me" action.
  matchOpts,
  isOmitted = false,
  onToggleOmit,
  // After Save: "Remind me later · Compare" (src/components/save).
  onCompare = null,
  // "ayna" in Works with opens You > Health data.
  onOpenHealthData = null,
  // Signed-in user id: Pro and trial members see partner codes (AYNA-416).
  userId = null,
}) {
  // The same research layer the website loads (data/researchLoader.js), so the app shows every field.
  const { product, loaded: researchLoaded } = useResearchState(catalogProduct);
  const proStatus = useProStatus(userId);
  const [shareCopied, setShareCopied] = useState(false);
  // Rendered locally (not through MobileApp's shared `overlay` state, which
  // only holds one layer) so "back" from here returns to this product
  // instead of closing straight through to whatever screen sits underneath.
  const [showWhyMatch, setShowWhyMatch] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [askQ, setAskQ] = useState('');
  const [compareOpen, setCompareOpen] = useState(false);
  const moreRef = useRef(null);
  const closeMore = () => { if (moreRef.current) moreRef.current.open = false; };

  // Reset per-product UI state on product switch, this screen can receive
  // a new `product` prop without unmounting (MobileApp doesn't key it).
  // Adjusted during render (React's recommended pattern for resetting state
  // when a prop changes) rather than in an effect, to avoid the extra
  // render pass a setState-in-effect would cause.
  const [seenProductId, setSeenProductId] = useState(product?.id);
  if (product?.id !== seenProductId) {
    setSeenProductId(product?.id);
    setPhoto(0);
    setZoomOpen(false);
    setAskOpen(false);
    setCompareOpen(false);
  }

  // Bottom of the page, same as the website: close alternatives in a
  // compare table, then picks that fit her (or things for the same need).
  const related = useMemo(() => {
    if (!product) return { compare: [], more: [] };
    const owned = new Set((ecosystemProducts || []).map((p) => p?.id).filter(Boolean));
    const pool = ALL_PRODUCTS.filter((p) => p && p.id && p.name && p.id !== product.id);
    const compare = onOpenProduct ? similarProducts(product, { pool, limit: 3 }) : [];
    const used = new Set([...compare.map((p) => p.id), ...owned]);
    // Suggestions are photo cards: products without a photo are left out (same rule as the website's top picks).
    const photoPool = pool.filter((p) => productImageOverride(p) || safeProductImageSrc(p.image || p.imageUrl || p.images?.[0]));
    let more = !onOpenProduct ? [] : quizAnswers ? photoPool
      .filter((p) => !used.has(p.id))
      .map((p) => ({ p, m: getProductMatchDetailsForProduct(p, quizAnswers, null, matchOpts) }))
      .filter(({ m }) => m?.matchStatus === 'scored' && Number.isFinite(m.percent) && m.percent >= 50)
      .sort((a, b) => b.m.percent - a.m.percent)
      .slice(0, 4)
      .map(({ p }) => p) : [];
    const personal = more.length > 0;
    // Bleeding after menopause: no period or bleeding product is suggested, even unscored.
    const fallbackPool = quizAnswers ? photoPool.filter((p) => !isBleedingEvaluation(getProductMatchDetailsForProduct(p, quizAnswers, null, matchOpts))) : photoPool;
    if (onOpenProduct && more.length < 4) more = [...more, ...sameNeedProducts(product, { pool: fallbackPool, limit: 4 - more.length, exclude: [...used, ...more.map((p) => p.id)] })];
    // Before a big one-time purchase: cheaper products for the same need that fit her (focus group, Nov 9).
    const big = bigPurchasePrice(product);
    // Same kind of product only (Nov 10 check: a pelvic floor trainer offered moisturizer kits).
    const cheaper = !big || !onOpenProduct ? [] : similarProducts(product, { pool, limit: 8 })
      .map((p) => ({ p, amount: parsePrice(p.price).amount, m: quizAnswers ? getProductMatchDetailsForProduct(p, quizAnswers, null, matchOpts) : null }))
      .filter(({ amount, m }) => Number.isFinite(amount) && amount > 0 && amount < big && (!quizAnswers || (m?.matchStatus === 'scored' && m.percent >= 50)))
      .sort((a, b) => (b.m?.percent || 0) - (a.m?.percent || 0) || a.amount - b.amount)
      .slice(0, 2).map(({ p }) => p);
    return { compare, more, personal, cheaper };
  }, [product, onOpenProduct, ecosystemProducts, quizAnswers, matchOpts]);

  // The first time she sees "Add to my routine", one line says what it means.
  // Watched by the sticky Buy bar.
  const actionsRef = useRef(null);
  if (!product) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: 'var(--ayna-text-muted)', fontWeight: 400, lineHeight: 1.45, fontSize: 'calc(15px * var(--ayna-text-scale, 1))' }}>
        No product selected.
      </div>
    );
  }

  if (showWhyMatch) {
    return (
      <WhyMatchScreen
        product={product}
        quizAnswers={quizAnswers}
        matchOpts={matchOpts}
        onBack={() => setShowWhyMatch(false)}
        onUpdateHealth={onStartQuiz}
        onAddNeed={onAddNeed}
        onViewDetails={() => setShowWhyMatch(false)}
      />
    );
  }

  const matchDetails = getProductMatchDetailsForProduct(product, quizAnswers, null, matchOpts);
  // The same number as the Shop card, shelf and Swipe (utils/matchScore).
  const matchPercent = quizAnswers ? matchPercentFor(product, quizAnswers, matchOpts) : null;
  // One pill + one short line. Per-need numbers live in the Why view only.
  // The line beside the pill explains the % in plain words (engine reasons).
  const headLine = matchPercent != null ? (whyLine(product, matchDetails) || matchLine(matchDetails)) : '';
  const openWhyMatch = () => setShowWhyMatch(true);

  const {
    name,
    category,
    brand,
    price,
    image,
  } = product;

  // Sentence case at render (docs/terminology.md): the data keeps the team's casing.
  const categoryLabel = cardKind({ category });
  // One source of truth for where she buys (pdp/buyModel, the website's rule).
  const buy = buyModel(product, { brand, name: displayName(product) });
  // Same information architecture as the website's product page
  // (components/pdp/ProductEvidence): ayna's summary, At a glance, then the
  // Clinical opinion / Scientific literature / Reviews / Safety / How to use /
  // Details tabs with their source cards.
  const glance = buildGlance(product, { details: quizAnswers ? matchDetails : null, whyMatched });
  // The brand above the name (the record's brand, else the brand the page already knows from glance), then the category.
  const brandName = brand || glance?.brand || '';
  const brandLine = brandName && String(brandName).trim().toLowerCase() !== String(name || '').trim().toLowerCase() ? brandName : categoryLabel;
  // One recall answer and the one critical caution for the page, as on the website (pdp/pdpParts).
  const recall = pageRecall(product);
  const topWarning = topWarningFor(product, glance, recall, { pregnancyFirst: pregnancyFirstFrom(quizAnswers) });
  const images = galleryImages(product);
  const matchFor = quizAnswers ? (p) => matchPercentFor(p, quizAnswers, matchOpts) : null;
  const detailsFor = quizAnswers ? (p) => getProductMatchDetailsForProduct(p, quizAnswers, null, matchOpts) : null;

  const handleShare = async () => {
    const origin = /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
      ? 'https://www.aynahealth.co'
      : window.location.origin;
    const shareData = { title: name, text: `Take a look at ${name} on ayna`, url: new URL(productHref(product.id), origin).toString() };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch { /* user cancelled the share sheet */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(shareData.url ? `${shareData.text}: ${shareData.url}` : shareData.text);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1800);
    } catch { /* clipboard unavailable, nothing more we can do */ }
  };

  const works = worksWith(product);
  const shownName = displayName(product);
  const perUnit = perUnitLabel(product);
  // Same price model as the cards (and the website): short main + detail line.
  const shownPrice = formatPrice(product);

  const variantLabels = (product.variants || []).map((v) => String(v?.label || '').replace(/\s*—\s*/g, ', ')).filter(Boolean);
  const variantKind = variantLabels.some((l) => /\d|\b(xs|s|m|l|xl|small|medium|large|regular|super|light|heavy|mini|plus|size|pack|count|oz|ml)\b/i.test(l)) ? 'Sizes' : 'Options';
  // The price sits right above the button, so the button just says where (founder, Nov 16: repetitive).
  const shopAction = buy?.url ? { href: buy.url, label: String(buy.label || '').replace(/ · .*$/, ''), sr: '(opens the seller’s site)', placement: 'product_detail' } : null;
  const storesOnFile = !shopAction ? [...new Set((product.whereToBuy || []).map((w) => String(w).trim()).filter(Boolean))].map((w) => (/^app store$/i.test(w) ? 'the App Store' : w)) : [];
  const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

  // Her match in one line: % + why, a safety hold or the bleeding evaluation (never a %), or Get matched.
  const matchState = matchLineState({ details: matchDetails, percent: matchPercent, hasProfile: Boolean(quizAnswers), why: headLine, fallback: matchLine(matchDetails), canQuiz: true });
  // PDP audit 14: the same decision block as the website, app dialect.
  // "Why 92%?": raised / lowered / not known yet from the one engine (matching/breakdown.js).
  const breakdown = matchBreakdownFor(product, quizAnswers ? matchDetails : null);
  const perUse = costPerUse(product);
  // Nov 15 (founder): a first part that only repeats the name is dropped.
  const metaLine = metaLineFor(product, glance, keyFormat(product, brand)).split(' · ').filter((part, k) => !(k === 0 && repeatsName(part, product?.name, brand))).join(' · ');
  const highlights = highlightsFor(product, glance);
  // The app's 2x2 stat grid in ayna summary: the highlights, then short facts on file (never guessed).
  const stats = (() => {
    const out = highlights.map((h) => ({ id: h.id, value: h.value, caption: h.caption }));
    const have = new Set(out.map((x) => x.id));
    for (const f of (glance?.facts || [])) {
      if (out.length >= 4) break;
      if (f.unknown || !f.value || !['size', 'perunit', 'fsa'].includes(f.id)) continue;
      const id = f.id === 'size' ? 'count' : f.id;
      if (have.has(id) || String(f.value).length > 18) continue;
      out.push({ id, value: f.value === 'Eligible' ? 'FSA/HSA' : f.value, caption: f.id === 'fsa' ? 'eligible' : String(f.label || '').toLowerCase() });
      have.add(id);
    }
    return out.length >= 2 ? out.slice(0, 4) : [];
  })();
  const said = `${metaLine} ${highlights.map((h) => `${h.value} ${h.caption}`).join(' ')}`.toLowerCase();
  const heroV = heroPriceView(product, { price: priceParts(product), perUnit, glance, brand });
  // At most two fact chips by the price (founder, Oct 27); the rest are Product facts "Price details".
  const priceNotes = heroNotes(heroV.notes).keep.filter((n) => !said.includes(String(n).toLowerCase().replace(/ eligible$/, '')) && !(perUse && /per (tablet|capsule|softgel|gummy|unit)|a day/i.test(n))).slice(0, MAX_PRICE_CHIPS);
  // Sizes or options as chips under the price (the variants, else the options listed in the price).
  // Nov 11 (founder: awkward spacing): a price note like "$0.44 per pad" sits with the price in the
  // header card, not as a lone pill under the match line. Real size options still show as chips.
  const sizeChips = variantLabels.length ? variantLabels : [];
  const headerNote = !variantLabels.length && !perUse ? (priceNotes || []).join(' · ') : '';
  const askStarters = productAskStarters({ hasProfile: Boolean(quizAnswers), percent: matchState?.kind === 'pct' ? matchState.percent : null, kind: cupOrDisc(product), hasIud: hasIud(quizAnswers), hasSizes: variantLabels.length > 0 });
  const buyLink = (extra = '') => (shopAction ? <a className={`ay-pdp-buyrow__buy ayv-buy ayv-sticker ${extra}`.trim()} href={shopAction.href} target="_blank" rel="noopener noreferrer" onClick={() => { trackPdpRetailerClicked({ surface: eventSurface(), product_id: product?.id, retailer: retailerOf(shopAction.href) }); countBuyClick(product?.id); trackApp('product_buy_now_clicked', { ...productIdentity(product), category: product?.category, placement: extra ? 'summary_end' : shopAction.placement }); }}>{shopAction.label}<span aria-hidden="true"> ↗</span><span className="sr-only"> {shopAction.sr}</span></a> : null);
  const fitData = { details: quizAnswers ? matchDetails : null, hasProfile: Boolean(quizAnswers), onShowWhy: openWhyMatch };

  return (
    <div id="ay-pdp" className="ayna-fresh-product-detail ay-pdp" style={{ flex: 1, minWidth: 0, position: 'relative', display: 'flex', flexDirection: 'column', minHeight: 0, background: 'var(--ayna-bg)', color: 'var(--ayna-text)' }}>
      <div key={product.id} className="ay-pdp-scroll" data-tour="pdp" style={{ flex: 1, overflowY: 'auto', animation: 'ay-page .25s ease-out' }}>
        {/* Critique Oct 27 (5/10, "7 stacked items before the tabs"): a big swipeable photo with dots,
            the name, the price, size chips, ONE action row (Buy · Save · Ask), the safety line, then
            the tabs. Routine, Not for me and Compare sit in the ⋯ menu; the commission line stays by Buy. */}
        <div className="ay-pdp-top ay-pdp2-top">
          <button type="button" className="ay-pdp-round" onClick={onBack} aria-label="Back to products">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          </button>
          {shareCopied && <span className="ay-pdp-copied" role="status">Link copied</span>}
          <span className="ay-pdp2-top__end">
            <button type="button" className="ay-pdp-round" aria-label={`Share ${name} with a friend`} onClick={handleShare}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3" /><path d="M7 8l5-5 5 5" /><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" /></svg>
            </button>
            {(onAddToEcosystem || onToggleOmit || related.compare.length > 0) && (
              <details className="ay-pdp2-more" ref={moreRef}>
                <summary className="ay-pdp-round" aria-label="More actions"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg></summary>
                <div className="ay-pdp2-more__menu" role="group" aria-label="More actions">
                  {onAddToEcosystem && <button type="button" aria-pressed={isInEcosystem} onClick={() => { haptic('light'); onAddToEcosystem?.(); closeMore(); }}>{isInEcosystem ? IN_ROUTINE : 'Routine'}<small>{isInEcosystem ? 'In your routine' : ADD_TO_ROUTINE}</small></button>}
                  {related.compare.length > 0 && <button type="button" onClick={() => { setCompareOpen(true); closeMore(); }}>Compare with similar</button>}
                  {onToggleOmit && <button type="button" onClick={() => { onToggleOmit(); closeMore(); }} aria-pressed={isOmitted}>{isOmitted ? 'Undo “Not for me”' : 'Not for me'}</button>}
                </div>
              </details>
            )}
          </span>
        </div>

        {/* Nov 10 (founder approved the mockup): photo beside the name and price, so Buy is on the
            first screen. The photo still swipes and zooms. */}
        <div className="ay-pdp3-head">
          <div className={`ay-pdp2-hero${image ? '' : ' is-missing-image'}`}>
          <div className="ayq-apphero__tile" data-vt-target="product">
            <ProductGallery
              images={images.slice(0, 1)}
              index={photo}
              onIndex={setPhoto}
              name={name}
              product={product}
              thumbs={false}
              frame="square"
              renderImage={(src) => <ProductImage product={product} src={src} alt={name} allowBrandLogo={product?.type === 'digital'} fallback={<PlateName product={product} />} />}
              fallback={<ProductImage product={product} src={image} alt={name} allowBrandLogo={product?.type === 'digital'} fallback={<PlateName product={product} />} />}
              zoomOpen={zoomOpen}
              onZoom={setZoomOpen}
            />
          </div>
        </div>

          <div className="ay-pdp3-id ay-pdp-title">
            {brandLine && <div className="ay-pdp-eyebrow ayv-brand">{brandLine}</div>}
            {/* Nov 16 (founder: "we don't need the % match twice"): one match line, under the price, with See why. */}
            <h1>{shownName}</h1>
            {metaLine && <p className="ayv-metaline">{metaLine}</p>}
            {/* Dec 15: the Pro member price and code are on the price line itself. */}
            {(() => {
              const amount = parsePrice(product?.price).amount;
              const mp = memberPriceFor(product, amount, proStatus.active);
              const fmt = (n) => `$${n.toFixed(n % 1 ? 2 : 0)}`;
              return <PriceRow main={price ? shownPriceText(shownPrice.main) : ''} perUse={perUse} member={mp?.showMemberPrice ? { now: fmt(mp.proPrice), was: fmt(amount) } : null} chip={mp ? <ProPartnerOffer product={product} isPro={proStatus.active} /> : null} />;
            })()}
            {headerNote && <p className="ay-pdp3-note">{headerNote}</p>}
          </div>
        </div>

        <div className="ayq-sheet ay-pdp-title ay-pdp2">
          {/* Nov 16 (founder): with no match yet, "See how it fits you · Get matched" sits here under the price, where the match goes. */}
          <MatchLockup state={matchState} breakdown={breakdown} onAskWhy={() => setAskOpen(true)} onFull={openWhyMatch} onFix={onFixSafety} onQuiz={onStartQuiz} idBase="ay-app-why" />
          {sizeChips.length > 0 && (
            <div className="ay-pdp2-sizes">
              <p className="sr-only">{variantLabels.length ? variantKind : 'Options'}</p>
              {/* Many options: one row that peeks and scrolls sideways, not a wall of stacked chips (founder, Oct 27). */}
              {/* Nov 11 ("less crowded", "don't just stack things"): what's on offer as quiet text lines,
                  not a wall of outlined chips. Apple HIG: chips/controls are for choices you make here;
                  these are just what the brand sells, so they read as text. */}
              <dl className="ay-pdp2-opts">
                {variantGroups(sizeChips).map((g) => (
                  <div key={g.label} className="ay-pdp2-opts__row">
                    <dt>{g.label}</dt>
                    <dd>{g.values.join(' · ')}{g.label === 'Size' && variantKind === 'Sizes' && <> <button type="button" className="ayv-textbtn ay-pdp2-opts__help" onClick={() => setAskOpen(true)}>Which size am I?</button></>}</dd>
                  </div>
                ))}
              </dl>
              {variantKind === 'Sizes' && !variantGroups(sizeChips).some((g) => g.label === 'Size') && <button type="button" className="ayv-textbtn" onClick={() => setAskOpen(true)}>Which size am I?</button>}
            </div>
          )}
          {/* Nov 10 mockup (founder): one full-width Buy, the disclosure, then a row of small buttons. */}
          <div className="ay-pdp3-buy" data-tour="pdp-actions" ref={actionsRef}>
            {buyLink()}
            {shopAction && <p className="ay-pdp-commission ayv-fine ayv-disclose"><span>ayna may earn a commission.</span></p>}
          </div>
          <div className="ay-pdp3-pills" role="group" aria-label="Product actions">
            <button type="button" className={isSaved ? 'is-on' : undefined} aria-pressed={isSaved} aria-label={isSaved ? `Saved. Remove ${name} from Saved` : `Save ${name}`} onClick={() => { haptic('light'); onToggleSaved?.(); }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={HEART_PATH} /></svg>
              <span aria-hidden="true">{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            {onAddToEcosystem && <button type="button" className={isInEcosystem ? 'is-on' : undefined} aria-pressed={isInEcosystem} onClick={() => { haptic('light'); onAddToEcosystem?.(); }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg><span>{isInEcosystem ? 'In routine' : 'Add to routine'}</span><span className="sr-only"> (your routine)</span>
            </button>}
            {onCommunityAction && <button type="button" onClick={() => onCommunityAction('post')}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg><span>Post</span><span className="sr-only"> about this product</span>
            </button>}
            {/* Share lives in the top bar and Ask has its own row: two fewer buttons here (Nov 11). */}
          </div>
          {!shopAction && <p className="ay-pdp-nolink">{storesOnFile.length ? `${product.type === 'digital' ? 'On' : 'Sold at'} ${andList(storesOnFile.slice(0, 4))}. We don’t have a direct link yet.` : 'We don’t have a store link for this yet.'}</p>}
          {/* Founder, Nov 11: Ask ayna right here, three quick questions. */}
          <ProductVideos product={product} />
          {/* Founder, Nov 11: no "Before you spend $X" box on the product page. */}
          {isOmitted && <p className="ayv-fine">Hidden from your matches. <button type="button" className="ayv-textbtn" onClick={onToggleOmit}>Undo</button></p>}
          {/* Focus group (Vivian, Oct 1): when one didn't work, what to try next. Same need, best match first. */}
          {isOmitted && related.more.length > 0 && (
            <div className="ay-trynext" role="note">
              <p className="ay-trynext__h">Try one of these instead</p>
              <ul>{related.more.slice(0, 3).map((p) => <li key={p.id}><button type="button" onClick={() => onOpenProduct?.(p)}><span>{p.name}</span>{Number.isFinite(p._match) && <small>{p._match}% match</small>}<span aria-hidden="true">›</span></button></li>)}</ul>
            </div>
          )}
          <SaveFollowUpInline product={product} onCompare={onCompare} />
        </div>
        <div className="ay-pdp-passport">
          <ProductEvidence
            key={product.id}
            // No #tab in the app's URL (focus group, Nov 9): a tab picked on one product
            // made every next product open scrolled down at Summary.
            syncHash={false}
            layout="stack"
            loading={!researchLoaded}
            product={product}
            image={images[0] || ''}
            safetyLead={topWarning}
            glance={glance}
            fit={fitData}
            askSlot={<div className="ay-pdp-askcard" id="ay-sec-ask" tabIndex={-1}><div className="ay-pdp-sechead"><h2 id="ay-pdp-ask-h">{PRODUCT_ASK_TITLE}</h2></div><AskAynaTab product={product} quizAnswers={quizAnswers} ecosystemProducts={ecosystemProducts} onRequireAuth={onRequireAuth} matchOpts={matchOpts} /></div>}
            onOpenReview={onOpenReview}
            onWriteReview={onCommunityAction ? () => onCommunityAction('review') : null}
            endCta={buyLink('is-compact')}
            stats={stats}
            statsNote={stats.length >= 2 ? 'From the product record. Not tested by ayna.' : ''}
          />
          {/* Founder, Nov 11: safety sits right under ayna summary, Clinical opinion, Scientific
              literature and Reviews, not above them. Always visible: her IUD first, TSS for cups. */}
          <div className="ay-pdp-safetyafter"><SafetyLine lines={safetyLineFor(product, glance, recall, { answers: quizAnswers }).lines} /></div>
          <IngredientCheck product={product} />
          {/* Nov 16 (founder: "I can't see the ayna summary right off the bat"): Using since sits below the sections now. */}
          {/* Focus group (Vivian, Oct 1; Ashlie, Oct 16): when she started it, and a daily reminder for supplements. */}
          {(ecosystemProducts || []).some((p) => p?.id === product.id) && <ProductHabits key={product.id} product={product} ingested={/supplement|vitamin|gumm|capsule|tablet|softgel|tea\b|powder/i.test([product.category, product.subcategory, product.name].filter(Boolean).join(' '))} />}
          {/* Nov 16 (founder): ayna summary, Clinical opinion, Scientific literature and Reviews show as soon as
              the page opens, so the Ask questions come after them, not before. */}
          <AskQuick name={shownName} hasProfile={Boolean(quizAnswers)} withName={false} onAsk={(q) => { setAskQ(q); setAskOpen(true); }} />

          {/* Team direction 9: the first screen is Buy, Save and the match row.
              Routine, variants, "Not for me", connections and other stores sit here. */}
          <section className="ayq-sheet ay-pdp-more" aria-label="More for this product">
            {works.ayna && onOpenHealthData && <button type="button" className="ay-pdp-works" onClick={onOpenHealthData}>Works with ayna: connect {works.ayna.name} in Health data</button>}
          </section>
          {related.compare.length > 0 && <button type="button" className="ay-pdp2-cmpbtn" onClick={() => setCompareOpen(true)}>Compare with similar<span aria-hidden="true"> ›</span></button>}

        </div>

        {/* The signature divider between the product and More like this (founder, Oct 27 13:44). */}
        {related.more.length > 0 && <BrandStrip className="ay-pdp-strip" />}
        {related.more.length > 0 && <section className="ayna-cabinet-collection ay-pdp-related" aria-labelledby="ay-pdp-related-more">
          <div className="ay-pdp-sechead"><h2 id="ay-pdp-related-more">More like this for you</h2><p>{related.personal ? 'Picks that fit your profile.' : 'For the same needs, from other parts of the shop.'}</p></div>
          {/* Nov 10 (founder: "it should be one page", nothing moves sideways): a plain list, not a sideways rail. */}
          <ul className="ay-pdp-morelist">{related.more.slice(0, 3).map((p) => (
            <li key={p.id}><button type="button" onClick={() => onOpenProduct(p)}>
              <span className="ay-pdp-morelist__img"><ProductImage product={p} src={p.image || p.images?.[0] || ''} alt="" allowBrandLogo={p?.type === 'digital'} fallback={<PlateName product={p} />} /></span>
              <span className="ay-pdp-morelist__txt"><b>{p.name}</b><small>{[p.brand, shownPriceText(formatPrice(p).main)].filter(Boolean).join(' · ')}</small></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button></li>
          ))}</ul>
        </section>}


        {onCommunityAction && <section className="ay-pdp-community-actions" aria-label="Community">
          <div className="ay-pdp-community-head"><svg viewBox="0 0 24 24" aria-hidden="true">{PANEL_ICONS.community}</svg><h2>Community</h2></div>
          {/* One button, the rest under Share (founder, Oct 25: four big buttons was heavy). */}
          <div className="ayv-community">
            <button type="button" className="ayv-community__main" onClick={() => onCommunityAction('review')}>Write a review</button>
            {/* Nov 16 (founder: not repetitive): Post and Share already sit at the top of the page. */}
            <button type="button" className="ayv-community__alt" onClick={() => onCommunityAction('playlist')}>Add to playlist</button>
          </div>
        </section>}

        {reads.length > 0 && (
          <section className="ay-pdp-reads" aria-labelledby="ay-pdp-reads-h">
            <h2 id="ay-pdp-reads-h">Reads</h2>
            <ul className="ay-group">
              {reads.map((r) => (
                <li key={r.id || r.title}>
                  <button type="button" onClick={r.onClick} disabled={!r.onClick}>
                    <span>{r.title}</span>
                    {r.mins && <small>{r.mins}</small>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <LegalFooter />
      </div>
      {/* Ask about this product: a native-style bottom sheet over the page; closing returns to the same spot (audit 7.8, 14.1). */}
      {/* Compare with similar: a sheet with the Compare layout, out of the tabs (critique Oct 27). */}
      <AskPanel open={compareOpen} onClose={() => setCompareOpen(false)} variant="sheet" className="is-compare" sub="" title="Compare with similar">
        <ComparePanel product={product} others={related.compare} onOpen={(p) => { setCompareOpen(false); onOpenProduct(p); }} matchFor={matchFor} detailsFor={detailsFor} />
      </AskPanel>
      <AskPanel open={askOpen} onClose={() => { setAskOpen(false); setAskQ(''); }} variant="sheet" title={`Ask about ${shownName}`}>
        <AskAynaTab key={askQ || 'ask'} product={product} quizAnswers={quizAnswers} ecosystemProducts={ecosystemProducts} onRequireAuth={onRequireAuth} matchOpts={matchOpts} starters={askStarters} initialQuestion={askQ} />
      </AskPanel>
    </div>
  );
}
