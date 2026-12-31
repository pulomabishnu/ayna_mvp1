import { isGenericReddit, shownCommunityReview } from '../data/reviews/redditSourcing.js';
import { CompareToggle } from './compare/CompareControls.jsx';
import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Seal, Ribbon } from './personality/Bits.jsx';
import { NeedStickers, FolderTabs, KbdHint } from './shop/ShopBits.jsx';
import { FAMILIAR_PHRASES, needStickers } from './shop/shopNeeds.js';
import { sentenceCase } from '../utils/sentenceCase.js';
// 60 cards per load on desktop; 20 on phones, so the Shop isn't 22 screens long.
const PAGE_SIZE = typeof window !== 'undefined' && window.matchMedia?.('(max-width: 700px)').matches ? 20 : 60;
import { createPortal } from 'react-dom';
import SuggestBox from './SuggestBox';
import './Discovery.css';
import './shop-page.css';
// The catalog and the search engine load after first paint (data/catalog.js,
// utils/search/lazy.js): the page head renders at once and the grid shows
// placeholder cards until both have arrived (`ready` below).
import ShopGroups from './shop/ShopGroups.jsx';
import ScrollRow from './shop/ScrollRow.jsx';
import '../styles/shop-hero.css';
import '../styles/shop-nov9.css';
import { SHOP_GROUPS } from '../data/catalogTaxonomy.js';
import { ALL_PRODUCTS, CATEGORY_LABELS, MACRO_GROUPS, productSearchText, itemMatchesMacroGroup, SYMPTOM_TO_SUPPLEMENTS, filterPrescriptionCareGate, getProfileMatchPercentForProduct, getProductRelevanceScore, getProductMatchDetailsForProduct, isTeenProduct, useCatalogReady } from '../data/catalog.js';
import { hasMatchAnswers } from '../utils/hasMatchAnswers.js';
import { behaviorFrom, matchBadge, isSafetyHold } from '../utils/matchDisplay';
import { whyLine } from '../utils/whyLine';
import { hasClinicalSources, CLINICAL_SOURCES_LABEL } from '../utils/clinicalSources';
import { sortByBestMatch, bestMatchNeedsQuiz, shownMatchPercent } from '../utils/bestMatchSort.js';
import { loadProductCatalog } from '../utils/productCatalog';
import { scoreSearchMatch, correctedSearchQuery, useSearchReady } from '../utils/search/lazy.js';
import SmartSearchInput from './search/SmartSearchInput.jsx';
import SearchAssist from './search/SearchAssist.jsx';
import { findConfidentProductMatch } from '../utils/naturalLanguageSearch';
import { handleImageErrorWithRetry } from '../utils/imageRetry';
import { isPartnerBrandItem, getPartnerBrandRank } from '../utils/partnerBrands';
import { categoryStarterOptions } from './search/starterOptions.js';
import { buildProductProfile } from '../matching/productProfile.js';
const CATEGORY_STARTERS = categoryStarterOptions();
import { fetchSearchSuggestions } from '../utils/fetchSearchSuggestions';
import { recordSearch } from '../utils/recentActivity';
import { availablePreferenceOptions, matchesProductPreference } from '../utils/productPreferences';
import useRotatingPlaceholder from '../utils/useRotatingPlaceholder.js';
import { SHOP_SEARCH_EXAMPLES, SERVICE_SEARCH_EXAMPLES } from './shop/searchExamples.js';
import { getVerificationLinks } from '../utils/verificationLinks';
import { hasFlaggedRecall } from '../utils/productSafetyAlert';
import { RELEASED_STARTUPS } from '../data/startups';
import ComingSoon from './comingSoon/ComingSoon.jsx';
import { isServiceListing } from '../data/catalogCounts.js';
import { getAynaRating, getAynaRatingCount } from '../data/aynaReviews';
import { getPricePerUnitLabel } from '../utils/pricePerUnit';
import { fetchDsldProducts } from '../utils/fetchDsldProducts';
import { enrichLlmProductForDiscovery } from '../utils/enrichLlmProductForDiscovery';
import { resolveProductImage, isPlaceholderProductImage, safeProductImageSrc } from '../utils/resolveProductImage';
import { ProductImageFallback } from './ProductTileImage';
import ProductCard from './ProductCard';
import ServiceCard from './cards/ServiceCard.jsx';
import { PlateName } from './cards/CardBits.jsx';
import { matchBreakdownFor } from './pdp/decision.js';
import { featuredOrder } from '../data/packshots.js';
import AvoidChips from './explore/AvoidChips.jsx';
import { AVOID_OPTIONS } from './explore/avoid.js';
import useCardViews from './explore/useCardViews.js';
import { trackCardClicked, eventSurface } from '../utils/analyticsEvents.js';
import { passesAvoid, herAvoidAttrs } from './explore/avoid.js';
import posthog from 'posthog-js';
import GlossaryTerm from './GlossaryTerm';
import { isPlainLeftClick } from '../utils/productRoute';

// MACRO_GROUPS, productSearchText, itemMatchesMacroGroup, and
// NEGATED_CONCERN_PHRASES all now live in ../data/products (see the comments
// there) so EcosystemBubbles can reuse the exact same taxonomy and keyword
// matching for its area bubbles, without a cross-page-chunk import of this
// whole Discovery module.

// Re-exported for unit testing of the category-chip filtering logic (see
// Discovery.macroGroupFilter.test.js), which imports these from here.
export { MACRO_GROUPS, productSearchText, itemMatchesMacroGroup, resolveBrowseAiRoundQuery, getSortPrice, pickOnePerPartnerBrand };

// Example searches for the Browse search box's placeholder: one is picked at random each time
// Browse is opened or refreshed and then stays put (shop/searchExamples.js, tested against the search).
const SEARCH_PLACEHOLDER_EXAMPLES = SHOP_SEARCH_EXAMPLES;

/** Natural-language phrase for the browse-AI extension's `query` param, prefers the
 * more specific active scope (a chosen sub-category) over the broader macro group, and
 * returns '' when browsing is fully unscoped (both 'all'), which the caller treats as
 * "not eligible to auto-generate" (a single LLM call needs a specific product type to
 * stay safe/bounded, per the anti-fabrication rules in api/search-suggestions.js). */
function buildBrowseAiQueryText(categoryFilter, macroGroup) {
    if (categoryFilter && categoryFilter !== 'all') {
        return CATEGORY_LABELS[categoryFilter] || categoryFilter.replace(/-/g, ' ');
    }
    const group = MACRO_GROUPS.find((g) => g.id === macroGroup);
    if (group && group.id !== 'all') {
        return `${group.label} products`;
    }
    return '';
}

/** Resolves what a single browse-AI round (runBrowseAiRound) should actually send, unifying
 * two callers: (1) browse mode, no typed query, uses the synthesized category/macro-group
 * label text; (2) typed-search "Load more" continuation, uses the user's own submitted text
 * verbatim, per qTrimForAi, rather than a synthesized label. Also decides the "batch N" cache-
 * busting suffix (see the fetchSearchSuggestions caching note at the runBrowseAiRound call
 * site). For a typed search, roundIndexAtCallTime starts at 0 (a fresh browseAiRounds
 * accumulator per query) but the initial one-shot fetch (runAiSearch) already consumed "batch
 * 1" with the plain query text before any round-based continuation runs, so this round is
 * really the SECOND batch overall; effectiveRoundIndex accounts for that with a +1 so the
 * very first continuation round doesn't resend the identical query runAiSearch just used
 * (which would just hit fetchSearchSuggestions' cache and return already-seen duplicates).
 * Returns null when there's no query text to send at all (unscoped browse). Exported for unit
 * testing, see Discovery.macroGroupFilter.test.js. */
function resolveBrowseAiRoundQuery(qTrimForAi, categoryFilter, macroGroup, roundIndexAtCallTime) {
    const isTypedSearchContinuation = Boolean(qTrimForAi);
    const baseQueryText = isTypedSearchContinuation ? qTrimForAi : buildBrowseAiQueryText(categoryFilter, macroGroup);
    if (!baseQueryText) return null;
    const effectiveRoundIndex = isTypedSearchContinuation ? roundIndexAtCallTime + 1 : roundIndexAtCallTime;
    const queryText = effectiveRoundIndex > 0
        ? `${baseQueryText} (batch ${effectiveRoundIndex + 1} of several, suggest different specific products than earlier batches, avoid repeating brand names already covered)`
        : baseQueryText;
    return { queryText, isTypedSearchContinuation };
}

// Of the MAX_BROWSE_AI_ROUNDS a scope can use, how many run without the shopper asking. Each
// round is a paid AI request against a per-IP hourly limit (default 15, api/_rateLimitProductInsights.js),
// so letting all 10 run by themselves could lock a shopper out after one or two searches.
const AUTO_BROWSE_AI_ROUNDS = 3;

/** Whether the next browse-AI round may start by itself. `active` is false while the shop is
 * kept mounted but hidden behind an open product page. */
function canAutoRunBrowseAiRound({ active, rounds, budget, loading, itemCount, visibleCount }) {
    return Boolean(active) && !loading && rounds < budget && itemCount <= visibleCount;
}

function getExplicitEligibility(item) {
    // Menstrual care products are qualified medical expenses for FSA/HSA use.
    // Use structured catalog categories only; never infer from names, images, or marketing copy.
    const menstrualCareEligible = ['pad', 'tampon', 'cup', 'disc'].includes(item?.category);
    const combined = menstrualCareEligible || item?.fsaHsaEligible === true || item?.fsa_hsa_eligible === true;
    const fsa = combined || item?.fsaEligible === true || item?.fsa_eligible === true;
    const hsa = combined || item?.hsaEligible === true || item?.hsa_eligible === true;
    return { fsa, hsa };
}

const matchesPreference = matchesProductPreference;

const hasClinicianSupport = hasClinicalSources;

function hasCommunitySupport(item, reviewBucket) {
    const rating = item?.ratingNote ? null : (getAynaRating(item, reviewBucket) ?? (item?.userRating != null ? Number(item.userRating) : null));
    const reviewCount = Array.isArray(reviewBucket?.reviews) ? reviewBucket.reviews.length : 0;
    const communityLinks = getVerificationLinks(item, 'community');
    return (Number.isFinite(rating) && rating >= 4) || reviewCount > 0 || Boolean(shownCommunityReview(item)) || communityLinks.filter((l) => !isGenericReddit(l?.url)).length > 0;
}

const SUSTAINABILITY_OPTIONS = [
    { value: 'reusable', label: 'Reusable' },
    { value: 'recyclable', label: 'Recyclable' },
    { value: 'low-waste', label: 'Low Waste' },
    { value: 'packaging', label: 'Sustainable Packaging' },
];

function matchesSustainability(item, filter) {
    if (filter === 'all') return true;
    const text = productSearchText(item);
    const map = {
        reusable: ['reusable', 'reuse'],
        recyclable: ['recyclable', 'recycled'],
        'low-waste': ['low waste', 'zero waste', 'low-waste'],
        packaging: ['sustainable packaging', 'plastic-free packaging', 'compostable packaging'],
    };
    return (map[filter] || []).some((term) => text.includes(term));
}

function matchesLifeStage(item, filter) {
    if (filter === 'all') return true;
    // Post-menopause (founder, Oct 29): what the engine says is made for, or
    // relevant to, life after menopause. Period products (not relevant after
    // menopause) and anything contraindicated stay out.
    if (filter === 'postmenopause') {
        const ls = buildProductProfile(item)?.life_stage?.postmenopause;
        return ls === 'designed_for' || ls === 'relevant';
    }
    return itemMatchesMacroGroup(item, filter === 'perimenopause' ? 'menopause' : filter);
}

/* Nov 6 (founder: "enough filters"; non-pill options count). How she'd take it, from the
   engine's product profile formats. */
const PILL_FORMATS = ['pill_capsule', 'gummy', 'powder'];
function matchesFormat(item, filter) {
    if (!filter || filter === 'all') return true;
    let f = [];
    try { f = buildProductProfile(item)?.formats || []; } catch { f = []; }
    const pill = item.category === 'supplement' || f.some((x) => PILL_FORMATS.includes(x));
    if (filter === 'no-pill') return !pill;
    if (filter === 'pill') return pill;
    if (filter === 'topical') return f.some((x) => ['topical', 'suppository', 'patch'].includes(x));
    if (filter === 'device') return f.includes('device') || ['sleep', 'cramp-relief', 'pelvic-floor', 'sex-tech', 'diagnostics'].includes(item.category) && !pill && !f.includes('app_service');
    if (filter === 'app') return f.includes('app_service') || ['tracker', 'telehealth', 'mental-health'].includes(item.category);
    return true;
}

// Kept for sub-filter pills within a selected group
const ALL_CATEGORIES = ['all', 'pad', 'tampon', 'cup', 'disc', 'period-underwear', 'supplement', 'tracker', 'telehealth', 'mental-health', 'fitness', 'diagnostics', 'hormone-monitoring', 'menopause', 'fertility', 'pelvic-health', 'pelvic-floor', 'pelvic-floor-trainer', 'pelvic-floor-exerciser', 'incontinence', 'cramp-relief', 'postpartum', 'pregnancy', 'sex-tech', 'intimate-care', 'contraception'];

/** Extract a numeric price for sorting (rough proxy: first $ amount, or monthly equivalent when obvious). */
/**
 * The old version searched for a "$N/month" pattern ANYWHERE in the price
 * string and preferred it over everything else whenever one existed, so
 * "Oura Ring Gen 3 $299 + $6/month" sorted as $6, and "Natural Cycles $100/
 * year or $13/month" sorted as $13, both landing next to actually-cheap
 * items regardless of Low-to-High/High-to-Low. That's what scattered the
 * sort. Price copy in this catalog always leads with its primary/base price,
 * so the fix is simpler: use the FIRST dollar figure in the string, full
 * stop, with "Free" (an optional paid tier mentioned afterward doesn't
 * change that the base product is free) checked first as $0.
 */
// "Free" only means $0 to sort by when nothing that follows walks it back
// "Free trial, then subscription" and "Free through insurance" both matched
// bare /^free\b/ and sorted as $0 above genuinely cheap products (found live,
// 2026-08-24 bug bash: technically not wrong per the literal word, but reads
// as misleading in a price sort since neither is actually free to most
// users). These fall through to the real-dollar-amount search below instead,
// and to null (sorts last, not first) when no amount is present either.
const CONDITIONAL_FREE_PATTERN = /^free\b.*(trial|then|after|insurance|subscription|starts? at|converts?)/i;

function getSortPrice(item) {
    const s = (item.price || item.stage || '').toString().trim();
    if (!s) return null;
    if (/^free\b/i.test(s) && !CONDITIONAL_FREE_PATTERN.test(s)) return 0;
    // Comma thousands separators ("$2,245+") must be part of the digit match,
    // not just the leading "$2", stripped after matching, not before, so a
    // stray comma elsewhere in the string can't merge two unrelated numbers.
    const amounts = [...s.matchAll(/\$(\d{1,3}(?:,\d{3})*(?:\.\d+)?)/g)];
    return amounts.length > 0 ? parseFloat(amounts[0][1].replace(/,/g, '')) : null;
}

/** Score for default sort: top rated + positive clinical/social/scientific consensus + safety first. */
function hasVerificationLinks(section) {
    if (!section) return 0;
    const links = Array.isArray(section) ? section : (section.links || (section.url ? [section] : []));
    return (links.length > 0 ? 1 : 0);
}

// A brand-new/smaller-company product with zero citations usually means Ayna's content team
// hasn't researched it yet, not evidence the product is bad, this is the single source of
// truth for "cold-start" status, shared by getQualityScore's neutral-default scoring and by
// applyColdStartFloor's page-1 visibility guarantee below, so the two can't drift apart.
function isColdStartItem(item) {
    const v = item.verificationLinks || {};
    return !(hasVerificationLinks(v.doctor) || hasVerificationLinks(v.community) || hasVerificationLinks(v.scientific));
}

function getQualityScore(item, aynaReviews = {}) {
    const v = item.verificationLinks || {};
    const clinical = hasVerificationLinks(v.doctor);
    const social = hasVerificationLinks(v.community);
    const scientific = hasVerificationLinks(v.scientific);
    // Treat "not yet researched" as a neutral middle value rather than a penalty, see
    // isColdStartItem above for why zero citations isn't evidence against a product.
    const hasAnyConsensus = clinical || social || scientific;
    const consensusScore = hasAnyConsensus ? (clinical + social + scientific) : 1.5;
    const aynaRating = getAynaRating(item, aynaReviews[item.id]);
    const hasRating = !item.ratingNote && (aynaRating != null || item.userRating != null);
    const baseRating = item.ratingNote ? 0 : (item.userRating != null ? Number(item.userRating) / 5 : 0);
    const ratedValue = item.ratingNote ? 0 : (aynaRating != null ? aynaRating / 5 : baseRating);
    // Same idea for rating: no rating yet isn't evidence of a bad product, just an unrated one
    // default to a neutral 0.7 (out of 1) instead of 0.
    const rating = hasRating ? ratedValue : 0.7;
    const safetyOk = hasFlaggedRecall(item.safety?.recalls) ? 0 : 1;
    return (rating * 2) + consensusScore + safetyOk;
}

// Deterministic per-(item, seed) hash in [0, 1), same seed always reorders the same way (so a
// single landing's grid doesn't jitter as filters/sort re-render), but a fresh seed each time the
// component mounts (see shuffleSeed in Discovery) produces a different order on the next visit.
function hashToUnitInterval(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 100000) / 100000;
}

const SHUFFLE_JITTER_RANGE = 1.5;

// getQualityScore's neutral cold-start defaults (above) close most of the gap for unrated/
// uncited products, but ~119 of 154 catalog products still cluster in a narrow band near the
// max score (curated content checks nearly every box for most of the catalog), so a cold-start
// product's ~3.9 is still a couple points below that cluster's floor. The standard ±1.5 jitter
// can't close that on its own, give cold-start items a wider band so they get a real (if
// occasional) shot at page-1 visibility instead of a guaranteed spot near the very bottom.
const COLD_START_QUALITY_THRESHOLD = 4.5;
const COLD_START_JITTER_RANGE = 3;

function shuffleJitter(item, seed, baseScore = 0) {
    const range = baseScore < COLD_START_QUALITY_THRESHOLD ? COLD_START_JITTER_RANGE : SHUFFLE_JITTER_RANGE;
    return hashToUnitInterval(`${seed}:${item?.id || ''}`) * range;
}

// Requested 2026-09-16: until each partner brand's full catalog is
// incorporated and a real per-product ranking exists, show only ONE product
// per partner brand in general Browse — not every SKU from every partner —
// and rotate which one on every fresh page load (same seed mechanism as
// shuffleJitter/shuffleSeed above: stable for a single visit, different on
// the next). Non-partner items are untouched. Scoped to the same
// browsingWithoutTextQuery && !personalizationFilter condition as the
// partner-rank sort below, for the same reason: partnership must never
// affect search results or personalized recommendations.
function pickOnePerPartnerBrand(items, seed) {
    const groups = new Map();
    const result = [];
    for (const item of items) {
        const rank = getPartnerBrandRank(item);
        if (rank === null) {
            result.push(item);
            continue;
        }
        if (!groups.has(rank)) groups.set(rank, []);
        groups.get(rank).push(item);
    }
    for (const [rank, group] of groups) {
        if (group.length === 1) {
            result.push(group[0]);
            continue;
        }
        const idx = Math.min(
            group.length - 1,
            Math.floor(hashToUnitInterval(`${seed}:partner-brand:${rank}`) * group.length)
        );
        result.push(group[idx]);
    }
    return result;
}

// Even with the wider cold-start jitter band above, simulating the real catalog (154 products +
// 39 released startups, ~28% of which are cold-start) across 500 random shuffle seeds showed only
// ~14% average page-1 representation for cold-start items, and worse: 35 of the 55 cold-start
// items never once landed on page 1 across all 500 seeds, jitter alone concentrates luck on
// whichever cold-start items happen to hash favorably for a given seed, not a fair rotation across
// all of them. This guarantees a floor instead of leaving it to chance: after the score+jitter sort,
// if fewer than COLD_START_PAGE_FLOOR cold-start items made it into the first `pageSize` results,
// promote the highest score+jitter-ranked cold-start items that didn't (still using the SAME jitter
// roll for this seed, so which items get promoted still rotates seed to seed) into those spots,
// displacing the lowest-ranked non-partner items at the bottom of the page. 6/30 (20%) is a
// deliberately conservative floor, below cold-start's ~28% catalog share, so this narrows the gap
// without displacing enough established, well-reviewed products to feel like a regression for
// users who came for the curated content. Partner-pinned items are never displaced.
const COLD_START_PAGE_FLOOR = 6;

function applyColdStartFloor(rankedList, pageSize) {
    const page = rankedList.slice(0, pageSize);
    const rest = rankedList.slice(pageSize);
    const coldOnPage = page.filter(isColdStartItem).length;
    const shortfall = COLD_START_PAGE_FLOOR - coldOnPage;
    if (shortfall <= 0) return rankedList;

    const promotable = rest.filter(isColdStartItem).slice(0, shortfall);
    if (promotable.length === 0) return rankedList;

    // Displace from the bottom of the page upward, never touching partner-pinned items
    // those stay pinned regardless of this guarantee.
    const displaceable = [];
    for (let i = page.length - 1; i >= 0 && displaceable.length < promotable.length; i--) {
        if (!isPartnerBrandItem(page[i])) displaceable.push(i);
    }
    const newPage = [...page];
    const bumped = [];
    displaceable.forEach((pageIdx, i) => {
        if (i < promotable.length) { bumped.push(newPage[pageIdx]); newPage[pageIdx] = promotable[i]; }
    });
    const promotedIds = new Set(promotable.map((p) => p.id));
    const remainingRest = rest.filter((p) => !promotedIds.has(p.id));
    // Displaced products move to the top of the next page; they used to vanish.
    return [...newPage, ...bumped.reverse(), ...remainingRest];
}

// 'Highest rated' is hidden until cards show ratings (S18).
const PERSONALIZED_KEY = 'ayna_shop_personalized_v1';
// Filters she set herself. Leaving the Shop and coming back keeps them, and
// (founder, Oct 21: every selection survives refresh) so does a refresh: they
// are mirrored to localStorage per account. Clear empties them.
const shopMemo = { uid: null, v: {} };
const SHOP_MEMO_KEY = 'ayna_shop_filters_v1:';
const readShopMemo = (uid) => { try { return JSON.parse(localStorage.getItem(SHOP_MEMO_KEY + (uid || 'guest')) || '{}') || {}; } catch { return {}; } };
const writeShopMemo = (uid, v) => { try { localStorage.setItem(SHOP_MEMO_KEY + (uid || 'guest'), JSON.stringify(v)); } catch { /* storage blocked */ } };
const LIVE_SEARCH_TIMEOUT_MS = 25000;
const SORT_OPTIONS = [
    // Label is swapped to "Best match" only when it really sorts by match (see render).
    { value: 'default', label: 'Featured' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
];

// Pad sub-filters: flow, preference, use case
const PAD_FLOW_OPTIONS = [
    { value: 'all', label: 'All flow' },
    { value: 'heavy', label: 'Heavy flow', tag: 'heavy-flow' },
    { value: 'regular', label: 'Regular' },
    { value: 'light', label: 'Light / Liners', matchText: ['liner', 'light'] },
];
const PAD_PREFERENCE_OPTIONS = [
    { value: 'all', label: 'All' },
    { value: 'organic', label: 'Organic', tag: 'organic' },
    { value: 'mainstream', label: 'Mainstream' },
    { value: 'budget', label: 'Budget', tag: 'cost' },
];
const PAD_USE_CASE_OPTIONS = [
    { value: 'all', label: 'All' },
    { value: 'overnight', label: 'Overnight', matchText: ['overnight'] },
    { value: 'active', label: 'Active', matchText: ['active', 'flexible', 'workout', 'athletic'] },
    { value: 'everyday', label: 'Everyday' },
];

function padMatchesSubFilters(item, padFlow, padPreference, padUseCase) {
    if (item.category !== 'pad') return true;
    const tags = new Set(item.tags || []);
    const text = [(item.name || ''), (item.summary || '')].join(' ').toLowerCase();

    if (padFlow !== 'all') {
        if (padFlow === 'heavy' && !tags.has('heavy-flow')) return false;
        if (padFlow === 'light') {
            const hasLight = PAD_FLOW_OPTIONS.find(o => o.value === 'light')?.matchText?.some(m => text.includes(m));
            if (!hasLight) return false;
        }
        if (padFlow === 'regular') {
            if (tags.has('heavy-flow')) return false;
            const hasLight = PAD_FLOW_OPTIONS.find(o => o.value === 'light')?.matchText?.some(m => text.includes(m));
            if (hasLight) return false;
        }
    }
    if (padPreference !== 'all') {
        if (padPreference === 'organic' && !tags.has('organic')) return false;
        if (padPreference === 'budget' && !tags.has('cost')) return false;
        if (padPreference === 'mainstream' && tags.has('organic')) return false;
    }
    if (padUseCase !== 'all') {
        const opt = PAD_USE_CASE_OPTIONS.find(o => o.value === padUseCase);
        if (opt?.matchText) {
            const hasMatch = opt.matchText.some(m => text.includes(m));
            if (!hasMatch) return false;
        }
        if (padUseCase === 'everyday') {
            const hasOvernight = text.includes('overnight');
            const hasActive = ['active', 'flexible', 'workout', 'athletic'].some(m => text.includes(m));
            if (hasOvernight || hasActive) return false;
        }
    }
    return true;
}

function truncateCardSummary(text, max = 200) {
    if (!text || typeof text !== 'string') return '';
    const t = text.trim();
    if (t.length <= max) return t;
    // Prefer stopping at the end of a full sentence within the limit, so the
    // card teaser reads as one complete thought instead of trailing off
    // mid-clause, full detail is always one tap away in Details.
    const truncated = t.slice(0, max);
    const lastSentenceEnd = Math.max(truncated.lastIndexOf('. '), truncated.lastIndexOf('! '), truncated.lastIndexOf('? '));
    if (lastSentenceEnd > max * 0.4) {
        return truncated.slice(0, lastSentenceEnd + 1).trim();
    }
    return `${truncated.trimEnd()}…`;
}

/** Shared profile/dislikes context builder for the AI search-suggestion calls
 * used by both the typed-search flow (runAiSearch) and the browse-mode AI
 * extension (runBrowseAiRound) so the two can't drift on what "personalized"
 * means. Pure extraction of what runAiSearch already computed inline; the
 * returned values are unchanged from before this was factored out. */
function buildAiProfileContext(personalizationFilter, quizResults) {
    const intake = quizResults?.fullHealthIntake || null;
    const profileSummary = personalizationFilter && intake ? [
        intake.primaryConcerns?.length ? `Concerns: ${intake.primaryConcerns.slice(0, 5).join(', ')}` : '',
        intake.conditions?.length ? `Conditions: ${intake.conditions.filter(c => c !== 'none').join(', ')}` : '',
        intake.productPreferences?.length ? `Preferences: ${intake.productPreferences.join(', ')}` : '',
        intake.goals?.length ? `Goals: ${intake.goals.join(', ')}` : '',
    ].filter(Boolean).join('. ') : '';
    const dislikedProducts = personalizationFilter ? (intake?.dislikedProductsText || '') : '';
    const dislikedTerms = dislikedProducts.split(/[,\n]+/).map(s => s.trim().toLowerCase()).filter(s => s.length > 1);
    return { profileSummary, dislikedProducts, dislikedTerms };
}

/** Shop filters as a side sheet (bottom sheet on phones). Rendered into the
 * page shell so it sits above the Ask ayna dock and is never cut off by it.
 * Filters apply live; the footer button just closes and shows the count. */
/* Nov 4 (founder: "the shop filters need updating, easy to read, consolidate"): the ten
   separate lists are five folding sections (Price, Area, Life stage, Ingredients and values,
   Evidence and reviews). Each heading shows how many are on, Price is open to start, and the
   rest open with a tap. A section's rows share one chip style; small sub-labels only where
   two kinds of choice sit together. */
function FilterSheet({ sections, personalizedToggle, sort = null, resultCount, activeCount, onClear, onClose }) {
    const closeRef = useRef(null);
    const onCloseRef = useRef(onClose);
    useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onCloseRef.current?.(); };
        window.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus({ preventScroll: true });
        return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
    }, []);
    const host = typeof document !== 'undefined' ? (document.querySelector('.app-container') || document.body) : null;
    if (!host) return null;
    const shown = sections.map((sec) => ({ ...sec, rows: sec.rows.filter((r) => r.extra || r.options.length > 0) })).filter((sec) => sec.rows.length > 0);
    return createPortal(
        <div className="ay-shopfilters" role="presentation">
            <button type="button" className="ay-shopfilters__scrim" aria-label="Close filters" tabIndex={-1} onClick={onClose} />
            <div className="ay-shopfilters__sheet" role="dialog" aria-modal="true" aria-labelledby="ay-shopfilters-title">
                <header className="ay-shopfilters__head">
                    <h2 id="ay-shopfilters-title">Filters{activeCount ? <span className="ay-shopfilters__count">{activeCount}</span> : null}</h2>
                    <button type="button" ref={closeRef} className="ay-shopfilters__close" aria-label="Close filters" onClick={onClose}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                    </button>
                </header>
                <div className="ay-shopfilters__body">
                    {personalizedToggle && <div className="ay-shopfilters__group is-mobile-only">{personalizedToggle}</div>}
                    {sort && (
                        <fieldset className="ay-shopfilters__group is-mobile-only">
                            <legend>Sort</legend>
                            <div className="ay-shopfilters__chips">
                                {sort.choices.map(([v, l]) => (
                                    <button key={v} type="button" className={sort.value === v ? 'is-on' : ''} aria-pressed={sort.value === v} onClick={() => sort.set(v)}>{l}</button>
                                ))}
                            </div>
                            {sort.note}
                        </fieldset>
                    )}
                    {shown.map((sec) => {
                        const on = sec.rows.reduce((n, r) => n + (r.extra ? (r.count || 0) : (r.value && r.value !== 'all' && r.options.some(([v]) => v === r.value) ? 1 : 0)), 0);
                        return (
                            <details key={sec.title} className="ay-shopfilters__sec" open={sec.open || on > 0}>
                                <summary>
                                    <span>{sec.title}</span>
                                    {on > 0 && <span className="ay-shopfilters__on">{on}</span>}
                                    {sec.hint && !on && <small>{sec.hint}</small>}
                                    <i aria-hidden="true" />
                                </summary>
                                <div className="ay-shopfilters__secbody">
                                    {sec.rows.map((r, i) => (
                                        <div key={r.label || i} className="ay-shopfilters__row" role="group" aria-label={r.label || sec.title}>
                                            {r.label && <p className="ay-shopfilters__sub">{r.label}</p>}
                                            {r.extra || (
                                                <div className="ay-shopfilters__chips">
                                                    {r.options.map(([v, l]) => (
                                                        <button key={v} type="button" className={r.value === v ? 'is-on' : ''} aria-pressed={r.value === v} onClick={() => r.set(r.value === v ? 'all' : v)}>{l}</button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </details>
                        );
                    })}
                </div>
                <footer className="ay-shopfilters__foot">
                    <button type="button" className="ay-shopfilters__clear" onClick={onClear} disabled={!activeCount}>Clear all</button>
                    <button type="button" className="ay-shopfilters__apply" onClick={onClose}>
                        {resultCount === 1 ? 'Show 1 product' : `Show ${resultCount} products`}
                    </button>
                </footer>
            </div>
        </div>,
        host,
    );
}

// Filter words the search treats as must-haves; dropped to offer a wider search when nothing passes.
const RELAX_RE = /\b(?:vegan|plant[- ]based|organic|cruelty[- ]?free|reusable|washable|fragrance[- ]?free|unscented|scent[- ]?free|latex[- ]?free|non[- ]?hormonal|hormone[- ]?free|hsa|fsa|(?:hsa|fsa)[- ]eligible|cheap(?:er|est)?|affordable|budget|inexpensive|(?:under|below|less than|up to)\s*\$?\s*\d+(?:\.\d+)?(?:\s*(?:dollars|bucks))?)\b/gi;
export function relaxedQuery(q) {
    const r = String(q || '').replace(RELAX_RE, ' ').replace(/\s+/g, ' ').trim();
    return r && r.toLowerCase() !== String(q || '').trim().toLowerCase() && r.split(' ').some((w) => w.length > 2) ? r : '';
}

export default function Discovery({ trackedProducts, toggleTrackProduct, myProducts, onToggleProduct, joinedWaitlists, toggleJoinWaitlist, omittedProducts, toggleOmitProduct, setCurrentView, onOpenProduct, initialSearch, recommendedProductIds, aynaReviews = {}, initialCategory, initialMacroGroup, initialPadFlow, initialPadPreference, initialPadUseCase, initialSymptom, hasQuizFrustrations = false, hasHealthImport = false, quizResults = null, healthProfile = null, savedProducts = {}, onToggleSaved, user = null, onRequirePersonalizeAuth = null, onAsk = null, matchOpts: matchOptsProp = null, inExplore = false, initialType = null, onOpenReads = null, lockType = false, active = true }) {
    // Arriving with an intent (a category link, a search) starts fresh; plain "Shop" restores her own filters.
    const memoUid = user?.id || '';
    if (shopMemo.uid !== memoUid) { shopMemo.uid = memoUid; shopMemo.v = readShopMemo(memoUid); }
    const arrivedWithIntent = Boolean(initialSearch || initialCategory || initialMacroGroup || initialPadFlow || initialPadPreference || initialPadUseCase || initialSymptom);
    // Catalog and search engine both here (they load after first paint).
    const catalogReady = useCatalogReady();
    const searchReady = useSearchReady();
    const ready = catalogReady && searchReady;
    // Browsing without a query needs only the catalog: the grid paints as soon
    // as it arrives instead of also waiting for the search engine's index
    // (about 0.3s on a throttled phone, the Shop's LCP path once its first
    // products sit on the first screen). Anything typed still waits for both.
    const gridReady = catalogReady && (searchReady || !(initialSearch || '').trim());
    const memo = (key, fallback) => (!arrivedWithIntent && shopMemo.v[key] !== undefined ? shopMemo.v[key] : fallback);

    const [macroGroup, setMacroGroup] = useState(() => {
        // initialMacroGroup (a whole care area, e.g. from "Swap" in the
        // ecosystem view) sets ONLY the broader group, leaving every
        // category within it visible, narrower than initialCategory,
        // which also pins categoryFilter down to that one specific type.
        if (!arrivedWithIntent && shopMemo.v.macroGroup) return shopMemo.v.macroGroup;
        if (initialMacroGroup && initialMacroGroup !== 'all') return initialMacroGroup;
        if (!initialCategory || initialCategory === 'all') return 'all';
        return MACRO_GROUPS.find(g => g.categories.includes(initialCategory))?.id || 'all';
    });
    const [categoryFilter, setCategoryFilter] = useState(() => memo('categoryFilter', initialCategory || 'all'));
    // lockType: the Shop and Services tabs pick the type (founder, Oct 26), so it follows the tab and the toggle hides.
    const [typeFilter, setTypeFilter] = useState(() => (lockType ? (initialType === 'services' ? 'services' : 'all') : initialType || memo('typeFilter', 'all')));
    useEffect(() => { if (lockType) setTypeFilter(initialType === 'services' ? 'services' : 'all'); }, [lockType, initialType]);
    const [searchQuery, setSearchQuery] = useState(initialSearch || '');
    // Nov 27 audit: the Services page suggested "organic tampons for a heavy flow"; it now suggests services.
    const onServices = typeFilter === 'services';
    const searchPlaceholder = useRotatingPlaceholder(onServices ? SERVICE_SEARCH_EXAMPLES : SEARCH_PLACEHOLDER_EXAMPLES, { prefix: 'Try: ', fallback: onServices ? 'Search services' : 'Search products', enabled: !searchQuery });
    const [submittedQuery, setSubmittedQuery] = useState(initialSearch || '');
    const [sortBy, setSortBy] = useState(() => memo('sortBy', 'default'));
    // Cards fade in on first load only; after that, filter changes swap in place.
    const [gridSettled, setGridSettled] = useState(false);
    // The count waits until the list stops changing (it read 246, 245, 244 while the catalog loaded).
    const [shownCount, setShownCount] = useState(null);
    useEffect(() => { if (!ready) return undefined; const t = window.setTimeout(() => setGridSettled(true), 1200); return () => window.clearTimeout(t); }, [ready]);
    // Freshly generated on every mount, Discovery unmounts/remounts on each navigation to it,
    // so this reshuffles the browsing grid's default order every time a user lands on the page,
    // without reshuffling mid-visit as filters/sort change.
    // A new order every time she opens Browse (Eliz, 2026-10-21), so she isn't
    // shown the same products each visit. Partner brands keep their ranked spots
    // at the top; which product each partner shows rotates with the same seed.
    // Coming back from a product page keeps the order (App.jsx keeps the Shop
    // mounted then), so she doesn't lose her place.
    const [shuffleSeed] = useState(() => `visit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
    // Personalization starts on only with an account. Signed out with quiz
    // answers, picking "Best match" turns it on for this visit (QA round 2:
    // same answers and engine as For you).
    // Remembered choice wins, so a reload never flips the toggle after first paint (S02).
    const storedPersonalized = (() => { try { return localStorage.getItem(PERSONALIZED_KEY); } catch { return null; } })();
    const [personalizationFilter, setPersonalizationFilter] = useState(Boolean(user) && (storedPersonalized === null ? true : storedPersonalized === '1'));
    // Her answers, from the same source as For you (signed out too, QA round 2):
    // any need the engine reads from her quiz, or the older frustrations / a health import.
    const hasAnswers = hasMatchAnswers({ quizResults, healthProfile, hasQuizFrustrations, hasHealthImport });
    const hasProfileForSort = hasAnswers;
    const [showFilters, setShowFilters] = useState(false);
    const [priceFilter, setPriceFilter] = useState(() => memo('priceFilter', 'all'));
    const [ratingFilter, setRatingFilter] = useState(() => memo('ratingFilter', 'all'));
    const [eligibilityFilter, setEligibilityFilter] = useState(() => memo('eligibilityFilter', 'all'));
    const [sustainabilityFilter, setSustainabilityFilter] = useState(() => memo('sustainabilityFilter', 'all'));
    const [lifeStageFilter, setLifeStageFilter] = useState(() => memo('lifeStageFilter', 'all'));
    const [formatFilter, setFormatFilter] = useState(() => memo('formatFilter', 'all'));
    // Nov 9 (founder: "add the personalized button back, like only your personalized"): show only her matches.
    const [onlyMine, setOnlyMine] = useState(false);
    const [aynaFilter, setAynaFilter] = useState(() => memo('aynaFilter', 'all'));
    // No filter turns itself on from her profile (Oct 16): filters are only what she picks.
    const [preferenceFilter, setPreferenceFilter] = useState(() => memo('preferenceFilter', 'all'));
    // "Leave out" chips (Explore audit v3, #17): only products labeled free of each one.
    const [avoidAttrs, setAvoidAttrs] = useState([]);
    const myAvoid = useMemo(() => herAvoidAttrs(quizResults), [quizResults]);
    const gridViewsRef = useRef(null);

    // Signing in mid-visit applies her remembered choice once; nothing flips after that.
    const hadUser = useRef(Boolean(user));
    useEffect(() => {
        if (user && !hadUser.current) {
            hadUser.current = true;
            let stored = null;
            try { stored = localStorage.getItem(PERSONALIZED_KEY); } catch { /* private mode */ }
            setPersonalizationFilter(stored === null ? true : stored === '1');
        }
    }, [user]);
    const [padFlowFilter, setPadFlowFilter] = useState(() => memo('padFlowFilter', initialPadFlow || 'all'));
    const [padPreferenceFilter, setPadPreferenceFilter] = useState(() => memo('padPreferenceFilter', initialPadPreference || 'all'));
    const [padUseCaseFilter, setPadUseCaseFilter] = useState(() => memo('padUseCaseFilter', initialPadUseCase || 'all'));
    const [symptomFilter] = useState(initialSymptom || 'all');
    useEffect(() => {
        shopMemo.v = { macroGroup, categoryFilter, typeFilter, sortBy, priceFilter, ratingFilter, eligibilityFilter, sustainabilityFilter, lifeStageFilter, formatFilter, aynaFilter, preferenceFilter, padFlowFilter, padPreferenceFilter, padUseCaseFilter };
        writeShopMemo(shopMemo.uid, shopMemo.v);
    }, [macroGroup, categoryFilter, typeFilter, sortBy, priceFilter, ratingFilter, eligibilityFilter, sustainabilityFilter, lifeStageFilter, formatFilter, aynaFilter, preferenceFilter, padFlowFilter, padPreferenceFilter, padUseCaseFilter]);
    const [aiSuggestions, setAiSuggestions] = useState([]);
    const [, setAiQuerySummary] = useState('');
    const [aiRelatedSearches, setAiRelatedSearches] = useState([]);
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState(null);
    const [searchSubmitted, setSearchSubmitted] = useState(false);
    const aiAbortRef = useRef(null);
    const pendingSearchRef = useRef(null);
    const inferredCategoryRef = useRef(null);
    const debounceRef = useRef(null);
    // Browse-mode AI extension (no-query browsing): fully separate from the
    // aiSuggestions/runAiSearch state above so the typed-search flow can't be
    // entangled by it. browseAiSuggestions accumulates across "Load more"
    // rounds (unlike aiSuggestions, which is replaced wholesale per search);
    // browseAiRounds bounds how many generation rounds a single browse
    // context gets (see MAX_BROWSE_AI_ROUNDS below).
    const [browseAiSuggestions, setBrowseAiSuggestions] = useState([]);
    // Mirrors browseAiSuggestions synchronously, kept in lockstep everywhere the state is
    // set (reset effect below, and inside runBrowseAiRound). Needed because computing "how
    // many of this round's suggestions are actually new" requires reading the array as it
    // stands *right now*, doing that inside a setBrowseAiSuggestions(prev => ...) functional
    // updater instead (mutating an outer `freshCount` variable as a side effect of the
    // updater) is impure, and React is explicitly allowed to invoke an updater function more
    // than once for a single call (e.g. to compute eager state), confirmed live: doing it
    // that way made a round's *correctly-computed* fresh-item count silently read back as 0
    // after the setState call returned, on a round that had in fact added 4 genuinely new
    // products, which falsely tripped the "this looks like a dry/exhausted round" logic
    // below and cut a typed search's "Load more" continuation short after only 2 rounds.
    // Reading/writing this ref instead of `prev` sidesteps the double-invoke pitfall entirely.
    const browseAiSuggestionsRef = useRef([]);
    const [browseAiRounds, setBrowseAiRounds] = useState(0);
    // Rounds allowed so far for this scope; each "Load more" tap past it adds another batch.
    const [browseAiBudget, setBrowseAiBudget] = useState(AUTO_BROWSE_AI_ROUNDS);
    const [browseAiLoading, setBrowseAiLoading] = useState(false);
    const browseAiAbortRef = useRef(null);
    // Synchronous guard against two overlapping runBrowseAiRound calls processing the same
    // round concurrently (the trigger effect firing again before the in-flight call's state
    // updates have committed), browseAiLoading is a state value and only reflects reality a
    // render cycle later, which isn't fast enough to close this window.
    const browseAiInFlightRef = useRef(false);
    // How many CONSECUTIVE rounds in a row added zero genuinely new products.
    // One dry round isn't strong evidence a category is exhausted, the model
    // can repeat itself on a single batch and still have real, distinct
    // products left to suggest on the next one (confirmed live: a typed
    // search for "Kegel trainer" stopped dead after round 3 of a possible
    // 10, on one unlucky duplicate batch, while later rounds for the same
    // query independently found more real products). Only give up after two
    // in a row.
    const dryRoundStreakRef = useRef(0);
    // X6: a failing AI search gets ONE retry, then stops (it used to fire ~11
    // failing requests per search). Config/auth/rate-limit errors stop at once.
    const failStreakRef = useRef(0);
    // Set when a round's fetchSearchSuggestions call itself failed (rate
    // limit, auth required, server error) rather than genuinely succeeding
    // with zero new suggestions, fetchSearchSuggestions never throws on
    // these, it resolves with `suggestions: []` and an `error`/`code`
    // field (see src/utils/fetchSearchSuggestions.js), which is otherwise
    // indistinguishable from "the AI legitimately found nothing new" and
    // was wrongly counted toward dryRoundStreakRef, confirmed live: after
    // this session's own heavy testing tripped the 15-req/hour rate limit,
    // two back-to-back 429s got treated as proof a category was exhausted
    // and showed "that's everything we could find" for a query that had
    // never actually been checked.
    const [browseAiErrorCode, setBrowseAiErrorCode] = useState(null);
    const [dsldProducts, setDsldProducts] = useState([]);
    const [dsldLoading, setDsldLoading] = useState(false);
    const [resolvedImages, setResolvedImages] = useState({});
    // Pagination: rendering every matching product as a full DOM card at once
    // (previously up to the whole ~159+ product catalog, unconditionally) was
    // the actual render-cost bottleneck, not image loading, which already had
    // caching/concurrency limits. "Load more" reveals additional batches
    // instead of mounting everything up front.
    // Bounds how many browse-AI generation rounds a single browse context
    // (macro group + category + personalization) can trigger. Raised from 2
    // to 10 per explicit direction: browsing a category should feel
    // effectively endless (there are real products in every category well
    // beyond what the static catalog holds), not stop after one extra
    // batch. Still bounded, not literally infinite, a genuinely
    // open-ended browse session (someone holding "Load more") shouldn't be
    // able to run unlimited paid LLM calls, but 10 rounds x ~8 items is
    // ~80 additional real products per category before it stops offering
    // more, which is the point where the model would likely be repeating
    // itself anyway.
    const MAX_BROWSE_AI_ROUNDS = 10;
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    // LCP (final layout pass): the first products are on the first screen of a
    // phone now, so the grid's first paint is only its first 6 cards; the rest
    // of the page follows once the browser is idle (same list, nothing reorders).
    const [firstPaintCap, setFirstPaintCap] = useState(6);
    useEffect(() => {
        if (!gridReady || firstPaintCap === Infinity) return undefined;
        // After the first cards' photos have had a moment to paint (idle, or 0.6s at most).
        const ric = window.requestIdleCallback ? window.requestIdleCallback(() => setFirstPaintCap(Infinity), { timeout: 600 }) : null;
        const t = ric == null ? window.setTimeout(() => setFirstPaintCap(Infinity), 400) : null;
        return () => { if (ric != null) window.cancelIdleCallback(ric); if (t != null) window.clearTimeout(t); };
    }, [gridReady, firstPaintCap]);
    const recommendedRank = useMemo(() => new Map((recommendedProductIds || []).map((id, index) => [id, index])), [recommendedProductIds]);

    // AI-discovered products (api/discover-products.js), human-approved only
    // /api/products already filters to is_active=true, and a discovered row is
    // never is_active until scripts/review-discovered-products.mjs approves it
    // (see supabase/product_catalog_discovery.sql). This is additive on top of
    // the bundled catalog, not a replacement for it: loadProductCatalog() falls
    // back to the bundled copy on any failure, so filtering to source==='discovered'
    // here means a fallback response (source:'bundled') just contributes nothing,
    // never duplicates the bundled products it already contains.
    const [discoveredProducts, setDiscoveredProducts] = useState([]);
    React.useEffect(() => {
        let cancelled = false;
        loadProductCatalog().then(({ source }) => {
            if (cancelled || source === 'bundled') return;
            // The live catalog is now adopted by ALL_PRODUCTS for matching too.
            // Keep this compatibility list empty so Shop does not duplicate rows.
            setDiscoveredProducts([]);
        }).catch(() => {});
        return () => { cancelled = true; };
    }, []);

    // Arriving here with a query already set, the landing hero search box,
    // a shared/bookmarked ?q= link, a related-search chip elsewhere in the
    // app, used to only pre-fill the search box's text. It never actually
    // submitted, so searchSubmitted stayed false and the whole AI-fallback
    // engine below (runAiSearch / runBrowseAiRound) never fired: a query with
    // zero catalog matches (confirmed live: "hair") landed on a bare "No
    // matches" with none of the AI-suggested-product machinery this file
    // already builds ever running. runSearch() is exactly what pressing
    // Enter in this page's own search box does, routing the initial query
    // through it (instead of just setting the two pieces of text state)
    // makes a preset query behave identically to a manually typed-and-submitted
    // one, category nudges and all.
    React.useEffect(() => {
        if (initialSearch === undefined) return;
        // A preset search runs once the catalog and engine are here (corrections, nudges, matches).
        if (!ready) return;
        if (initialSearch && initialSearch.trim().length >= 2) {
            // runSearch is a plain (non-memoized) function defined later in this
            // component, intentionally NOT a dependency here, since its identity
            // changes every render and would re-fire this effect in a loop.
            runSearch(initialSearch);
        } else {
            setSearchQuery(initialSearch);
            setSubmittedQuery(initialSearch || '');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialSearch, ready]);

    // Mirror the submitted query into ?q= so a tab discard/reload while browsing
    // Discovery (or coming back to a backgrounded tab that got reloaded) restores
    // what was searched, not just the page you were on. App.jsx seeds the initial
    // query from this same param on load; this keeps it current as the user
    // types further searches that never go back through App.jsx.
    React.useEffect(() => {
        const url = new URL(window.location.href);
        const q = submittedQuery.trim();
        if (q) url.searchParams.set('q', q);
        else url.searchParams.delete('q');
        if (url.search !== window.location.search) {
            window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}`);
        }
    }, [submittedQuery]);

    React.useEffect(() => {
        if (initialCategory) setCategoryFilter(initialCategory);
    }, [initialCategory]);

    React.useEffect(() => {
        if (initialPadFlow) setPadFlowFilter(initialPadFlow);
        if (initialPadPreference) setPadPreferenceFilter(initialPadPreference);
        if (initialPadUseCase) setPadUseCaseFilter(initialPadUseCase);
    }, [initialPadFlow, initialPadPreference, initialPadUseCase]);

    const combined = useMemo(() => {
        if (!gridReady) return [];
        // Ayna doesn't sell or dispense prescriptions, so prescription-only items
        // (birth control requiring an Rx, HRT patches/inserts, etc.) never show as
        // shoppable products here, searching what they treat (e.g. "hormone
        // replacement therapy") surfaces telehealth providers that prescribe it instead.
        const products = filterPrescriptionCareGate(ALL_PRODUCTS).map(p => ({ ...p, isStartup: false }));
        // Released startups appear as normal products (no startup badge); unreleased are only on Startups page
        const releasedAsProducts = RELEASED_STARTUPS.map(s => ({
            ...s,
            isStartup: false,
            type: 'digital',
            summary: s.description || s.tagline,
            price: s.stage || ''
        }));
        // discoveredProducts are already the client-ready shape /api/products
        // returns (toClientProduct in api/products.js), so no mapping needed
        // just stamp isStartup like the other two sources for consistent shape.
        const discovered = filterPrescriptionCareGate(discoveredProducts).map(p => ({ ...p, isStartup: false }));
        // Browsing (no search): products only, same as the app's Products tab (QA3 M8), so both
        // say "252 products"; services have their own tab. A search still reaches services
        // (e.g. "hormone replacement therapy" finds the telehealth providers that prescribe it).
        // Explore's Services toggle (one shop page, Oct 26) lists the services too.
        const wantsServices = inExplore && typeFilter === 'services';
        if (!String(submittedQuery || '').trim() && !wantsServices) return [...products.filter((p) => p.type !== 'digital'), ...discovered.filter((p) => p.type !== 'digital')];
        return [...products, ...releasedAsProducts, ...discovered];
    }, [discoveredProducts, gridReady, submittedQuery, inExplore, typeFilter]);

    // Behavior signals for the matching engine (saved, Not for me, in her
    // ecosystem). Memoized: the engine caches profiles by this object.
    const matchOpts = useMemo(
        () => matchOptsProp || behaviorFrom({ saved: savedProducts, omitted: omittedProducts, inEcosystem: myProducts }),
        [matchOptsProp, savedProducts, omittedProducts, myProducts]
    );

    const combinedRelevance = useMemo(() => {
        const map = new Map();
        // No answers and no health data: every score is null or 0, so skip the
        // engine entirely (it built a passport for each of ~300 products, about
        // 1.7s of a throttled phone's first Shop render).
        if (!quizResults && !healthProfile) return map;
        combined.forEach((item) => {
            map.set(item.id, getProductRelevanceScore(item, quizResults, healthProfile, matchOpts));
        });
        return map;
    }, [combined, quizResults, healthProfile, matchOpts]);

    // "Personalized" = every product that helps with one of her needs and passed her safety
    // checks, best match first (Nov 9, founder: "we're not finding cures, we're finding symptom
    // management, make sure every product is accounted for"). Unrelated, held and excluded
    // products score 0 and stay out; the % still says how strong each fit is.
    const personalizedSet = useMemo(() => {
        const set = new Set();
        combinedRelevance.forEach((score, id) => {
            if (score != null && score > 0) set.add(id);
        });
        return set;
    }, [combinedRelevance]);

    const recommendedSet = personalizedSet;

    const availableMacroGroups = useMemo(
        // Before the catalog arrives, every area (each has products), so the tab row never jumps.
        () => (gridReady ? MACRO_GROUPS.filter((group) => group.id === 'all' || combined.some((item) => itemMatchesMacroGroup(item, group.id))) : MACRO_GROUPS),
        [combined, gridReady]
    );



    // Shared by the catalog grid AND the AI-suggestion merge below. AI
    // suggestions used to be appended after filtering, so a selected
    // preference/price/rating/FSA filter didn't apply to them (2026-09-22 audit).
    const preferenceOptions = useMemo(() => availablePreferenceOptions(combined), [combined]);
    // Only offer filter values that match at least one real product — options
    // that always returned an empty grid (4+ stars with no verified ratings,
    // Recyclable, Low Waste) read as broken controls (2026-09-22 audit).
    const sustainabilityOptions = useMemo(() => SUSTAINABILITY_OPTIONS
        .filter((opt) => opt.value === sustainabilityFilter || combined.some((item) => matchesSustainability(item, opt.value))), [combined, sustainabilityFilter]);
    const hasFourPlusRated = useMemo(() => combined.some((item) => {
        const rating = item.ratingNote ? null : (getAynaRating(item, aynaReviews[item.id]) ?? (item.userRating != null ? Number(item.userRating) : null));
        return Number.isFinite(rating) && rating >= 4;
    }), [combined, aynaReviews]);

    const passesActiveFilters = useCallback((item, skipCategory = false) => {
            if (omittedProducts[item.id]) return false;
            // ayna is 18+: products made for teens are not sold or suggested here.
            if (isTeenProduct(item)) return false;
            // An explicit FSA/HSA filter should search the full eligible catalog,
            // not only the user's personalized subset.
            // Personalized RANKS the catalog (best matches first); it never hides
            // products. Hiding left Shop with 1 to 4 items for most profiles.
            // Major Browse category chips. Match explicit categories first and
            // fall back to real catalog wording so newer Skin/Hair/etc. products
            // can participate without changing the data schema.
            if (!skipCategory && !itemMatchesMacroGroup(item, macroGroup)) return false;
            // Sub-category filter within the selected group
            if (!skipCategory && categoryFilter !== 'all' && item.category !== categoryFilter) return false;
            // Products vs apps and services (telehealth is care, whatever its record says).
            if (typeFilter !== 'all') {
                const service = isServiceListing(item); // shared with the home page counts (data/catalogCounts.js)
                if (typeFilter === 'services' ? !service : service) return false;
            }
            if (!skipCategory && categoryFilter === 'pad' && !padMatchesSubFilters(item, padFlowFilter, padPreferenceFilter, padUseCaseFilter)) return false;
            if (!skipCategory && categoryFilter === 'supplement' && symptomFilter !== 'all') {
                const ids = SYMPTOM_TO_SUPPLEMENTS[symptomFilter];
                if (ids && !ids.includes(item.id)) return false;
            }

            const numericPrice = getSortPrice(item);
            if (priceFilter === 'under-25' && !(numericPrice != null && numericPrice < 25)) return false;
            // Ranges no longer overlap at $50 and $100; subscriptions have their own option.
            if (priceFilter === '25-50' && !(numericPrice != null && numericPrice >= 25 && numericPrice < 50)) return false;
            if (priceFilter === '50-100' && !(numericPrice != null && numericPrice >= 50 && numericPrice < 100)) return false;
            if (priceFilter === '100-plus' && !(numericPrice != null && numericPrice >= 100)) return false;
            if (priceFilter === 'subscription' && !/month|subscription|\/mo\b|per year|\/year|annual/i.test(`${item.price || ''} ${item.priceNote || ''} ${item.priceSub || ''}`)) return false;

            if (ratingFilter === '4-plus') {
                const rating = item.ratingNote ? null : (getAynaRating(item, aynaReviews[item.id]) ?? (item.userRating != null ? Number(item.userRating) : null));
                if (!(Number.isFinite(rating) && rating >= 4)) return false;
            }

            const eligibility = getExplicitEligibility(item);
            if (eligibilityFilter === 'fsa' && !eligibility.fsa) return false;
            if (eligibilityFilter === 'hsa' && !eligibility.hsa) return false;
            if (eligibilityFilter === 'fsa-hsa' && !(eligibility.fsa || eligibility.hsa)) return false;

            if (aynaFilter === 'best-match' && !(getProfileMatchPercentForProduct(item, quizResults, healthProfile, matchOpts) >= 50)) return false;
            if (aynaFilter === 'clinician' && !hasClinicianSupport(item)) return false;
            if (aynaFilter === 'community' && !hasCommunitySupport(item, aynaReviews[item.id])) return false;
            if (aynaFilter === 'ecosystem' && !myProducts?.[item.id]) return false;
            if (!matchesPreference(item, preferenceFilter)) return false;

            if (!matchesSustainability(item, sustainabilityFilter)) return false;
            if (!matchesLifeStage(item, lifeStageFilter)) return false;
            if (!matchesFormat(item, formatFilter)) return false;
            // Nov 9 (founder: "add the personalized button back, like only your personalized"): Personalized shows only her matches.
            // Focus group (Linda, Oct 19): with Personalized on, a search for a product outside her matches
            // found nothing, so it looked like ayna didn't have it. A search looks through everything;
            // Personalized still applies when she is browsing.
            if ((onlyMine || (!String(submittedQuery || '').trim() && personalizationFilter && hasAnswers && personalizedSet.size > 0)) && !personalizedSet.has(item.id)) return false;
            if (!passesAvoid(item, avoidAttrs)) return false;
            return true;
    }, [submittedQuery, avoidAttrs, omittedProducts, personalizationFilter, eligibilityFilter, personalizedSet, macroGroup, categoryFilter, typeFilter, padFlowFilter, padPreferenceFilter, padUseCaseFilter, symptomFilter, priceFilter, ratingFilter, aynaReviews, aynaFilter, quizResults, healthProfile, myProducts, preferenceFilter, sustainabilityFilter, lifeStageFilter, formatFilter, onlyMine, hasAnswers, matchOpts]);

    const filtered = useMemo(() => {
        const applyFilters = (items, skipCategory = false) => items.filter((item) => passesActiveFilters(item, skipCategory));

        let list = applyFilters(combined);

        const qTrim = submittedQuery.trim();
        let scoreById = null;
        if (qTrim) {
            const scoreItem = (item) => ({
                item,
                matchScore: scoreSearchMatch(qTrim, item),
            });
            let scored = list.map(scoreItem).filter((x) => x.matchScore > 0);

            if (categoryFilter !== 'all') {
                const bestScopedScore = scored.reduce((max, x) => Math.max(max, x.matchScore), 0);
                const broadList = applyFilters(combined, true);
                const broadScored = broadList.map(scoreItem).filter((x) => x.matchScore > 0);
                const bestBroadScore = broadScored.reduce((max, x) => Math.max(max, x.matchScore), 0);
                // Widen past the active category tab whenever nothing in it matched, or something
                // outside it matches meaningfully better, e.g. searching "heating pad for cramps"
                // while browsing the Pads tab should surface the actual heating pad, not just period
                // pads that happen to share the word "pad" with the query.
                if (scored.length === 0 || bestBroadScore > bestScopedScore) {
                    scored = broadScored;
                }
            }

            // Nov 6: a strong, specific hit ("heating pad") drops the long tail that only shares one
            // word with it (every period pad), so the grid isn't 40 off-topic products deep.
            const topScore = scored.reduce((m, x) => Math.max(m, x.matchScore), 0);
            if (topScore >= 12 && scored.length > 8) {
                const strong = scored.filter((x) => x.matchScore >= topScore * 0.25);
                if (strong.length >= 3) scored = strong;
            }
            list = scored.map((x) => x.item);
            scoreById = new Map(scored.map((x) => [x.item.id, x.matchScore]));
        }

        const matchTieBreak = (a, b) => {
            if (!scoreById) return 0;
            return (scoreById.get(b.id) ?? 0) - (scoreById.get(a.id) ?? 0);
        };
        // "Best match" (personalized on, with a profile) sorts by the same
        // match % the cards show, highest first, so the order never contradicts
        // the numbers.
        // 'best' is also saved as-is when picked before she had a profile; once
        // she has one it sorts by match, until then it keeps the Featured order.
        const sortByShownMatch = (sortBy === 'default' || sortBy === 'best') && personalizationFilter && hasAnswers;
        const shownPct = sortByShownMatch ? new Map(list.map((it) => [it.id, shownMatchPercent(getProductMatchDetailsForProduct(it, quizResults, healthProfile, matchOpts))])) : null;

        // Price sorts compare like with like: products first, then apps and services
        // (a free app or "$0-15/visit" used to lead "low to high").
        const isServiceItem = (it) => it.type === 'digital' || ['telehealth', 'tracker', 'mental-health'].includes(it.category);
        if (sortBy === 'price-asc') {
            list = [...list].sort((a, b) => {
                if (isServiceItem(a) !== isServiceItem(b)) return isServiceItem(a) ? 1 : -1;
                const pa = getSortPrice(a);
                const pb = getSortPrice(b);
                if (pa == null && pb == null) {
                    const m = matchTieBreak(a, b);
                    if (m !== 0) return m;
                    return 0;
                }
                if (pa == null) return 1;
                if (pb == null) return -1;
                if (pa !== pb) return pa - pb;
                return matchTieBreak(a, b);
            });
        } else if (sortBy === 'price-desc') {
            list = [...list].sort((a, b) => {
                if (isServiceItem(a) !== isServiceItem(b)) return isServiceItem(a) ? 1 : -1;
                const pa = getSortPrice(a);
                const pb = getSortPrice(b);
                if (pa == null && pb == null) {
                    const m = matchTieBreak(a, b);
                    if (m !== 0) return m;
                    return 0;
                }
                if (pa == null) return 1;
                if (pb == null) return -1;
                if (pa !== pb) return pb - pa;
                return matchTieBreak(a, b);
            });
        } else if (sortBy === 'rating') {
            list = [...list].sort((a, b) => {
                const ra = a.ratingNote ? null : (getAynaRating(a, aynaReviews[a.id]) ?? (a.userRating != null ? Number(a.userRating) : null));
                const rb = b.ratingNote ? null : (getAynaRating(b, aynaReviews[b.id]) ?? (b.userRating != null ? Number(b.userRating) : null));
                if (ra == null && rb == null) return matchTieBreak(a, b);
                if (ra == null) return 1;
                if (rb == null) return -1;
                if (rb !== ra) return rb - ra;
                return matchTieBreak(a, b);
            });
        } else if (sortByShownMatch) {
            list = sortByBestMatch(list, (it) => shownPct.get(it.id), matchTieBreak);
        } else {
            const browsingWithoutTextQuery = !scoreById;
            // Only Featured (the default order) reshuffles on each visit (main #74). "Best match"
            // picked before she has a profile falls back here, but keeps one fixed order.
            const orderSeed = sortBy === 'best' ? 'best-match-stable' : shuffleSeed;
            // Featured leads with one product per partner brand; the brand's other
            // products stay in the Shop in their normal place (they used to be
            // hidden, so the count changed from load to load).
            // Founder, Oct 29: with personalization switched OFF, partners lead in
            // their set order for everyone, profile or not (the partner disclosure
            // says exactly this). With it ON, or in a text search, partnership
            // never moves anything, and it never touches a match percent.
            const featuredLead = browsingWithoutTextQuery && !personalizationFilter
                ? new Set(pickOnePerPartnerBrand(list, orderSeed).filter((it) => getPartnerBrandRank(it) !== null).map((it) => it.id))
                : null;
            const leadRank = (it) => (featuredLead && featuredLead.has(it.id) ? getPartnerBrandRank(it) : null);
            list = [...list].sort((a, b) => {
                const m = matchTieBreak(a, b);
                if (m !== 0) return m;
                // When personalized results are on, preserve the real recommendation engine's
                // ranking instead of manufacturing a new match order in the UI.
                if (personalizationFilter && recommendedSet.size > 0) {
                    const ra = recommendedRank.has(a.id) ? recommendedRank.get(a.id) : Number.MAX_SAFE_INTEGER;
                    const rb = recommendedRank.has(b.id) ? recommendedRank.get(b.id) : Number.MAX_SAFE_INTEGER;
                    if (ra !== rb) return ra - rb;
                    const sa = combinedRelevance.get(a.id) ?? 0;
                    const sb = combinedRelevance.get(b.id) ?? 0;
                    if (sa !== sb) return sb - sa;
                }
                // Partners are pinned AND ordered (by PARTNER_BRAND_ORDER's explicit
                // priority, requested 2026-09-16) in general browse only.
                // Partnership never changes personalized match scores or recommendation order.
                if (featuredLead) {
                    const ra = leadRank(a);
                    const rb = leadRank(b);
                    if (ra !== null && rb !== null) {
                        if (ra !== rb) return ra - rb;
                    } else if (ra !== null || rb !== null) {
                        return ra !== null ? -1 : 1;
                    }
                }

                const baseA = getQualityScore(a, aynaReviews);
                const baseB = getQualityScore(b, aynaReviews);
                // Jitter used to be limited to plain browsing (no text query), but a text
                // search produces the exact same large tied-relevance buckets browsing does
                // (e.g. every product whose only hit is one shared tag/category, all scoring
                // identically) — without jitter here, ties fall back to pure getQualityScore,
                // which stacks every cold-start item at the bottom of its bucket every time
                // (found live, 2026-09-15: two brand-new pelvic-health devices, tagged and
                // scoring correctly for "menopause"/"postpartum" searches, never appeared
                // because ~30 other equally-relevant products all outrank them on reviews).
                const qa = baseA + shuffleJitter(a, orderSeed, baseA);
                const qb = baseB + shuffleJitter(b, orderSeed, baseB);
                return qb - qa;
            });
            // Same reasoning as the jitter above: a cold-start product needs a guaranteed
            // shot at page 1 whether the tied bucket it's sitting in came from browsing or
            // from a text search — the visibility problem is identical either way.
            if (!personalizationFilter) {
                list = applyColdStartFloor(list, PAGE_SIZE);
            }
            // Featured (plain browsing): buyable products with a packshot first, then the
            // ones whose photo is not a packshot, then pre-orders (Explore audit issue 6).
            if (featuredLead) list = featuredOrder(list);
        }
        return list;
    }, [combined, passesActiveFilters, categoryFilter, submittedQuery, sortBy, personalizationFilter, recommendedSet, recommendedRank, combinedRelevance, aynaReviews, shuffleSeed, hasAnswers, quizResults, healthProfile, matchOpts]);

    // Back to the first page whenever the underlying result set actually
    // changes (new filter/search/sort), not when AI suggestions arrive later
    // (gridItems depends on those too, but `filtered` deliberately doesn't).
    // Adjusted during render (React's recommended pattern for "reset state
    // when a derived value changes"), not in an effect, that would cost an
    // extra render pass for something that's cheap to just do inline.
    const [prevFiltered, setPrevFiltered] = useState(filtered);
    if (filtered !== prevFiltered) {
        setPrevFiltered(filtered);
        setVisibleCount(PAGE_SIZE);
    }

    const qTrimForAi = submittedQuery.trim();

    const enrichedAiSuggestions = useMemo(
        () => (Array.isArray(aiSuggestions) ? aiSuggestions.map((p) => enrichLlmProductForDiscovery(p)) : []),
        [aiSuggestions]
    );

    // Stable key for the active browse/search scope, used to know when the browse-AI
    // accumulator below belongs to a *different* context (user picked a new macro
    // group/category/personalization, or typed a new search) and needs to reset rather
    // than keep accumulating onto a stale scope. Includes qTrimForAi so submitting a new
    // typed query resets the "Load more" round accumulator instead of continuing to
    // append results for whatever was previously searched.
    const browseAiContextKey = useMemo(
        () => `${macroGroup}|${categoryFilter}|${personalizationFilter ? '1' : '0'}|${qTrimForAi}`,
        [macroGroup, categoryFilter, personalizationFilter, qTrimForAi]
    );
    const browseAiContextKeyRef = useRef(browseAiContextKey);

    useEffect(() => {
        if (browseAiContextKeyRef.current === browseAiContextKey) return;
        browseAiContextKeyRef.current = browseAiContextKey;
        if (browseAiAbortRef.current) { browseAiAbortRef.current.abort(); browseAiAbortRef.current = null; }
        browseAiSuggestionsRef.current = [];
        setBrowseAiSuggestions([]);
        setBrowseAiRounds(0);
        setBrowseAiBudget(AUTO_BROWSE_AI_ROUNDS);
        setBrowseAiLoading(false);
        dryRoundStreakRef.current = 0;
        failStreakRef.current = 0;
        setBrowseAiErrorCode(null);
        browseAiInFlightRef.current = false;
    }, [browseAiContextKey]);

    // Abort any in-flight browse-AI request on unmount.
    useEffect(() => () => { if (browseAiAbortRef.current) browseAiAbortRef.current.abort(); }, []);

    const enrichedBrowseAiSuggestions = useMemo(
        () => (Array.isArray(browseAiSuggestions) ? browseAiSuggestions.map((p) => enrichLlmProductForDiscovery(p)) : []),
        [browseAiSuggestions]
    );

    // Services get their own logo row cards in a 2-column list (critique Oct 27).
    const servicesGrid = inExplore && typeFilter === 'services';
    const gridItems = useMemo(() => {
        // Union real catalog matches for the submitted query with AI suggestions,
        // in both browsing and search modes. This used to show ONLY AI results
        // once a search was submitted, discarding catalog matches entirely, so
        // a query the local scorer already matches correctly (e.g. "menstrual
        // cup" via the cup/menstrual alias in naturalLanguageSearch.js) showed 0
        // results whenever the AI call failed, rate-limited, or returned empty,
        // even though the identical query via a category-chip click found the
        // product instantly through `filtered`.
        const catalog = filtered;
        const names = new Set(catalog.map((p) => (p.name || '').trim().toLowerCase()).filter(Boolean));
        const ids = new Set(catalog.map((p) => p.id));
        const out = [...catalog];
        // A typed query already defines the product type, so AI matches may
        // cross the category tab — but every other active filter still applies.
        const skipCategoryForAi = !!qTrimForAi;
        for (const p of enrichedAiSuggestions) {
            const n = (p.name || '').trim().toLowerCase();
            if ((n && names.has(n)) || ids.has(p.id)) continue;
            if (!passesActiveFilters(p, skipCategoryForAi)) continue;
            names.add(n);
            ids.add(p.id);
            out.push(p);
        }
        // Round-accumulated AI suggestions (from "Load more", browse-mode rounds when no
        // text query is active, or typed-search continuation rounds once the initial
        // one-shot search above has already run) are appended the same way, deduped
        // against the catalog AND anything already added above. browseAiContextKey (which
        // now includes qTrimForAi) already guarantees this accumulator gets reset to []
        // whenever the query/scope changes, so there's no risk of a stale query's rounds
        // leaking into a new one, no need to also gate this merge on !qTrimForAi.
        if (enrichedBrowseAiSuggestions.length > 0) {
            const outNames = new Set(out.map((p) => (p.name || '').trim().toLowerCase()).filter(Boolean));
            for (const p of enrichedBrowseAiSuggestions) {
                const n = (p.name || '').trim().toLowerCase();
                if ((n && outNames.has(n)) || ids.has(p.id)) continue;
                if (!passesActiveFilters(p, skipCategoryForAi)) continue;
                outNames.add(n);
                ids.add(p.id);
                out.push(p);
            }
        }
        // The AI suggestions above are appended in whatever order Claude returned
        // them, the prompt asks it to rank by relevance, but that's advisory,
        // not enforced, so the model's first pick is sometimes a weaker/tangential
        // match while later ones are spot-on. Re-score everything (catalog items
        // included) against the query with the same deterministic scorer used for
        // catalog search, and stable-sort by it, so card #1 is always the actual
        // best match rather than whatever position an LLM happened to put it in.
        if (qTrimForAi) {
            const scored = out.map((item, idx) => ({
                item,
                idx,
                score: scoreSearchMatch(qTrimForAi, item),
            }));
            scored.sort((a, b) => (b.score - a.score) || (a.idx - b.idx));
            const ranked = scored.map((x) => x.item);
            // Focus group (Vivian, Oct 1): search results grouped by product type, the type with the best
            // match first, best match first inside each type. Live results stay in their own group after.
            const local = ranked.filter((p) => !p.llmGenerated);
            const typeOf = (p) => p.type === 'digital' ? 'Apps & services' : (CATEGORY_LABELS[p.category] || p.category || 'Other');
            const order = [];
            const byType = new Map();
            for (const p of local) { const t = typeOf(p); if (!byType.has(t)) { byType.set(t, []); order.push(t); } byType.get(t).push(p); }
            const grouped = order.length > 1 && local.length >= 4 ? order.flatMap((t) => byType.get(t)) : local;
            return [...grouped, ...ranked.filter((p) => p.llmGenerated)];
        }
        return [...out.filter((p) => !p.llmGenerated), ...out.filter((p) => p.llmGenerated)];
    }, [filtered, enrichedAiSuggestions, enrichedBrowseAiSuggestions, qTrimForAi, passesActiveFilters]);
    // Card CTR (all-pages brief v3): each card on screen sends one view.
    useCardViews(gridViewsRef, inExplore ? 'explore_products' : 'shop', [gridItems.length, visibleCount, gridItems[0]?.id]);
    // The count is the catalog, never the live web suggestions mixed in after it,
    // so it reads the same on every load (it used to move between 243 and 270).
    const catalogShown = useMemo(() => gridItems.filter((p) => !p.llmGenerated).length, [gridItems]);
    useEffect(() => {
        if (!ready) return undefined;
        const t = window.setTimeout(() => setShownCount(catalogShown), 700);
        return () => window.clearTimeout(t);
    }, [catalogShown, ready]);
    const firstWebIndex = useMemo(() => gridItems.findIndex((p) => p.llmGenerated), [gridItems]);
    // Where each product type starts in grouped search results (index -> "Pads · 4").
    const typeStarts = useMemo(() => {
        const m = new Map();
        if (!qTrimForAi) return m;
        const local = gridItems.filter((p) => !p.llmGenerated);
        const typeOf = (p) => p.type === 'digital' ? 'Apps & services' : (CATEGORY_LABELS[p.category] || p.category || 'Other');
        const counts = new Map();
        for (const p of local) counts.set(typeOf(p), (counts.get(typeOf(p)) || 0) + 1);
        if (counts.size < 2 || local.length < 4) return m;
        let prev = null;
        local.forEach((p, i) => { const t = typeOf(p); if (t !== prev) { m.set(i, `${t} · ${counts.get(t)}`); prev = t; } });
        return m;
    }, [gridItems, qTrimForAi]);

    useEffect(() => {
        // Only resolve images for what's actually rendered (visibleCount),
        // not a flat 80, pagination already caps the DOM to what's visible,
        // so this now naturally scales with it instead of doing extra work
        // for cards the user hasn't scrolled/paged to yet.
        const visible = gridItems.slice(0, visibleCount);
        const missing = visible
            .filter((item) => item && item.id && item.name)
            .filter((item) => resolvedImages[item.id] === undefined)
            .filter((item) => isPlaceholderProductImage(item.image, item.type === 'digital'));
        if (missing.length === 0) return;

        // Bounded worker pool. This used to fire one request per item with no
        // cap, up to 80 concurrent serverless invocations against a metered
        // image API from a single render, because every AI suggestion carries a
        // placeholder image. The shared cache and in-flight dedup made it cheap,
        // but the burst was still 80 parallel calls.
        let cancelled = false;
        const queue = [...missing];
        const CONCURRENCY = 5;

        const worker = async () => {
            while (!cancelled) {
                const item = queue.shift();
                if (!item) return;
                const url = await resolveProductImage(item.name, item.brand || '', item.url || '', item.type || '');
                if (cancelled) return;
                // Record '' as well: gating on `if (url)` left a no-image product
                // permanently `undefined`, so it was re-selected and re-resolved
                // on every run of this effect (resolvedImages is in its own deps).
                setResolvedImages((prev) => (prev[item.id] !== undefined ? prev : { ...prev, [item.id]: url || '' }));
            }
        };

        Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker))
            .catch((e) => console.warn('[Ayna] image resolution failed:', e?.message));

        return () => { cancelled = true; };
    }, [gridItems, resolvedImages, visibleCount]);

    const runAiSearch = useCallback(async (query, category, symptom) => {
        if (aiAbortRef.current) aiAbortRef.current.abort();
        const ac = new AbortController();
        aiAbortRef.current = ac;
        // S03: live search never spins forever; after the timeout it stops quietly
        // (catalog matches are already on screen).
        let timedOut = false;
        const timer = setTimeout(() => { timedOut = true; ac.abort(); }, LIVE_SEARCH_TIMEOUT_MS);
        setAiLoading(true);
        setAiSuggestions([]);
        setAiRelatedSearches([]);
        setAiError(null);
        setAiQuerySummary('');
        const { profileSummary, dislikedProducts, dislikedTerms } = buildAiProfileContext(personalizationFilter, quizResults);
        try {
            const { suggestions, querySummary, relatedSearches, error } = await fetchSearchSuggestions({
                source: 'discovery_search',
                query, category, symptom, signal: ac.signal,
                personalized: personalizationFilter,
                profileSummary,
                dislikedProducts,
                // Claude generates roughly linearly with requested count, each
                // suggestion carries a full schema (summary, tags, retailers,
                // search terms, safety note), so asking for 20 of them is what
                // made every search feel slow (multi-second generation before
                // anything new could render). Catalog matches (in `filtered`)
                // already render instantly regardless of this call, so cutting
                // the AI request down trades "more invented suggestions" for
                // "results show up fast", the better trade for a live per-
                // keystroke search.
                maxResults: personalizationFilter ? 6 : 8,
            });
            if (ac.signal.aborted) {
                if (timedOut && aiAbortRef.current === ac) { setAiLoading(false); setAiError('timeout'); }
                return;
            }
            setAiLoading(false);
            const filteredSuggestions = (Array.isArray(suggestions) ? suggestions : []).filter(s => {
                const nameAndBrand = `${s.name || ''} ${s.brand || ''}`.toLowerCase();
                return !dislikedTerms.some(term => nameAndBrand.includes(term));
            });
            setAiSuggestions(filteredSuggestions);
            setAiQuerySummary(typeof querySummary === 'string' ? querySummary : '');
            setAiRelatedSearches(Array.isArray(relatedSearches) ? relatedSearches : []);
            setAiError(error || null);
        } catch (e) {
            if (e?.name === 'AbortError' || ac.signal.aborted) {
                if (timedOut && aiAbortRef.current === ac) { setAiLoading(false); setAiError('timeout'); }
                return;
            }
            setAiLoading(false);
            setAiError(e?.message || 'Could not load suggestions');
        } finally {
            clearTimeout(timer);
        }
    }, [personalizationFilter, quizResults]);

    // AI-round extension used for BOTH "Load more" cases: (1) browse-mode, generating
    // more AI-suggested products for the currently-selected macro group / category with
    // no text query active, and (2) typed-search continuation, generating more results
    // for the query the user already submitted once results and gridItems.length there
    // (or an appended-since-visited "Load more") caught up with what runAiSearch's
    // initial one-shot fetch (round 0) returned. Both share the exact same
    // fetchSearchSuggestions utility, anti-fabrication API, round-batching, and dedup
    // logic, only the query text source differs (typed text verbatim vs. a synthesized
    // category-label phrase), which is why they were unified into one function instead of
    // typed search getting its own separate, weaker one-shot-only mechanism.
    const runBrowseAiRound = useCallback(async (contextKeyAtCallTime, roundIndexAtCallTime) => {
        // fetchSearchSuggestions session-caches by (query, category, symptom, maxResults)
        // an identical query on a later round would just replay an earlier round's cached
        // response verbatim (every item then gets deduped away, silently wasting the round).
        // Confirmed live: with only a single "later round" variant text, rounds 3+ all sent
        // the exact same string as round 2 and fired back-to-back in under a second (cache
        // hits resolve near-instantly) instead of ever reaching the network for genuinely new
        // suggestions. See resolveBrowseAiRoundQuery for how each round gets a distinct
        // "batch N" cache-busting suffix, and how typed-search continuation rounds avoid
        // colliding with runAiSearch's own initial fetch.
        const resolved = resolveBrowseAiRoundQuery(qTrimForAi, categoryFilter, macroGroup, roundIndexAtCallTime);
        if (!resolved) return;
        // Belt-and-suspenders against the trigger effect firing again before this round's
        // state updates have committed (browseAiLoading is a state value, so it only reflects
        // reality a render cycle later), see browseAiInFlightRef's declaration above.
        if (browseAiInFlightRef.current) return;
        browseAiInFlightRef.current = true;
        const { queryText, isTypedSearchContinuation } = resolved;
        if (browseAiAbortRef.current) browseAiAbortRef.current.abort();
        const ac = new AbortController();
        browseAiAbortRef.current = ac;
        let roundTimedOut = false;
        const roundTimer = setTimeout(() => { roundTimedOut = true; ac.abort(); }, LIVE_SEARCH_TIMEOUT_MS);
        setBrowseAiLoading(true);
        const { profileSummary, dislikedProducts, dislikedTerms } = buildAiProfileContext(personalizationFilter, quizResults);
        try {
            const { suggestions, code: fetchErrorCode } = await fetchSearchSuggestions({
                source: 'discovery_live',
                query: queryText,
                category: categoryFilter !== 'all' ? categoryFilter : undefined,
                symptom: isTypedSearchContinuation ? symptomFilter : undefined,
                signal: ac.signal,
                personalized: personalizationFilter,
                profileSummary,
                dislikedProducts,
                maxResults: personalizationFilter ? 6 : 8,
            });
            if (ac.signal.aborted) {
                if (roundTimedOut && browseAiContextKeyRef.current === contextKeyAtCallTime) {
                    setBrowseAiLoading(false);
                    setBrowseAiErrorCode('request_failed');
                    setBrowseAiRounds(MAX_BROWSE_AI_ROUNDS);
                }
                return;
            }
            // The context may have changed (user switched category/group) while
            // this request was in flight, discard stale results instead of
            // leaking them into a different scope's accumulator. The reset
            // effect above already cleared browseAiSuggestions/Rounds for the
            // new context, so just bail here.
            if (browseAiContextKeyRef.current !== contextKeyAtCallTime) return;
            setBrowseAiLoading(false);
            // A rate limit / auth / server error resolves here (see
            // fetchSearchSuggestions) rather than throwing, the request
            // itself never got a real answer, so this must NOT count as
            // evidence the category is exhausted. Bound retries the same
            // way an actual thrown error does (below) but keep the error
            // code so the render can say "couldn't check" instead of
            // falsely claiming "that's everything."
            if (fetchErrorCode) {
                setBrowseAiErrorCode(fetchErrorCode);
                failStreakRef.current += 1;
                const stop = failStreakRef.current >= 2 || ['auth_required', 'rate_limited', 'no_key'].includes(fetchErrorCode);
                setBrowseAiRounds((r) => (stop ? MAX_BROWSE_AI_ROUNDS : r + 1));
                return;
            }
            failStreakRef.current = 0;
            setBrowseAiErrorCode(null);
            // Dedup against catalog matches, whatever's already accumulated for this browse
            // context (read from the ref, not React state, see browseAiSuggestionsRef's
            // declaration above for why: computing this inside a setBrowseAiSuggestions(prev
            // => ...) functional updater is impure, since it also assigns to an outer
            // freshCount variable as a side effect, and React is allowed to invoke an
            // updater more than once for a single call, which silently corrupted freshCount
            // on rounds that had, in fact, added genuinely new products), and the
            // search-flow's AI suggestions, mirrors the dedup gridItems already does above.
            const existingNames = new Set([
                ...filtered.map((p) => (p.name || '').trim().toLowerCase()),
                ...browseAiSuggestionsRef.current.map((p) => (p.name || '').trim().toLowerCase()),
                ...enrichedAiSuggestions.map((p) => (p.name || '').trim().toLowerCase()),
            ].filter(Boolean));
            const fresh = (Array.isArray(suggestions) ? suggestions : []).filter((s) => {
                const nameAndBrand = `${s.name || ''} ${s.brand || ''}`.toLowerCase();
                if (dislikedTerms.some((term) => nameAndBrand.includes(term))) return false;
                const n = (s.name || '').trim().toLowerCase();
                if (n && existingNames.has(n)) return false;
                if (n) existingNames.add(n);
                return true;
            });
            const freshCount = fresh.length;
            if (freshCount > 0) {
                browseAiSuggestionsRef.current = [...browseAiSuggestionsRef.current, ...fresh];
                setBrowseAiSuggestions(browseAiSuggestionsRef.current);
            }
            // A DRY round (adds nothing new) isn't trusted on its own, the
            // model can duplicate one batch and still have real, distinct
            // products on the next (confirmed live, see dryRoundStreakRef
            // above). Only two dry rounds IN A ROW is treated as "this
            // category is genuinely tapped out" and jumps straight to the
            // cap instead of burning through the rest of the budget on more
            // no-op calls; a single dry round just costs one retry.
            if (freshCount > 0) {
                dryRoundStreakRef.current = 0;
        failStreakRef.current = 0;
                setBrowseAiRounds((r) => r + 1);
            } else {
                dryRoundStreakRef.current += 1;
                setBrowseAiRounds((r) => (dryRoundStreakRef.current >= 2 ? MAX_BROWSE_AI_ROUNDS : r + 1));
            }
        } catch (e) {
            if (e?.name === 'AbortError' && !roundTimedOut) return;
            setBrowseAiLoading(false);
            // Count a failed round against the cap too, so a persistent server
            // error can't cause the trigger effect below to retry indefinitely
            // the round budget is about bounding calls, not just successes. Same
            // reasoning as the fetchErrorCode branch above: a thrown exception
            // isn't evidence of "nothing left," so don't touch dryRoundStreakRef.
            if (browseAiContextKeyRef.current === contextKeyAtCallTime) {
                setBrowseAiErrorCode('request_failed');
                failStreakRef.current += 1;
                setBrowseAiRounds((r) => (failStreakRef.current >= 2 ? MAX_BROWSE_AI_ROUNDS : r + 1));
            }
        } finally {
            clearTimeout(roundTimer);
            browseAiInFlightRef.current = false;
        }
    }, [categoryFilter, macroGroup, personalizationFilter, quizResults, filtered, enrichedAiSuggestions, qTrimForAi, symptomFilter]);

    // Fires the next AI round exactly when "Load more" would otherwise vanish with
    // nothing left to show, in either mode:
    //   - Browse mode (no typed query): a specific scope actually selected (never for the
    //     fully-unscoped "All" view, too unbounded for one LLM call).
    //   - Typed-search continuation: gated on the initial one-shot fetch (runAiSearch)
    //     having actually finished (searchSubmitted && !aiLoading), otherwise this would
    //     double-fire a first AI round in parallel with runSearch's own initial call for
    //     the same query. A typed query is specific enough on its own that the "All"
    //     scope restriction below doesn't apply to it.
    // Both share: the shop is on screen, under the round budget, not already loading, and visibleCount has caught up
    // to everything currently available (catalog + AI so far).
    useEffect(() => {
        // An empty grid only means "nothing left" once the catalog is here.
        if (!ready) return;
        if (qTrimForAi) {
            if (!searchSubmitted || aiLoading) return;
            // The first search already failed: one retry round, then stop.
            if (aiError && browseAiRounds >= 1) return;
        } else if (macroGroup === 'all' && categoryFilter === 'all') {
            return;
        }
        if (!canAutoRunBrowseAiRound({
            active,
            rounds: browseAiRounds,
            budget: browseAiBudget,
            loading: browseAiLoading,
            itemCount: gridItems.length,
            visibleCount,
        })) return;
        runBrowseAiRound(browseAiContextKey, browseAiRounds);
    }, [active, ready, qTrimForAi, searchSubmitted, aiLoading, aiError, macroGroup, categoryFilter, browseAiRounds, browseAiBudget, browseAiLoading, gridItems.length, visibleCount, browseAiContextKey, runBrowseAiRound]);

    useEffect(() => {
        if (qTrimForAi.length < 2) {
            if (aiAbortRef.current) { aiAbortRef.current.abort(); aiAbortRef.current = null; }
            setAiSuggestions([]);
            setAiQuerySummary('');
            setAiRelatedSearches([]);
            setAiLoading(false);
            setAiError(null);
            setSearchSubmitted(false);
        }
    }, [qTrimForAi]);

    useEffect(() => {
        const q = submittedQuery.trim();
        if (q.length < 3) { setDsldProducts([]); return; }
        const supplementKeywords = /supplement|vitamin|mineral|probiotic|omega|magnesium|iron|folate|inositol|myo|d3|b12|zinc|calcium|collagen|ashwagandha|vitex|evening primrose|berberine|spearmint|saw palmetto/i;
        if (!supplementKeywords.test(q) && categoryFilter !== 'supplement') { setDsldProducts([]); return; }
        const t = setTimeout(async () => {
            setDsldLoading(true);
            const products = await fetchDsldProducts(q, 6);
            setDsldProducts(products);
            setDsldLoading(false);
        }, 700);
        return () => clearTimeout(t);
    }, [submittedQuery, categoryFilter]);

    const runSearch = (rawQuery) => {
        const q = (rawQuery || '').trim();
        if (!q || q.length < 2) return;
        // Searched in the first moment, before the catalog and engine arrived: run it when they do.
        if (!ready) { setSearchQuery(q); pendingSearchRef.current = q; return; }
        recordSearch(q);
        setSearchQuery(q);
        // Typos fixed before the category nudges and live search ("tampoons" -> "tampons").
        const qFixed = correctedSearchQuery(q);
        const qLower = qFixed.toLowerCase();

        // Cancel any pending debounce, we're going immediate
        clearTimeout(debounceRef.current);
        setSubmittedQuery(q);
        setSearchSubmitted(true);

        const categoryNudges = [
            { test: (s) => s.includes('underwear') || s.includes('panty') || s.includes('panties'), cat: 'period-underwear' },
            // Nov 6 (founder: search must understand sentences): whole words only, and not other kinds
            // of pad ("heating pad for cramps" was filtered to period pads).
            { test: (s) => /\bpads?\b/.test(s) && !/underwear|heat|heating|ice|cold|cooling|knee|nursing|breast|bed|mattress|eye|nipple|bra|pelvic|kegel/.test(s), cat: 'pad' },
            { test: (s) => /\btampons?\b/.test(s), cat: 'tampon' },
            { test: (s) => /\bcups?\b/.test(s) && !/supplement|cupping|bra\b|nursing|breast/.test(s), cat: 'cup' },
            { test: (s) => /\bdiscs?\b/.test(s), cat: 'disc' },
            { test: (s) => s.includes('menopause') || s.includes('perimenopause'), cat: 'menopause', macro: 'menopause' },
            { test: (s) => s.includes('pregnancy') || s.includes('prenatal'), cat: 'pregnancy' },
            { test: (s) => s.includes('postpartum') || s.includes('breastfeeding') || s.includes('nursing'), cat: 'postpartum', macro: 'postpartum' },
            { test: (s) => s.includes('fertility') || s.includes('conceive') || s.includes('ttc'), cat: 'fertility' },
            // Cramps are not narrowed to the cramp-relief aisle: supplements, apps and TENS devices
            // for cramps live in other categories, and the search ranks heat and TENS first anyway.
            { test: (s) => /^(?:cramp relief|cramp-relief)$/.test(s.trim()), cat: 'cramp-relief' },
            // Routed through the 'pelvic' macro group, not a strict category filter — a
            // pelvic-floor-exerciser device like Elitone is categorized 'incontinence'
            // (its primary shopping aisle), so a strict `item.category !== 'pelvic-floor'`
            // filter silently dropped it, same bug class as the menopause/postpartum
            // nudges above (see their comment for the 2026-09-15 live repro).
            { test: (s) => s.includes('pelvic floor') || s.includes('kegel'), cat: 'pelvic-floor', macro: 'pelvic' },
            { test: (s) => s.includes('tracker') || s.includes('tracking') || s.includes('wearable'), cat: 'tracker' },
        ];

        // A category inferred from an EARLIER search is not sticky (S05): a new
        // search starts from the category the shopper chose herself.
        const prevInferred = inferredCategoryRef.current;
        const baseCategory = prevInferred && categoryFilter === prevInferred.cat ? prevInferred.prev : categoryFilter;
        let resolvedCategory = baseCategory;
        // What this search was classified as (analytics + live search); for a
        // macro nudge the grid filter itself resets to 'all'.
        let searchCategory = baseCategory;
        inferredCategoryRef.current = null;
        for (const { test, cat, macro } of categoryNudges) {
            if (test(qLower)) {
                if (macro) {
                    // Life-stage concerns (menopause, postpartum, pelvic floor) span several
                    // real `category` values plus tag/keyword-only matches (e.g. Elitone's
                    // incontinence devices are tagged menopause/postpartum but categorized
                    // 'incontinence'), so a strict category filter drops them. Route through
                    // the lenient macro-group membership the care-area chips already use
                    // (from main, found live 2026-09-15).
                    setMacroGroup(macro);
                    resolvedCategory = 'all';
                    searchCategory = cat;
                } else {
                    resolvedCategory = cat;
                    searchCategory = cat;
                    if (cat !== baseCategory) inferredCategoryRef.current = { cat, prev: baseCategory };
                }
                break;
            }
        }
        if (resolvedCategory !== categoryFilter) setCategoryFilter(resolvedCategory);

        // `category` is one of a small, fixed set of catalog buckets (or
        // 'all' when nothing matched) — the same classification this
        // function already does to pick which products to show, just also
        // reported here. `topMatchedProductId` is similarly a fixed catalog
        // ID, only ever attached for a clear, dominant single-product match
        // (see findConfidentProductMatch in naturalLanguageSearch.js) — a
        // vague symptom search correctly leaves it undefined. Deliberately
        // never the raw query text either way: these answer "what kind of
        // thing" / "which specific product" without answering "what exactly
        // did they type", which could be an entire sentence naming a
        // specific condition, medication, or life event in the user's own
        // words.
        posthog.capture('search_performed', {
            category: searchCategory,
            queryLength: q.length,
            topMatchedProductId: findConfidentProductMatch(q, combined, omittedProducts, CATEGORY_LABELS),
        });

        if (qLower.includes('waitlist') || qLower.includes('startup')) {
            if (setCurrentView) setCurrentView('waitlist');
            return;
        } else if (qLower.includes('ecosystem') || qLower.includes('routine')) {
            if (setCurrentView) setCurrentView('ecosystem');
            return;
        } else if (qLower.includes('quiz') || qLower.includes('assess')) {
            if (setCurrentView) setCurrentView('quiz');
            return;
        }

        // Trigger AI search immediately with resolved category
        runAiSearch(qFixed, searchCategory, symptomFilter);
    };

    useEffect(() => {
        if (!ready || !pendingSearchRef.current) return;
        const q = pendingSearchRef.current;
        pendingSearchRef.current = null;
        runSearch(q);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ready]);

    const [searchFocused, setSearchFocused] = useState(false);
    // Quick filters beside the search (the same values as the Filters sheet).
    const quickFilters = [
        ['Under $25', 'under-25', priceFilter, setPriceFilter],
        ['FSA/HSA eligible', 'fsa-hsa', eligibilityFilter, setEligibilityFilter],
        ...(!ready || preferenceOptions.some((o) => o.value === 'fragrance-free') ? [['Fragrance-free', 'fragrance-free', preferenceFilter, setPreferenceFilter]] : []),
        [CLINICAL_SOURCES_LABEL, 'clinician', aynaFilter, setAynaFilter],
    ];
    // The selected folder tab shows one real product from that area peeking out (one we host).
    const folderPhoto = (id) => {
        if (id === 'all') return needStickers()[0]?.image || '';
        const p = combined.find((it) => String(it.image || '').startsWith('/') && !it.hidden && !isTeenProduct(it) && itemMatchesMacroGroup(it, id));
        return p?.image || '';
    };

    const handleSmartSearch = (e) => {
        e.preventDefault();
        runSearch(searchQuery);
    };

    // Personalized: ranks her matches first and shows match scores. Its own switch (Oct 16), remembered.
    const setPersonalized = (on) => {
        setPersonalizationFilter(on);
        setAiSuggestions([]);
        setAiRelatedSearches([]);
        try { localStorage.setItem(PERSONALIZED_KEY, on ? '1' : '0'); } catch { /* private mode */ }
        if (!on && sortBy === 'best') setSortBy('default');
    };
    const personalizedSwitch = (
        <button type="button" role="switch" aria-checked={personalizationFilter} className={`ayna-browse__pswitch${personalizationFilter ? ' is-on' : ''}`} onClick={() => { if (!hasAnswers) { onRequirePersonalizeAuth?.(); return; } setPersonalized(!personalizationFilter); }}>
            <span className="ayna-browse__pswitch-track" aria-hidden="true"><span /></span>
            Personalized
        </button>
    );

    // "Clear" resets the FILTERS, Personalized is a standing preference the
    // user turned on deliberately, not a filter value like price/rating/life
    // stage, and turning it off as a side effect of clicking something
    // labeled just "Clear" was a surprising, undocumented behavior (found
    // live, 2026-08-24 bug bash). Personalized has its own explicit toggle
    // right next to this button for anyone who actually wants it off.
    const clearBrowseFilters = () => {
        setTypeFilter('all');
        setAvoidAttrs([]);
        setPadFlowFilter('all');
        setPadPreferenceFilter('all');
        setPadUseCaseFilter('all');
        setMacroGroup('all');
        setCategoryFilter('all');
        setPriceFilter('all');
        setRatingFilter('all');
        setEligibilityFilter('all');
        setSustainabilityFilter('all');
        setLifeStageFilter('all');
        setAynaFilter('all');
        setPreferenceFilter('all');
        setSortBy('default');
        setSearchQuery('');
        setSubmittedQuery('');
        setSearchSubmitted(false);
        setAiSuggestions([]);
        setAiRelatedSearches([]);
    };

    // Only the values inside the Filters sheet (not search, category or sort).
    const clearSheetFilters = () => {
        if (inExplore) { setMacroGroup('all'); setAvoidAttrs([]); }
        setTypeFilter('all');
        setPriceFilter('all');
        setEligibilityFilter('all');
        setLifeStageFilter('all');
        setFormatFilter('all');
        setRatingFilter('all');
        setOnlyMine(false);
        setPreferenceFilter('all');
        setSustainabilityFilter('all');
        setAynaFilter('all');
        // Nov 9 (founder: "it keeps saying there's a filter on when there isn't and you can't clear it"):
        // Clear all clears everything the count counts.
        setCategoryFilter('all');
        setAvoidAttrs([]);
    };
    // One count for the button and the sheet: only filters she can see and clear in the sheet, plus a
    // category or "leave out" picked elsewhere (both cleared by Clear all). The need chips above the
    // grid show their own state, so they are not a hidden "filter on".
    const sheetFilterCount = [lockType ? 'all' : typeFilter, priceFilter, eligibilityFilter, lifeStageFilter, formatFilter, ratingFilter, preferenceFilter, sustainabilityFilter, aynaFilter].filter((v) => v && v !== 'all').length
        + (categoryFilter !== 'all' && !submittedQuery ? 1 : 0) + avoidAttrs.length;
    const activeFilterCount = sheetFilterCount;
    // Explore's Filters sheet picks the area (the folder tabs did this outside Explore).
    const pickArea = (id) => {
        setMacroGroup(id);
        setCategoryFilter('all');
    };

    const sortValue = hasProfileForSort
        ? (personalizationFilter && (sortBy === 'default' || sortBy === 'best') ? 'best' : (sortBy === 'best' ? 'default' : sortBy))
        : sortBy;
    // Best match is always listed. Without a profile there is nothing to match
    // against, so picking it keeps the Featured order and shows the quiz note.
    const bestNeedsQuiz = bestMatchNeedsQuiz(sortBy, hasProfileForSort);
    const openMatchQuiz = () => {
        if (!user && onRequirePersonalizeAuth) onRequirePersonalizeAuth();
        else setCurrentView?.('quiz');
    };
    const applySort = (v) => {
        if (!hasProfileForSort) {
            setSortBy(v);
        } else if (v === 'best' || v === 'default') {
            const on = v === 'best';
            setPersonalizationFilter(on);
            setAiSuggestions([]);
            setAiRelatedSearches([]);
            try { localStorage.setItem(PERSONALIZED_KEY, on ? '1' : '0'); } catch { /* private mode */ }
            setSortBy('default');
        } else {
            if (hasProfileForSort && !personalizationFilter) setPersonalizationFilter(true);
            setSortBy(v);
        }
    };
    const sortChoices = hasProfileForSort
        ? [['best', 'Best match'], ...SORT_OPTIONS.map((o) => [o.value, o.label])]
        : [...SORT_OPTIONS.map((o) => [o.value, o.label]), ['best', 'Best match']];
    const bestQuizNote = bestNeedsQuiz ? (
        <p className="ayshop__sortnote" role="status">
            Take the 6-question quiz to sort by match.{' '}
            <button type="button" className="ay-btn ay-btn--text" onClick={openMatchQuiz}>Take the quiz</button>
        </p>
    ) : null;

    const findBlock = (
            <div className="ayshop__find">
            <form onSubmit={handleSmartSearch} className="ayshop__search" data-tour={inExplore ? 'explore-search' : undefined} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}>
                <SmartSearchInput
                    type="search"
                    suggest={{ kinds: ['need', 'category', 'brand', 'product'], limit: 7, onEmpty: CATEGORY_STARTERS }}
                    onPick={(s) => runSearch(s.query)}
                    value={searchQuery}
                    onChange={(e) => {
                        const value = e.target.value;
                        setSearchQuery(value);
                        // Clearing the box (the native × or backspacing to empty) used to
                        // leave the Product Type filter exactly as the search had left it
                        // often a category the search itself auto-selected via the nudge
                        // logic in runSearch, with no text left to explain why results were
                        // still scoped to it. Clearing the text now clears that filter too.
                        if (!value.trim()) {
                            setSubmittedQuery('');
                            setCategoryFilter('all');
                            clearTimeout(debounceRef.current);
                            return;
                        }
                        // Typing used to do nothing at all until Enter was pressed, no
                        // live feedback, felt broken (found live, 2026-08-24 bug bash).
                        // Debounced instead of firing on every keystroke: this triggers
                        // a real LLM call once local catalog matches run out, so an
                        // immediate per-character fire would be both wasteful and noisy.
                        clearTimeout(debounceRef.current);
                        debounceRef.current = setTimeout(() => {
                            if (value.trim().length >= 2) runSearch(value);
                        }, 600);
                    }}
                    placeholder={searchPlaceholder}
                    aria-label="Search products"
                />
                <svg className="ayshop__search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
                {/* The Shop search with the round arrow (founder, Oct 27 13:46: "i liked ... how the search bar was with the arrows"). */}
                {inExplore
                    ? <button type="submit" className="ayshop__search-go" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg></button>
                    : <KbdHint hidden={searchFocused || Boolean(searchQuery)} />}
            </form>
            {/* Phones (P1-3): Filters sits beside the search, so the search row is the
                one sticky toolbar; quick chips, sort and Personalized live in the sheet. */}
            <button type="button" className={`ayshop__barfilters${activeFilterCount ? ' is-active' : ''}`} onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-label={activeFilterCount ? `Filters and sort, ${activeFilterCount} on` : 'Filters and sort'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
                {activeFilterCount ? <span className="ayshop__barfilters-n">{activeFilterCount}</span> : null}
            </button>
            {/* Inside Explore the quick chips repeat the Filters sheet (team direction 17). */}
            {!inExplore && <div className="ayshop__quick" role="group" aria-label="Quick filters">
                {quickFilters.map(([label, value, current, set]) => (
                    <button key={label} type="button" className="ay-chip" aria-pressed={current === value} onClick={() => set(current === value ? 'all' : value)}>{label}</button>
                ))}
            </div>}
            </div>
    );

    return (
        <section className="ayshop">
            <div className="ay-container">
            <div className="ayshop__top">
            {/* Inside Explore the page header is the pink "Shop by need." band below (founder, Oct 27). */}
            {inExplore ? null : (
            <header className="ayshop__head ay-pagehead ay-band ay-band--espresso">
                    <h1 className="ay-h1">Explore by need</h1>
                    <Seal className="ayshop__seal" />
                    {/* One disclosure for the whole page instead of a pill on every card (S09). */}
                    <p className="ayshop__note">
                        Some links earn ayna a commission. It never changes your matches.{' '}
                        <a href="/how-we-make-money" onClick={(e) => { if (!isPlainLeftClick(e)) return; e.preventDefault(); setCurrentView?.('how-we-make-money'); }}>How we make money</a>
                    </p>
                    <NeedStickers className="ayshop__needs" active={submittedQuery} onPick={(q) => { setSearchQuery(q); runSearch(q); }} />
            </header>
            )}
            </div>

            {!inExplore && findBlock}
            {/* The founder's Shop page (Oct 27, "good and simple", the production version): one pink band
                with a wavy edge, a single serif headline, the wide search and one row of need chips. */}
            {inExplore && (
                <header className="ayshop-hero">
                    <h1 className="ayshop-hero__title">{typeFilter === 'services' ? 'Services.' : 'Shop by need.'}</h1>
                    {/* Nov 9: one line on what's different here, under the title. */}
                    <p className="ayshop-hero__lede">{typeFilter === 'services' ? 'Care, apps and memberships, each with a match % for you and the reason why.' : 'Every product shows a match % for you and the reason why.'}</p>
                    {findBlock}
                    <div className="ayshop-hero__chips" data-tour="explore-sections">
                        <ScrollRow label="need chips">
                            <ShopGroups flat={typeFilter !== 'services'} active={macroGroup} onPick={pickArea} available={availableMacroGroups.map((g) => g.id)} subs={false} label="Filter by need" className="ayshop__groups" />
                        </ScrollRow>
                        {!lockType && <div className="ayshop__type" role="group" aria-label="Show">
                            {/* Products keeps the Shop's default grid ('all' browses products only); Services lists the services. */}
                            <button type="button" aria-pressed={typeFilter !== 'services'} onClick={() => setTypeFilter('all')}>Products</button>
                            <button type="button" aria-pressed={typeFilter === 'services'} onClick={() => setTypeFilter('services')}>Services</button>
                        </div>}
                    </div>
                </header>
            )}
            {submittedQuery && filtered.length > 0 && <SearchAssist query={submittedQuery} resultCount={filtered.length} showTries={false} onUse={(text) => runSearch(text)} />}
            {submittedQuery && categoryFilter !== 'all' && (
                <div className="ayshop__inferred">
                    <button type="button" className="ay-chip is-on" onClick={() => setCategoryFilter('all')} aria-label={`Remove ${CATEGORY_LABELS[categoryFilter] || categoryFilter} filter`}>
                        {CATEGORY_LABELS[categoryFilter] || categoryFilter.replace(/-/g, ' ')} <span aria-hidden="true">×</span>
                    </button>
                </div>
            )}

            {/* Inside Explore, areas are a group in the Filters sheet, not a third tab row (team direction 17). */}
            {!inExplore && <FolderTabs
                tabs={availableMacroGroups.map((g) => ({ id: g.id, label: g.id === 'all' ? 'All' : sentenceCase(g.label) }))}
                active={submittedQuery ? '' : macroGroup}
                label="Shop areas"
                panelId="ayshop-grid"
                photoFor={folderPhoto}
                onSelect={(id) => {
                    setMacroGroup(id);
                    setCategoryFilter('all');
                    setSubmittedQuery('');
                    setSearchQuery('');
                    setSearchSubmitted(false);
                    setAiSuggestions([]);
                    setAiRelatedSearches([]);
                }}
            />}
            <div className="ayshop__toolbar">
                <div className="ayshop__toolbar-left">
                    <button type="button" className={`ay-btn ay-btn--secondary ayshop__filters${activeFilterCount ? ' is-active' : ''}${showFilters ? ' is-open' : ''}`} onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
                        Filters{activeFilterCount ? ` · ${activeFilterCount}` : ''}
                    </button>
                    {personalizedSwitch}
                    <CompareToggle className="ayshop__compare" />
                </div>
                {/* "Best match" is a sort (first, and the default once she has a profile), not a separate switch. */}
                <label className="ayshop__sort">
                    <span>Sort</span>
                    <select
                        value={sortValue}
                        onChange={(e) => applySort(e.target.value)}
                    >
                        {sortChoices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                </label>
            </div>
            {bestQuizNote}
            {/* Explore keeps one row of chips on the page: Leave out sits in the Filters sheet (as in the app). */}
            {!inExplore && <AvoidChips selected={avoidAttrs} onChange={setAvoidAttrs} mine={myAvoid} className="ayshop__avoid" />}

            {(() => {
                const AREA_LABEL = (v) => { const g = SHOP_GROUPS.find((x) => x.id === v) || MACRO_GROUPS.find((x) => x.id === v); return g ? sentenceCase(g.label) : v; };
                const LABELS = { 'under-25': 'Under $25', '25-50': '$25–49', '50-100': '$50–99', '100-plus': '$100+', subscription: 'Subscription or membership', 'fsa-hsa': 'FSA/HSA eligible', fsa: 'FSA', hsa: 'HSA', 'fragrance-free': 'Fragrance-free', 'sensitive-skin': 'Sensitive skin', vegan: 'Vegan', 'cruelty-free': 'Cruelty-free', organic: 'Organic', 'clean-ingredients': 'Paraben or chlorine free', reusable: 'Reusable', recyclable: 'Recyclable', 'low-waste': 'Low waste', packaging: 'Sustainable packaging', clinician: CLINICAL_SOURCES_LABEL, community: 'Community favorite', 'best-match': 'Best matches', ecosystem: 'In my routine', fertility: 'Trying to conceive', pregnancy: 'Pregnant', postpartum: 'Postpartum', perimenopause: 'Perimenopause and menopause', postmenopause: 'Post-menopause', menopause: 'Menopause', period: 'Period years', products: 'Products', services: 'Apps & services', 'no-pill': 'Not a pill', pill: 'Pills, gummies and powders', topical: 'Creams, gels and patches', device: 'Devices', app: 'Apps and care', '4-plus': 'Rated 4+ stars' };
                const applied = [...(inExplore && macroGroup !== 'all' ? [[macroGroup, () => setMacroGroup('all')]] : []), ...(inExplore ? [] : [[typeFilter, setTypeFilter]]), [priceFilter, setPriceFilter], [eligibilityFilter, setEligibilityFilter], [lifeStageFilter, setLifeStageFilter], [formatFilter, setFormatFilter], [ratingFilter, setRatingFilter], [preferenceFilter, setPreferenceFilter], [sustainabilityFilter, setSustainabilityFilter], [aynaFilter, setAynaFilter],
                    // Nov 30 (founder: "a filter keeps defaulting on and you can't remove it"): everything the Filters
                    // count counts gets a chip here, so nothing is on without a visible x. A remembered category and the
                    // Products/Services type in Explore were counted but never shown.
                    ...(inExplore && !lockType ? [[typeFilter, setTypeFilter]] : []),
                    ...(!submittedQuery && categoryFilter !== 'all' ? [[categoryFilter, setCategoryFilter]] : []),
                    ...avoidAttrs.map((a) => [`avoid:${a}`, () => setAvoidAttrs((list) => list.filter((x) => x !== a))]),
                ].filter(([v]) => v && v !== 'all');
                const avoidLabel = (v) => { const o = AVOID_OPTIONS.find((x) => `avoid:${x.attr}` === v); return o ? `No ${String(o.label).toLowerCase()}` : ''; };
                const chipLabel = (v) => LABELS[v] || avoidLabel(v) || CATEGORY_LABELS[v] || AREA_LABEL(v);
                return (
                    <div className="ayshop__applied" role="status">
                        <span className="ayshop__count">{!gridReady ? '\u00a0' : submittedQuery ? ((shownCount ?? catalogShown) === 0 ? '\u00a0' : `${shownCount ?? catalogShown} result${(shownCount ?? catalogShown) === 1 ? '' : 's'} for “${submittedQuery}”`) : applied.length > 0 || (categoryFilter && categoryFilter !== 'all') || macroGroup !== 'all' ? `Showing ${shownCount ?? catalogShown} of ${combined.filter((it) => !isTeenProduct(it)).length}` : shownCount == null ? '\u00a0' : shownCount > visibleCount ? `Showing ${visibleCount} of ${shownCount} ${servicesGrid ? 'services' : 'products'}` : (shownCount === 1 ? `1 ${servicesGrid ? 'service' : 'product'}` : `${shownCount} ${servicesGrid ? 'services' : 'products'}`)}</span>
                        {/* Partner placement is disclosed by each card's 'ayna partner' label and the header line (Oct 16: no extra note). */}
                        {applied.map(([v, set]) => (
                            <button key={v} type="button" className="ay-chip is-on" onClick={() => set('all')} aria-label={`Remove filter ${chipLabel(v)}`}>{chipLabel(v)} <span aria-hidden="true">×</span></button>
                        ))}
                        {applied.length > 0 && <button type="button" className="ay-btn ay-btn--text ayshop__clear" onClick={clearSheetFilters}>Clear all</button>}
                    </div>
                );
            })()}

            {showFilters && (
                <FilterSheet
                    sections={[
                        { title: 'Price', open: true, rows: [
                            { value: priceFilter, set: setPriceFilter, options: [['under-25', 'Under $25'], ['25-50', '$25–49'], ['50-100', '$50–99'], ['100-plus', '$100+'], ['subscription', 'Subscription']] },
                            { value: eligibilityFilter, set: setEligibilityFilter, options: [['fsa-hsa', 'FSA/HSA eligible']] },
                        ] },
                        { title: 'Format', hint: 'Not a pill, devices, apps…', rows: [{ value: formatFilter, set: setFormatFilter, options: [['no-pill', 'Not a pill'], ['pill', 'Pills, gummies and powders'], ['topical', 'Creams, gels and patches'], ['device', 'Devices'], ['app', 'Apps and care']] }] },
                        // Nov 9 (founder: "wtf are these filters"): no Area section; the need chips at the top already do that, with the same names.
                        ...(lockType ? [] : [{ title: 'Type', rows: [{ value: typeFilter, set: setTypeFilter, options: [['products', 'Products'], ['services', 'Apps & services']] }] }]),
                        // Fertility, Pregnancy, Postpartum and Menopause are category chips on the page already.
                        { title: 'Life stage', hint: 'Period years to post-menopause', rows: [{ value: lifeStageFilter, set: setLifeStageFilter, options: [['period', 'Period years'], ['fertility', 'Trying to conceive'], ['pregnancy', 'Pregnant'], ['postpartum', 'Postpartum'], ['perimenopause', 'Perimenopause and menopause'], ['postmenopause', 'Post-menopause']] }] },
                        { title: 'Ingredients and values', hint: 'Leave out fragrance, vegan, reusable…', rows: [
                            ...(inExplore ? [{ label: 'Leave out', extra: <AvoidChips selected={avoidAttrs} onChange={setAvoidAttrs} mine={myAvoid} className="ayshop__avoid" />, count: avoidAttrs.length, options: [] }] : []),
                            // With "Leave out" in the sheet, its fragrance and paraben chips cover the same thing, so they aren't repeated here.
                            { label: 'Good for', value: preferenceFilter, set: setPreferenceFilter, options: [['fragrance-free', 'Fragrance-free'], ['sensitive-skin', 'Sensitive skin'], ['vegan', 'Vegan'], ['cruelty-free', 'Cruelty-free'], ['organic', 'Organic'], ['clean-ingredients', 'Paraben or chlorine free (as labeled)']].filter(([v]) => v === preferenceFilter || (preferenceOptions.some((o) => o.value === v) && !(inExplore && ['fragrance-free', 'clean-ingredients'].includes(v)))) },
                            { label: 'Planet', value: sustainabilityFilter, set: setSustainabilityFilter, options: [['reusable', 'Reusable'], ['recyclable', 'Recyclable'], ['low-waste', 'Low waste'], ['packaging', 'Sustainable packaging']].filter(([v]) => sustainabilityOptions.some((o) => o.value === v)) },
                        ] },
                        { title: 'Evidence and reviews', hint: 'Clinical sources, ratings, community favorites', rows: [
                            { value: aynaFilter, set: setAynaFilter, options: [['clinician', CLINICAL_SOURCES_LABEL], ['community', 'Community favorite'], ...(user ? [['ecosystem', 'In my routine']] : [])] },
                            { label: 'Rating', value: ratingFilter, set: setRatingFilter, options: [['4-plus', 'Rated 4 stars and up']] },
                        ] },
                    ]}
                    personalizedToggle={hasProfileForSort ? personalizedSwitch : null}
                    sort={{ value: sortValue, choices: sortChoices, set: applySort, note: bestQuizNote }}
                    resultCount={gridItems.length}
                    activeCount={sheetFilterCount}
                    onClear={clearSheetFilters}
                    onClose={() => setShowFilters(false)}
                />
            )}

            {/* Loading state for explicit search, a bare skeleton grid with no
                explanation for several seconds read as stuck/broken (found live,
                2026-08-24 bug bash), since a query with no catalog matches has to
                wait on a real LLM search, not an instant lookup. */}
            {searchSubmitted && aiLoading && gridItems.length === 0 && (
                <>
                    <p className="ayshop__searching" role="status">Searching more stores…</p>
                    <div className="ay-product-grid ayshop__grid">
                        {Array.from({ length: 8 }, (_, i) => (
                            <div key={i} className="ay-product-card is-skeleton" aria-hidden="true">
                                <div className="ay-product-card__tile skeleton-shimmer" />
                                <div className="ay-product-card__body">
                                    <span className="ay-product-card__line is-short" />
                                    <span className="ay-product-card__line" />
                                    <span className="ay-product-card__line is-short" />
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Until the catalog arrives (first moment of a visit), cards hold their place. */}
            {!gridReady && (
                <div className="ay-product-grid ayshop__grid" role="status" aria-label="Loading products">
                    {Array.from({ length: 8 }, (_, i) => (
                        <div key={i} className="ay-product-card is-skeleton" aria-hidden="true">
                            <div className="ay-product-card__tile skeleton-shimmer" />
                            <div className="ay-product-card__body">
                                <span className="ay-product-card__line is-short" />
                                <span className="ay-product-card__line" />
                                <span className="ay-product-card__line is-short" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Product Grid */}
            {gridReady && (!searchSubmitted || !aiLoading || gridItems.length > 0) && (
            <>
            <div ref={gridViewsRef} id="ayshop-grid" role="tabpanel" aria-label={submittedQuery ? `Results for ${submittedQuery}` : (availableMacroGroups.find((g) => g.id === macroGroup)?.label || 'All products')} className={`ay-product-grid ayshop__grid${gridSettled ? ' is-settled' : ''}${servicesGrid ? ' is-services' : ''}`}>
                {gridItems.slice(0, Math.min(visibleCount, firstPaintCap)).map((item, idx) => {
                    // A defined (even empty-string) resolvedImages[item.id] came back
                    // from the server's type-aware /api/product-image resolution
                    // trust it as-is below rather than re-running it through
                    // isPlaceholderProductImage, which doesn't know the product is
                    // 'digital' and would reject a legitimate app/telehealth logo.
                    // Only the unresolved (undefined) raw catalog fallback still needs
                    // that heuristic, since it was never server-vetted.
                    const resolvedItemImage = resolvedImages[item.id];
                    const cardImageSrc = resolvedItemImage !== undefined ? resolvedItemImage : item.image;
                    const imageStillLoading = resolvedItemImage === undefined && isPlaceholderProductImage(item.image, item.type === 'digital');
                    // Badge = best need score, only with a profile and 50+ ("82% for period cramps").
                    // Personalized off means no scores on cards (the toggle does what it says).
                    const hasProfile = hasAnswers && personalizationFilter;
                    const itemDetails = hasProfile ? getProductMatchDetailsForProduct(item, quizResults, healthProfile, matchOpts) : null;
                    const badge = itemDetails ? matchBadge(itemDetails) : null;
                    const matchHold = isSafetyHold(itemDetails);
                    // No profile, no %: a number needs her answers to be honest.
                    const matchPercent = hasProfile && badge ? badge.percent : null;
                    // The reason line from the one engine's breakdown (src/matching), else the why line.
                    const why = matchPercent != null ? (matchBreakdownFor(item, itemDetails).reason || whyLine(item, itemDetails)) : '';
                    const isWishlisted = !!savedProducts[item.id];
                    const isInEcosystem = !!myProducts[item.id];
                    return (
                        <React.Fragment key={item.id}>
                        {idx === 8 && !inExplore && !submittedQuery && activeFilterCount === 0 && (
                            <div className="ayshop__ribbon">
                                <Ribbon items={FAMILIAR_PHRASES} label="Searches people make" onPick={(q) => { setSearchQuery(q); runSearch(q); window.scrollTo({ top: 0, behavior: 'smooth' }); }} tab={<span className="ay-ribbon__tab is-label">Does this sound familiar?</span>} className="ay-ribbon--pink" />
                            </div>
                        )}
                        {typeStarts.has(idx) && (
                            <div className="ayshop__divider ayshop__typehead" role="heading" aria-level={3}>
                                <strong>{typeStarts.get(idx)}</strong>
                            </div>
                        )}
                        {idx === firstWebIndex && (
                            <div className="ayshop__divider" role="separator">
                                <strong>From around the web</strong>
                                <span>Found live by ayna. Prices and details are checked less often.</span>
                            </div>
                        )}
                        {servicesGrid ? (
                        <ServiceCard
                            service={item}
                            matchPercent={matchPercent}
                            matchHold={matchHold}
                            matchLabel={badge ? badge.label : ''}
                            isSaved={isWishlisted}
                            onSeeMatch={!hasAnswers && onRequirePersonalizeAuth ? () => onRequirePersonalizeAuth() : null}
                            onOpen={(p) => (trackCardClicked({ surface: eventSurface(), where: 'explore_services', product_id: p.id, position: idx }), onOpenProduct?.(p, searchSubmitted
                                ? { source: 'search_results', searchQuery: submittedQuery, position: idx }
                                : { source: 'browse', position: idx }))}
                            onToggleSaved={onToggleSaved}
                        />
                        ) : (
                        <ProductCard
                            product={item}
                            style={undefined}
                            matchPercent={matchPercent}
                            matchHold={matchHold}
                            matchLabel={badge ? badge.label : ''}
                            why={why}
                            rating={(() => { const d = aynaReviews[item.id]; const v = getAynaRating(item, d); const n = getAynaRatingCount(d); return v != null && n > 0 ? { value: Number(v), count: n } : null; })()}
                            isSaved={isWishlisted}
                            inEcosystem={isInEcosystem}
                            // No profile yet: "See your match" (no number) opens the same flow as "See my matches".
                            onSeeMatch={!hasAnswers && onRequirePersonalizeAuth ? () => onRequirePersonalizeAuth() : null}
                            onOpen={(p) => (trackCardClicked({ surface: eventSurface(), where: inExplore ? 'explore_products' : 'shop', product_id: p.id, position: idx }), onOpenProduct?.(p, searchSubmitted
                                ? { source: 'search_results', searchQuery: submittedQuery, position: idx }
                                : { source: 'browse', position: idx }))}
                            onToggleSaved={onToggleSaved}
                            tile={cardImageSrc && (resolvedItemImage !== undefined || !isPlaceholderProductImage(cardImageSrc, item.type === 'digital')) ? (
                                <>
                                    <img
                                        src={cardImageSrc}
                                        alt={item.name}
                                        width={400}
                                        height={400}
                                        loading={idx < 4 ? 'eager' : 'lazy'}
                                        fetchPriority={idx === 0 ? 'high' : undefined}
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                            const fallback = e.currentTarget.nextElementSibling;
                                            if (fallback) fallback.style.display = 'flex';
                                        }}
                                    />
                                    <span className="ay-pcard__fallback" style={{ display: 'none', position: 'absolute', inset: 0 }}>
                                        <PlateName product={item} />
                                    </span>
                                </>
                            ) : imageStillLoading ? (
                                <div className="skeleton-shimmer" style={{ position: 'absolute', inset: 0 }} aria-hidden="true" />
                            ) : (
                                <PlateName product={item} />
                            )}
                        />
                        )}
                        </React.Fragment>
                    );
                })}
            </div>
            {/* Founder, Nov 13: list waitlist services (real ones, each with its own site) after the services. */}
            {servicesGrid && gridReady && !submittedQuery && <ComingSoon />}
            {gridReady && gridItems.length === 0 && !(searchSubmitted && aiLoading) && (
                <div className="ayshop__empty">
                    <h2 className="ay-h2">{submittedQuery ? `Nothing for “${submittedQuery}”.` : 'Nothing here with these filters.'}</h2>
                    <div className="ayshop__empty-actions">
                        {availableMacroGroups.filter((g) => g.id !== 'all' && g.id !== macroGroup).slice(0, 3).map((g) => (
                            <button key={g.id} type="button" className="ay-chip" onClick={() => { clearBrowseFilters(); setMacroGroup(g.id); }}>{g.label}</button>
                        ))}
                        {/* Nov 6 (founder: search should understand sentences): a sentence with a filter word nothing
                            passes ("vegan vitamin for energy") offers the same search without that word. */}
                        {submittedQuery && relaxedQuery(submittedQuery) && <button type="button" className="ay-btn ay-btn--primary" onClick={() => runSearch(relaxedQuery(submittedQuery))}>Search “{relaxedQuery(submittedQuery)}” instead</button>}
                        {submittedQuery && onAsk && <button type="button" className={`ay-btn ${relaxedQuery(submittedQuery) ? 'ay-btn--secondary' : 'ay-btn--primary'}`} onClick={() => onAsk(submittedQuery)}>Ask ayna about “{submittedQuery}”</button>}
                        {activeFilterCount > 0 && <button type="button" className="ay-btn ay-btn--secondary" onClick={clearBrowseFilters}>Clear filters</button>}
                    </div>
                    <SuggestBox context="shop-empty" prefill={submittedQuery} className="ayna-browse__suggest" />
                </div>
            )}
            {gridItems.length > visibleCount ? (
                <div className="ayshop__more">
                    <button
                        type="button"
                        className="ay-btn ay-btn--secondary"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                        Load more
                    </button>
                </div>
            ) : browseAiLoading && gridItems.length > 0 ? (
                // A browse-AI round is fetching more results for this scope in the
                // background, show a disabled, clearly-labeled state instead of
                // "Load more" just disappearing (which would look broken) or being
                // clickable and double-firing a request.
                <div className="ayshop__more">
                    <button
                        type="button"
                        className="ay-btn ay-btn--secondary"
                        disabled
                    >
                        Finding more…
                    </button>
                </div>
            ) : gridItems.length > 0 && !aiLoading && browseAiRounds >= browseAiBudget && browseAiRounds < MAX_BROWSE_AI_ROUNDS ? (
                // The automatic rounds are used up but the scope has more left: the shopper asks for them.
                <div className="ayshop__more">
                    <button
                        type="button"
                        className="ay-btn ay-btn--secondary"
                        onClick={() => {
                            setVisibleCount((c) => c + PAGE_SIZE);
                            setBrowseAiBudget((b) => Math.min(b + AUTO_BROWSE_AI_ROUNDS, MAX_BROWSE_AI_ROUNDS));
                        }}
                    >
                        Load more
                    </button>
                </div>
            ) : gridItems.length > 0 && (qTrimForAi || !(macroGroup === 'all' && categoryFilter === 'all')) && browseAiRounds >= MAX_BROWSE_AI_ROUNDS ? (
                // The round budget is used up, say so explicitly rather than
                // the button just vanishing with no explanation, which reads
                // as broken/stuck. Two different reasons land here, and they
                // need different, honest copy: genuinely ran out of new
                // suggestions (or two duplicate-heavy rounds in a row, see
                // dryRoundStreakRef) vs. the fetch itself kept failing/rate-
                // limiting (browseAiErrorCode), the latter is NOT "we
                // checked and this is everything," it's "we couldn't check."
                <p className="ayshop__end">
                    {browseAiErrorCode === 'rate_limited'
                        ? "Couldn't check for more right now. Too many searches recently, try again in a bit."
                        : browseAiErrorCode
                            ? "Couldn't check for more products right now."
                            : `That's everything we could find${qTrimForAi ? ` for "${qTrimForAi}"` : ''}.`}
                </p>
            ) : null}
            </>
            )}

            {/* Related searches */}
            {searchSubmitted && !aiLoading && aiRelatedSearches.length > 0 && (
                <div className="ayshop__related">
                    <h2 className="ayshop__related-h">Related searches</h2>
                    <div className="ay-chip-row">
                        {aiRelatedSearches.map((term) => (
                            <button
                                key={term}
                                type="button"
                                className="ay-chip"
                                onClick={() => { setSearchQuery(term); setSubmittedQuery(term); setSearchSubmitted(true); runAiSearch(term, categoryFilter, symptomFilter); }}
                            >
                                {term}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {(dsldLoading || dsldProducts.length > 0) && (
                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ fontSize: 16, marginBottom: '0.25rem', color: 'var(--color-text-main)' }}>
                        Verified Supplements from the <GlossaryTerm term="NIH" />
                    </h3>
                    <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>
                        These supplement labels were checked against the government's official database.
                    </p>
                    {dsldLoading && (
                        <p style={{ fontSize: 14, color: 'var(--color-text-muted)', fontStyle: 'italic' }}>Checking the government database…</p>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
                        {dsldProducts.map((product, dsldIdx) => (
                            <div key={product.id} className="card hover-lift" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ height: '120px', width: '100%', overflow: 'hidden', position: 'relative', background: 'linear-gradient(160deg, #F3EADC, #EFE3D2)' }}>
                                    {safeProductImageSrc(product.image) ? (
                                        <img src={safeProductImageSrc(product.image)} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px', boxSizing: 'border-box' }} onError={(e) => handleImageErrorWithRetry(e, () => { e.currentTarget.style.display = 'none'; })} />
                                    ) : (
                                        <ProductImageFallback />
                                    )}
                                    <span style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', background: '#DCFCE7', color: '#166534', padding: '0.2rem 0.55rem', borderRadius: 'var(--radius-pill)', fontSize: 12.5, fontWeight: 600 }}>
                                        NIH verified
                                    </span>
                                </div>
                                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    {product.brand && <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '0.15rem' }}>{product.brand}</div>}
                                    <h4 style={{ fontSize: 16, margin: '0 0 0.35rem', lineHeight: 1.3 }}>{product.name}</h4>
                                    <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginBottom: '0.5rem', lineHeight: 1.4, flexGrow: 1 }}>{product.summary}</p>
                                    {product.url && (
                                        <a href={product.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, color: 'var(--color-primary)', marginBottom: '0.5rem', display: 'inline-block' }}>
                                            View NIH label →
                                        </a>
                                    )}
                                    <div style={{ display: 'flex', gap: '0.4rem', marginTop: 'auto' }}>
                                        <button className="btn btn-outline" style={{ padding: '0.35rem 0.7rem', fontSize: 12.5, flex: 1 }}
                                            onClick={() => onToggleProduct && onToggleProduct(product)}>
                                            {myProducts?.[product.id] ? 'Added' : 'Add'}
                                        </button>
                                        <button className="btn btn-primary" style={{ padding: '0.35rem 0.7rem', fontSize: 12.5, flex: 1 }}
                                            onClick={() => onOpenProduct && onOpenProduct(product, { source: 'search_results', searchQuery: submittedQuery, position: dsldIdx })}>
                                            Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {gridItems.length > 0 && !(searchSubmitted && aiLoading) && (
                <SuggestBox context="shop" prefill={submittedQuery} className="ayna-browse__suggest ayshop__suggest" />
            )}
            {/* Reads moved out of Explore; one plain link keeps them a tap away. */}
            {inExplore && onOpenReads && <p className="ayshop__reads"><a href="/library" onClick={(e) => { if (!isPlainLeftClick(e)) return; e.preventDefault(); onOpenReads(); }}>Reads: guides and research</a></p>}
            </div>
        </section>
    );
}


