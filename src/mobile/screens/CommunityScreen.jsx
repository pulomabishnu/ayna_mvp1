// Topic pods here are the curated ayna list (src/utils/community/topics.js).
import { useNewPostsCount } from '../../utils/community/useNewPostsCount.js';
import { trackCommunity } from '../../utils/community/communityAnalytics.js';
import FindFriendsSheet from '../components/FindFriendsSheet.jsx';
import InviteSheet from '../components/InviteSheet.jsx';
import { canPickContact } from '../utils/invite.js';
import { inviteLinkFor } from '../../utils/badges.js';
import TopicBands from '../../components/community/TopicBands.jsx';
import PhotoThumbs from '../../components/community/PhotoThumbs.jsx';
import { playlistDoor } from '../../pro/proDoor.js';
// Topics started by members live in src/components/community/topics/ (shared
// with the website); they stay hidden until their migration runs. See
// docs/community-user-topics.md.
import { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { apiUrl } from '../../utils/apiUrl';
import EmptyState from '../components/EmptyState.jsx';
import MobileHeader from '../components/MobileHeader.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { splitPostTitle, postTopic } from '../../components/community/postCard.js';
import '../../components/community/post-card.css';
import { getSupabaseClient } from '../../utils/supabaseClient.js';
import { getGuestClient, getGuestId, ensureGuestSession } from '../../utils/community/guestClient.js';
import * as community from '../../utils/community/communityStore.js';
import { rankForYou, postProductIds } from '../../utils/community/ranking.js';
import { extractHashtagTopics, suggestHashtags, suggestTopicsForProducts, COMMUNITY_TOPICS, topicLabel } from '../../utils/community/topics.js';
import { useFollowedTopics } from '../utils/communityTopicFollows.js';
import { uploadCommunityImage, deleteCommunityImage, checkImageFile, MAX_POST_PHOTOS, publicMediaUrl } from '../../utils/community/imageUpload.js';
import { CATEGORY_LABELS } from '../../data/products.js';
import { matchPercentFor } from '../utils/matchScore.js';
import { scoreSearchMatch } from '../../utils/search/index.js';
import { searchCommunityTolerant } from '../../utils/search/communitySearch.js';
import SmartSearchInput from '../../components/search/SmartSearchInput.jsx';
import { customProductId, customProductName } from '../../utils/customProductTag.js';
import PlaylistCoverPicker from '../components/PlaylistCoverPicker.jsx';
import PlaylistAudiencePicker from '../components/PlaylistAudiencePicker.jsx';
import { makePlaylistCoverFile } from '../components/playlistCoverImage.js';
import { RuleField, CommunityRulesList } from '../../components/community/RuleField.jsx';
import { VerifiedBadge } from '../../components/community/VerifiedBadge.jsx';
import { RatingStars, RatingPicker } from '../../components/community/RatingStars.jsx';
import { normalizeRating } from '../../utils/community/reviewRatings.js';
import { useTeamBadges } from '../../components/community/useTeamBadges.js';
import Announcements from '../../components/community/Announcements.jsx';
import { PostStats, LikersList } from '../../components/community/PostEngagement.jsx';
import { usePostEngagement } from '../../components/community/usePostEngagement.js';
import { breaksCommunityRules } from '../../utils/communityRules.js';
import { useSheetViewport, backdropTap } from '../../components/community/useSheetViewport.js';
import { useComposerDraft } from '../../components/community/useComposerDraft.js';
import { draftKey, photosFromDraft, submitDraft } from '../../utils/community/composerDraft.js';
import './community-mobile.css';
import '../community-play.css';
import '../tap-targets-dec16.css';
import './community-notes.css';
import './community-p9.css';
import { PUSH_ASK_EVENT } from '../../components/today/rundownPush.js';
import './community-feed-dec15.css';
import '../dark-audit-dec15.css';
import { relTime, fullTime, pickTeamQuote, PROMPTS, isOnlyStarter, sharePost, applyToggle, faceTone } from '../../utils/community/notes.js';
import { CharRing, DefaultFace } from '../../components/community/notesKit.jsx';
import { useMinuteNow as useNow } from '../../utils/relativeTime.js';
import { growTransition } from '../../utils/viewTransition.js';
import { fetchWithTimeout } from '../../utils/network.js';
import TopicPage from '../../components/community/topics/TopicPage.jsx';
import TopicDirectory from '../../components/community/topics/TopicDirectory.jsx';
import TopicEditor from '../../components/community/topics/TopicEditor.jsx';
import { PostInPicker } from '../../components/community/topics/TopicBits.jsx';
import { useUserTopics } from '../../components/community/topics/useUserTopics.js';
import '../../components/community/topics/user-topics.css';
import { openProPaywall, proLimitFeature } from '../../pro/paywall.js';
import FriendRecs from '../../components/community/FriendRecs.jsx';

/**
 * Every Community sheet renders at the app root (Nov 14, TestFlight): inside the tab it could sit under the
 * bottom tab bar, which covered the end of New post ("Community rules" under the Home button).
 */
function SheetLayer({ children, ...props }) {
  const node = <div className="am-sheet-backdrop" {...props}>{children}</div>;
  const host = typeof document !== 'undefined' ? document.querySelector('.ayna-mobile') : null;
  return host ? createPortal(node, host) : node;
}


const TABS = [ ['for-you', 'For you'], ['following', 'Following'], ['question', 'Questions'], ['review', 'Reviews'], ['playlists', 'Playlists'], ['announcements', 'Announcements'] ];
// Five feeds in the pill bar (never scrolls on phones); Announcements opens from the pinned card and the Topics sheet.
// Nov 16 (founder: "the app doesn't have the announcements?"): Announcements is a tab again, last in the row.
const NAV_TABS = TABS;
// The one Post button opens "ways to post" (Community audit v2): one sheet, one colour family.
const POST_TYPES = [
  ['post', 'Post', 'A tip, a win or a photo'],
  ['question', 'Question', 'Answers from women who tried it'],
  ['review', 'Review', 'Stars, and how it really went'],
  ['playlist', 'Playlist', 'Collect your favorites in one place'],
];
const TYPE_PATHS = {
  post: <path d="M20 11.5a8 8 0 0 1-8 8 8.4 8.4 0 0 1-3.3-.7L4 20l1.2-4.7A8 8 0 1 1 20 11.5Z" />,
  question: <><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8v.4" /><path d="M12 16.8v.1" /></>,
  review: <path d="M12 4.2l2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.8-3.6 5.2-.8z" />,
  playlist: <><path d="M4 6.5h11M4 11.5h11M4 16.5h7" /><circle cx="17.5" cy="16.5" r="2.5" /><path d="M20 16.5V7l-2.5 1" /></>,
  announcement: <><path d="M4 10v4h3l6 4V6L7 10H4Z" /><path d="M16.5 9a4 4 0 0 1 0 6" /></>,
};
function TypeIcon({ kind, size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{TYPE_PATHS[kind]}</svg>;
}
const POST_KINDS = { question: 'Question', review: 'Review', post: 'Post' };
const POST_MAX = 2000;
const COMMENT_MAX = 1000; // same limits as the website (WebCommunity.jsx)
const BIO_MAX = 160;

function CommunityIcon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 4.5 4.5" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9Z" /><path d="M10 21h4" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    heart: <path d="M20.5 8.5c0 4.2-8.5 10-8.5 10s-8.5-5.8-8.5-10a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2Z" />,
    comment: <path d="M20 11.5a8 8 0 0 1-8 8 8.4 8.4 0 0 1-3.3-.7L4 20l1.2-4.7A8 8 0 1 1 20 11.5Z" />,
    bookmark: <path d="M6 4.5h12v15l-6-4-6 4v-15Z" />,
    people: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.1.7 3.5 2.7 3.5 5.6" /></>,
    share: <><path d="M12 15V3.5" /><path d="m7.5 8 4.5-4.5L16.5 8" /><path d="M5 12.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6.5" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function CommunityAvatar({ name, path, anonymous = false }) {
  const [failed, setFailed] = useState(false);
  const photo = path && !failed && !anonymous;
  return <span className={`am-avatar am-face is-${photo ? 'photo' : faceTone(name, anonymous)}`} aria-hidden="true">
    {photo ? <img src={publicMediaUrl(path)} alt="" onError={() => setFailed(true)} /> : <DefaultFace name={name} anonymous={anonymous} />}
  </span>;
}

function ProductMention({ productId, productsById, quizAnswers, matchOpts, onOpenProduct, onSeeMatch = null }) {
  const product = productsById.get(String(productId));
  if (!product) {
    const customName = customProductName(String(productId || ''));
    if (!customName) return null;
    return <span className="am-product is-custom">
      <span className="am-product-photo" aria-hidden="true">{customName.slice(0, 1).toUpperCase()}</span>
      <span><strong>{customName}</strong><small>Not in the ayna catalog yet</small></span>
    </span>;
  }
  // The founder's product card (the one in Explore), as a row: same engine, same match stamp and why line.
  const card = <ProductCard product={product} variant="row" quizAnswers={quizAnswers} matchOpts={matchOpts} onClick={() => onOpenProduct(product)} onOpenWhyMatch={() => onOpenProduct(product)} />;
  // No answers yet: her match is one step away (the quiz), never a made-up number.
  if (quizAnswers || !onSeeMatch) return card;
  return <div className="am-mention-wrap">{card}<button type="button" className="am-seematch" onClick={onSeeMatch} aria-label={`See your match for ${product.name}`}>See your match</button></div>;
}

const THUMB_TONES = ['#F7BADD', '#ffedac']; // brand colours only (Nov 14: no blue)
// Row thumbnail: the uploaded cover, else up to four product photos on white,
// else a branded pastel tile with the title's first letter.
function PlaylistThumb({ playlist, productsById }) {
  if (playlist.cover_url) return <span className="am-pl-thumb"><img src={publicMediaUrl(playlist.cover_url)} alt="" loading="lazy" /></span>;
  const picks = (playlist.preview_product_ids || []).map((id) => productsById.get(String(id))).filter(Boolean).slice(0, 4);
  if (picks.length) return <span className={`am-pl-thumb is-mosaic is-${picks.length}`}>{picks.map((p) => <span key={p.id}><ProductImage product={p} src={p.image || p.imageUrl || p.images?.[0]} alt="" allowBrandLogo={p.type === 'digital'} style={{ objectFit: 'contain' }} /></span>)}</span>;
  const title = String(playlist.title || 'ayna').trim();
  const tone = THUMB_TONES[[...title].reduce((n, c) => n + c.charCodeAt(0), 0) % THUMB_TONES.length];
  return <span className="am-pl-thumb is-brand" style={{ background: tone }}><b>{(title[0] || 'a').toUpperCase()}</b><small>ayna</small></span>;
}

function ProductPicker({ products, value, onChange }) {
  const [query, setQuery] = useState('');
  const matches = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return products.map((product) => ({
      product,
      score: scoreSearchMatch(q, product),
    })).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 10).map(({ product }) => product);
  }, [products, query]);
  const selected = products.find((p) => String(p.id) === String(value));
  const selectedName = selected?.name || customProductName(String(value || ''));
  const draft = query.trim().replace(/\s+/g, ' ');
  const exact = matches.some((p) => String(p.name || '').trim().toLowerCase() === draft.toLowerCase());
  const addCustom = () => { const id = customProductId(draft); if (id) { onChange(id); setQuery(''); } };
  return <div className="am-picker">
    <label htmlFor="am-product-query">{selectedName ? 'Product' : 'Find a product'}</label>
    {selectedName ? <div className="am-picked"><span>{selectedName}</span><button type="button" onClick={() => { onChange(null); setQuery(''); }}>Remove</button></div> : <>
      <div className="am-product-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg><SmartSearchInput id="am-product-query" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && draft.length >= 2) { e.preventDefault(); if (matches.length && exact) { onChange(matches[0].id); setQuery(''); } else addCustom(); } }} placeholder="Search products" /></div>
      {draft.length >= 2 && <div className="am-results">
        {!exact && <button type="button" className="is-add" onClick={addCustom}>+ Add “{draft}”<small>{matches.length ? 'Not listed? Tag it anyway' : 'Not in the ayna catalog yet'}</small></button>}
        {matches.map((p) => <button type="button" key={p.id} onClick={() => { onChange(p.id); setQuery(''); }}>{p.name}<small>{[p.brand, p.category?.replace(/-/g, ' ')].filter(Boolean).join(' · ')}</small></button>)}
      </div>}
    </>}
  </div>;
}

// Follow or unfollow topics. Followed topics become pods above the feed.
/** A feed with nothing in it yet: one line, what to do, one button that does exactly that (Community critique, Oct 27). */
function FeedEmpty({ title, body = null, actionLabel = null, onAction = null }) {
  return <div className="am-feed-empty" role="status"><h2>{title}</h2>{body && <p>{body}</p>}{actionLabel && <button type="button" className="am-feed-empty__btn" onClick={onAction}>{actionLabel}</button>}</div>;
}

function TopicSheet({ followed, onToggle, onClose, onSuggest, scope = null, onScope = null, onMembers = null, onAnnouncements = null, onProfile = null }) {
  const sheetRef = useRef(null);
  const doneRef = useRef(null);
  useEffect(() => {
    const opener = document.activeElement;
    doneRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = [...(sheetRef.current?.querySelectorAll('button:not(:disabled)') || [])];
      if (focusable.length < 2) return;
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); focusable.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === focusable.at(-1)) { event.preventDefault(); focusable[0].focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); opener?.focus?.(); };
  }, [onClose]);
  return <SheetLayer {...backdropTap(onClose)}>
    <div ref={sheetRef} className="am-sheet am-topic-sheet" role="dialog" aria-modal="true" aria-labelledby="am-topic-sheet-title" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head am-topic-sheet-head"><h2 id="am-topic-sheet-title">Your topics</h2><button ref={doneRef} type="button" onClick={onClose}>Done</button></div>
      {onScope && <div className="am-topic-scope" role="group" aria-label="Show posts from">
        <span className="am-field-label">Show</span>
        <div className="am-topic-grid">
          {followed.length > 0 && <button type="button" aria-pressed={scope === 'mine'} className={scope === 'mine' ? 'is-on' : ''} onClick={() => onScope('mine')}>My topics</button>}
          <button type="button" aria-pressed={scope === 'all'} className={scope === 'all' ? 'is-on' : ''} onClick={() => onScope('all')}>All</button>
          {followed.map((key) => <button type="button" key={key} aria-pressed={scope === key} className={scope === key ? 'is-on' : ''} onClick={() => onScope(key)}>{topicLabel(key)}</button>)}
        </div>
      </div>}
      <p>Follow topics to see their posts in My topics. Change them any time.</p>
      <div className="am-topic-grid">{COMMUNITY_TOPICS.map((t) => { const on = followed.includes(t.key); return <button type="button" key={t.key} aria-pressed={on} className={on ? 'is-on' : ''} onClick={() => onToggle(t.key)}><span aria-hidden="true">{on ? '✓' : '+'}</span>{t.label}</button>; })}</div>
      <div className="am-topic-suggest"><span>Missing a topic?</span><button type="button" onClick={onSuggest}>Suggest a topic</button></div>
      {(onMembers || onAnnouncements || onProfile) && <div className="am-topic-links">{onProfile && <button type="button" onClick={onProfile}>Your community profile</button>}{onMembers && <button type="button" onClick={onMembers}>Topics by members</button>}{onAnnouncements && <button type="button" onClick={onAnnouncements}>Announcements from ayna</button>}</div>}
    </div>
  </SheetLayer>;
}

// "Suggest a topic": goes to the team through the same anonymous path as
// Suggest a product (api/suggestions.js, kind 'topic'): email plus team text.
async function sendTopicSuggestion({ name, why }) {
  const res = await fetchWithTimeout(apiUrl('/api/suggestions'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    body: JSON.stringify({ kind: 'topic', topic: name, reason: why, context: 'app-community', platform: 'app' }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || 'That did not send. Try again in a moment.');
}

function SuggestTopicSheet({ onClose, onSent, onShowRules }) {
  const [name, setName] = useState('');
  const [why, setWhy] = useState('');
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState('');
  const send = async () => {
    if (sending || name.trim().length < 2 || breaksCommunityRules(name, why)) return;
    setSending(true); setProblem('');
    try { await sendTopicSuggestion({ name: name.trim(), why: why.trim() }); onSent(); }
    catch (e) { setProblem(e.message); } finally { setSending(false); }
  };
  return <SheetLayer {...backdropTap(onClose)}><div className="am-sheet am-compose-sheet am-suggest-sheet" role="dialog" aria-modal="true" aria-labelledby="am-suggest-title" onClick={(e) => e.stopPropagation()}>
    <div className="am-sheet-head"><h2 id="am-suggest-title">Suggest a topic</h2><button type="button" aria-label="Close" onClick={onClose}>×</button></div>
    <p className="am-detail-copy">Tell us which topic you want in Community. The team reads every one.</p>
    <label className="am-field-label" htmlFor="am-suggest-name">Topic name</label>
    <RuleField as="input" id="am-suggest-name" data-autofocus value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="e.g. Adenomyosis" onShowRules={onShowRules} />
    <label className="am-field-label" htmlFor="am-suggest-why">Why (optional)</label>
    <RuleField id="am-suggest-why" value={why} maxLength={500} onChange={(e) => setWhy(e.target.value)} placeholder="What would you want to talk about there?" onShowRules={onShowRules} />
    <CharRing length={why.length} max={500} className="ay-ring am-ring" />
    {problem && <p className="am-error" role="alert">{problem}</p>}
    <button type="button" className="am-primary" disabled={sending || name.trim().length < 2 || breaksCommunityRules(name, why)} onClick={send}>{sending ? 'Sending…' : 'Send suggestion'}</button>
  </div></SheetLayer>;
}

const PENDING_INVITE_KEY = 'ayna_pending_playlist_invite';
const readPendingInvite = () => { try { return sessionStorage.getItem(PENDING_INVITE_KEY) || ''; } catch { return ''; } };
const clearPendingInvite = () => { try { sessionStorage.removeItem(PENDING_INVITE_KEY); } catch { /* storage blocked */ } };

export default function CommunityScreen({ authUser, products = [], articles = null, quizAnswers, matchOpts, headerInitial, onOpenProduct, onOpenArticle, onGoBrowse, onGoEco, onOpenSaved, onOpenProfile, onRequireAuth, onStartQuiz = null, seedKind, seedProductId, seedPlaylistId, seedPostId, seedUsername }) {
  // community_viewed: once per mount (counts only).
  useEffect(() => { trackCommunity('community_viewed', { surface: 'app' }); }, []);
  const supabase = authUser ? getSupabaseClient() : (getGuestClient() || getSupabaseClient());
  const productsById = useMemo(() => new Map(products.map((p) => [String(p.id), p])), [products]);
  const [tab, setTab] = useState('for-you');
  // Relative times refresh every minute; prompt tiles drop a starter in the composer;
  // delete is two taps in the post menu.
  const now = useNow();
  const timeLabel = (v) => relTime(v, now);
  const [starter, setStarter] = useState('');
  const [armedDelete, setArmedDelete] = useState(null);
  useEffect(() => { if (!armedDelete) return undefined; const t = window.setTimeout(() => setArmedDelete(null), 4000); return () => window.clearTimeout(t); }, [armedDelete]);
  const [engageTick, setEngageTick] = useState(0);
  // Topic pods: followed topics (defaults from her quiz), saved on this device.
  const [followedTopics, toggleTopic] = useFollowedTopics(authUser?.id, quizAnswers);
  const followedKey = followedTopics.join(',');
  const [topicScopeChoice, setTopicScope] = useState(null); // 'mine' | 'all' | topic key
  const [topicSheetOpen, setTopicSheetOpen] = useState(false);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const userTopics = useUserTopics(supabase, authUser);
  const [startTopic, setStartTopic] = useState(false);
  const [postTopicId, setPostTopicId] = useState(null);
  const [friendHandle, setFriendHandle] = useState('');
  const [friendshipProfiles, setFriendshipProfiles] = useState(new Map());
  // Collaborative playlists. available: false until the migration has run.
  const [collab, setCollab] = useState({ available: false, rows: [] });
  const [collabSheetOpen, setCollabSheetOpen] = useState(false);
  const [inviteLink, setInviteLink] = useState('');
  const closeTopicSheet = useCallback(() => setTopicSheetOpen(false), []);
  const topicScope = topicScopeChoice === 'mine' && !followedTopics.length ? 'all'
    : topicScopeChoice && topicScopeChoice !== 'mine' && topicScopeChoice !== 'all' && !followedTopics.includes(topicScopeChoice) ? (followedTopics.length ? 'mine' : 'all')
    : topicScopeChoice || 'all'; // All by default, same as the website (Oct 28)
  const topicsTab = tab === 'for-you' || tab === 'question' || tab === 'review';
  const scopedTopics = !topicsTab || topicScope === 'all' ? null : topicScope === 'mine' ? followedKey.split(',').filter(Boolean) : [topicScope];
  const scopedTopicsKey = scopedTopics ? scopedTopics.join(',') : '';
  const [posts, setPosts] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [playlistSection, setPlaylistSection] = useState('recent');
  const [editingPlaylist, setEditingPlaylist] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editVisibility, setEditVisibility] = useState('public');
  const [editCoverMode, setEditCoverMode] = useState('photo');
  const [editCoverColor, setEditCoverColor] = useState('#3e2723');
  const [editCoverText, setEditCoverText] = useState('');
  const [editCoverPhoto, setEditCoverPhoto] = useState(null);
  const [deletePlaylistTarget, setDeletePlaylistTarget] = useState(null);
  const [cursor, setCursor] = useState(null);
  const [followingIds, setFollowingIds] = useState([]);
  const [friendships, setFriendships] = useState([]);
  const [friendProfiles, setFriendProfiles] = useState([]);
  const [selectedFriendIds, setSelectedFriendIds] = useState([]);
  const [inviteMode, setInviteMode] = useState(null); // 'find' | 'invite' (Dec 14)
  const [page, setPage] = useState(null); // { type: 'post' | 'playlist' | 'profile' | 'notifications', id }
  const [details, setDetails] = useState(null);
  const [comments, setComments] = useState([]);
  const [items, setItems] = useState([]);
  const [profilePosts, setProfilePosts] = useState([]);
  const [profilePlaylists, setProfilePlaylists] = useState([]);
  const [compose, setCompose] = useState(seedKind || null); // 'post' | 'question' | 'review' | 'playlist'
  const [body, setBody] = useState('');
  const [productId, setProductId] = useState(seedProductId || null);
  const [anonymous, setAnonymous] = useState(false);
  const [rating, setRating] = useState(5);
  const [playlistTitle, setPlaylistTitle] = useState('');
  const [playlistVisibility, setPlaylistVisibility] = useState('public');
  const [coverMode, setCoverMode] = useState('color');
  const [coverColor, setCoverColor] = useState('#3e2723');
  const [coverText, setCoverText] = useState('');
  const [coverPhoto, setCoverPhoto] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [commentBody, setCommentBody] = useState('');
  const [replyTo, setReplyTo] = useState(null);
  const [search, setSearch] = useState('');
  // Search is one icon in the title row (Community critique, Oct 27); the field shows when she taps it.
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedOffline, setFeedOffline] = useState(false);
  const [notice, setNotice] = useState('');
  const [profile, setProfile] = useState(null);
  // 'loading' | 'ready' | 'error': the Join Community card only shows once we
  // know she has no profile, never because the request failed (offline).
  const [profileState, setProfileState] = useState('loading');
  const [profileById, setProfileById] = useState(new Map());
  const [profileName, setProfileName] = useState('');
  const [profileHandle, setProfileHandle] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [editProfileName, setEditProfileName] = useState('');
  const [editProfileHandle, setEditProfileHandle] = useState('');
  const [editProfileBio, setEditProfileBio] = useState('');
  const [refresh, setRefresh] = useState(0);
  // Back online: reload the feed and her profile without a tap.
  useEffect(() => {
    const onOnline = () => setRefresh((n) => n + 1);
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, []);
  const [reportPost, setReportPost] = useState(null);
  // App Store rule 1.2 (Nov 15): block a member from the app too (the website had it). Their posts disappear for her.
  const [blockedIds, setBlockedIds] = useState([]);
  const [showBlocked, setShowBlocked] = useState(false);
  const [armedBlock, setArmedBlock] = useState(null);
  const [editPost, setEditPost] = useState(null);
  const [editBody, setEditBody] = useState('');
  const [editRating, setEditRating] = useState(0);
  const [postMenuId, setPostMenuId] = useState(null);
  const [reportReason, setReportReason] = useState('misinformation');
  const screenRef = useRef(null);
  const [showRules, setShowRules] = useState(false);
  const teamBadges = useTeamBadges(supabase, authUser);
  const badgeFor = (authorId, anon = false) => (!anon && authorId ? teamBadges.get(authorId) || null : null);
  const openRules = () => setShowRules(true);
  // Views and the latest likers for every post on screen (hidden until the migration runs).
  const shownPosts = useMemo(() => [...posts, ...profilePosts, ...(searchResults?.posts || []), ...(page?.type === 'post' && details?.id ? [details] : [])], [posts, profilePosts, searchResults, page, details]);
  const engagement = usePostEngagement({ supabase, posts: shownPosts, userId: authUser?.id || null, refreshKey: `${refresh}:${engageTick}` });
  const [likersPost, setLikersPost] = useState(null);
  // The one Post button opens the "ways to post" sheet.
  const [typeSheet, setTypeSheet] = useState(false);
  // Team picks: the pull quote shows only a post the ayna team picked by hand.
  const [teamPicks, setTeamPicks] = useState([]);
  const [pickedPost, setPickedPost] = useState(null);
  const sheetOpen = Boolean(typeSheet || compose || editingPlaylist || editingProfile || reportPost || deletePlaylistTarget || editPost || showRules || suggestOpen || collabSheetOpen || likersPost);
  useSheetViewport(sheetOpen || topicSheetOpen);
  const escapeRef = useRef(null);
  // Focus moves into a sheet once, when it opens. Re-running this on every
  // change used to send focus (and the scroll position) back to the top of
  // the composer whenever the rules sheet opened or closed.
  useEffect(() => {
    if (!sheetOpen) return undefined;
    const previous = document.activeElement;
    const topSheet = () => { const all = screenRef.current?.querySelectorAll('.am-sheet, .am-discard'); return all?.[all.length - 1] || null; };
    const controls = (sheet) => [...sheet.querySelectorAll('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]')].filter((node) => node.getClientRects().length);
    const first = topSheet();
    if (first) controls(first)[0]?.focus({ preventScroll: true });
    const handleKey = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); escapeRef.current?.(); return; }
      if (event.key !== 'Tab') return;
      const sheet = topSheet();
      if (!sheet) return;
      const nodes = controls(sheet);
      const head = nodes[0]; const last = nodes[nodes.length - 1];
      if (!head) return;
      if (!sheet.contains(document.activeElement) || (event.shiftKey && document.activeElement === head) || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault(); (event.shiftKey ? last : head).focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('keydown', handleKey); if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  }, [sheetOpen]);

  useEffect(() => {
    if (!showRules && !suggestOpen && !collabSheetOpen) return undefined;
    const previous = document.activeElement;
    const all = screenRef.current?.querySelectorAll('.am-sheet');
    all?.[all.length - 1]?.querySelector('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled)')?.focus({ preventScroll: true });
    return () => { if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  }, [showRules, suggestOpen, collabSheetOpen]);

  useEffect(() => {
    if (!postMenuId) return undefined;
    const onDown = (event) => { if (!event.target.closest?.('.am-post-menu-wrap')) setPostMenuId(null); };
    const onKey = (event) => { if (event.key === 'Escape') setPostMenuId(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [postMenuId]);

  useEffect(() => {
    if (!supabase || !authUser?.id) { setBlockedIds([]); return undefined; }
    let active = true;
    community.listBlockedIds(supabase, authUser.id).then((ids) => { if (active) setBlockedIds(ids || []); }).catch(() => {});
    return () => { active = false; };
  }, [supabase, authUser?.id]);
  // Nov 16 (Eliz, Puloma): unblock in the app, from her own profile or theirs.
  const unblock = async (userId) => {
    if (!authUser?.id || !userId) return;
    try {
      await community.setBlocked(supabase, authUser.id, userId, false);
      setBlockedIds((ids) => ids.filter((x) => x !== userId));
      setNotice('Unblocked. You can see their posts again.');
    } catch (e) { setError(community.friendlyError(e)); }
  };
  // Nov 16 (Puloma): delete her own reply.
  const removeComment = async (c) => {
    if (!authUser?.id || c.author_id !== authUser.id) return;
    try {
      await community.deleteComment(supabase, c.id);
      setComments((list) => list.filter((x) => x.id !== c.id));
      setNotice('Reply deleted.');
    } catch (e) { setError(community.friendlyError(e)); }
  };
  const blockAuthor = async (post) => {
    if (!authUser?.id) { requireAccount('blocking'); return; }
    try {
      await community.setBlocked(supabase, authUser.id, post.author_id, true);
      setBlockedIds((ids) => [...new Set([...ids, post.author_id])]);
      setPostMenuId(null); setArmedBlock(null);
      setNotice("Blocked. You won't see their posts. Unblock anytime from Your community profile.");
    } catch (e) { setError(community.friendlyError(e)); }
  };
  useEffect(() => {
    if (!supabase) return undefined;
    let active = true;
    community.listTeamPicks(supabase, { limit: 3 }).then((rows) => { if (active) setTeamPicks(rows || []); }).catch(() => {});
    return () => { active = false; };
  }, [supabase, refresh]);
  const pickId = teamPicks[0]?.post_id || null;
  useEffect(() => {
    if (!supabase || !pickId) { setPickedPost(null); return undefined; }
    let active = true;
    community.getFeedPost(supabase, pickId).then((p) => { if (active) setPickedPost(p || null); }).catch(() => { if (active) setPickedPost(null); });
    return () => { active = false; };
  }, [supabase, pickId]);

  const hashtagMatch = body.match(/(?:^|\s)#([A-Za-z][\w-]*)?$/);
  const hashtagSuggestions = hashtagMatch ? suggestHashtags(hashtagMatch[1] || '', 6) : [];

  const notifyError = (e) => setError(community.friendlyError(e));
  const requireAccount = (feature = 'this feature') => onRequireAuth?.(feature);
  // "See your match" on a product in a post opens the quiz (works signed out).
  const seeMatch = () => (onStartQuiz ? onStartQuiz() : requireAccount('your match'));
  const isTeam = Boolean(authUser && teamBadges.get(authUser.id));
  const toggleTeamPick = async (post) => {
    const on = !teamPicks.some((t) => t.post_id === post.id);
    try {
      await community.setTeamPick(supabase, post.id, on);
      setTeamPicks((rows) => (on ? [{ post_id: post.id, picked_at: new Date().toISOString() }, ...rows] : rows.filter((t) => t.post_id !== post.id)));
      setNotice(on ? 'Picked for Community' : 'Team pick removed');
    } catch (e) { notifyError(e); }
  };
  const closePage = () => { setEditingPlaylist(false); setCollabSheetOpen(false); setInviteLink(''); setCollab({ available: false, rows: [] }); setPage(null); setDetails(null); setComments([]); setItems([]); setError(''); };
  const openSuggestTopic = () => {
    if (!authUser) { requireAccount('topic suggestions'); return; }
    setTopicSheetOpen(false); setSuggestOpen(true);
  };
  const openCompose = (kind = 'post', prompt = null) => {
    if (!authUser && ['review', 'playlist', 'recommend'].includes(kind)) {
      requireAccount(kind === 'review' ? 'reviews' : kind === 'playlist' ? 'playlists' : 'friend recommendations');
      return;
    }
    if (prompt?.starter && isOnlyStarter(body, starter)) { setBody(prompt.starter); setStarter(prompt.starter); }
    if (kind === 'playlist') { playlistDoor(supabase, authUser?.id, () => { closePage(); setCompose(kind); setError(''); }); return; }
    closePage(); setCompose(kind); setError('');
  };

  useEffect(() => {
    if (!supabase) return;
    const ids = [...new Set([...[...posts, ...comments, ...(searchResults?.posts || []), ...(page?.type === 'post' && details ? [details] : [])].map((item) => item.author_id), ...(showBlocked ? blockedIds : [])].filter(Boolean))];
    if (!ids.length) return;
    let active = true;
    community.getProfilesByIds(supabase, ids).then((profiles) => { if (active) setProfileById((previous) => new Map([...previous, ...profiles])); }).catch(() => {});
    return () => { active = false; };
  }, [supabase, posts, comments, searchResults, page, details, showBlocked, blockedIds]);

  useEffect(() => {
    if (!supabase || !authUser) return;
    community.getMyCommunityProfile(supabase, authUser.id).then((row) => { setProfile(row); setProfileState('ready'); }).catch(() => setProfileState('error'));
    community.listFollowingIds(supabase, authUser.id).then(setFollowingIds).catch(() => {});
    community.listMyFriendships(supabase).then(async (rows) => {
      setFriendships(rows);
      const ids = community.friendIdsFrom(rows, authUser.id);
      const everyone = rows.map((r) => (r.requester_id === authUser.id ? r.addressee_id : r.requester_id));
      const profiles = await community.getProfilesByIds(supabase, everyone);
      setFriendshipProfiles(profiles);
      setFriendProfiles(ids.map((id) => profiles.get(id)).filter(Boolean));
    }).catch(() => {});
  }, [supabase, authUser, refresh]);

  useEffect(() => {
    if (!supabase || page || search) return;
    if (tab === 'announcements') { setPosts([]); setCursor(null); setLoading(false); return; }
    let active = true;
    // Offline: say so at once instead of skeletons that never resolve.
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { setPosts([]); setLoading(false); setFeedOffline(true); return undefined; }
    setFeedOffline(false);
    setLoading(true);
    // Feed order only (never shown as a number), so it skips matchOpts and a save doesn't refetch the feed.
    const run = async () => {
      if (tab === 'playlists') {
        const rows = await community.listPlaylists(supabase, { section: playlistSection });
        if (active) { setPlaylists(rows); setPosts([]); setCursor(null); }
      } else {
        const rows = await community.listFeedPosts(supabase, { kind: tab === 'question' || tab === 'review' ? tab : null, authorIds: tab === 'following' ? followingIds : null, topics: scopedTopicsKey ? scopedTopicsKey.split(',') : null });
        if (active) { setPosts(tab === 'for-you' ? rankForYou(rows, { matchFor: (id) => { const p = productsById.get(String(id)); return p && quizAnswers ? matchPercentFor(p, quizAnswers) : null; }, followingIds: new Set(followingIds) }) : rows); setCursor(rows.length === community.PAGE_SIZE ? community.nextCursor(rows, 'recent') : null); }
      }
    };
    run().catch((e) => { if (active) notifyError(e); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [supabase, tab, page, search, refresh, followingIds, productsById, quizAnswers, playlistSection, scopedTopicsKey]);

  const loadMore = async () => {
    if (!cursor || loading) return;
    setLoading(true);
    try {
      const rows = await community.listFeedPosts(supabase, { kind: tab === 'question' || tab === 'review' ? tab : null, authorIds: tab === 'following' ? followingIds : null, topics: scopedTopicsKey ? scopedTopicsKey.split(',') : null, cursor });
      setPosts((prev) => [...prev, ...(tab === 'for-you' ? rankForYou(rows, { matchFor: (id) => { const p = productsById.get(String(id)); return p && quizAnswers ? matchPercentFor(p, quizAnswers) : null; } }) : rows)]);
      setCursor(rows.length === community.PAGE_SIZE ? community.nextCursor(rows, 'recent') : null);
    } catch (e) { notifyError(e); } finally { setLoading(false); }
  };

  const openPost = async (post) => {
    // The tapped note grows into the open post (utils/viewTransition.js).
    growTransition(() => { setPage({ type: 'post', id: post.id }); setDetails(post); setError(''); }, { target: 'post' });
    try { setComments(await community.listComments(supabase, post.id)); } catch (e) { notifyError(e); }
  };
  const openPlaylist = async (playlist) => {
    setEditingPlaylist(false); setProductId(null); setPage({ type: 'playlist', id: playlist.id }); setDetails(playlist); setError('');
    setItems((playlist.preview_product_ids || []).map((product_id) => ({ product_id })));
    setCollab({ available: false, rows: [] }); setInviteLink('');
    try { setItems(await community.listPlaylistItems(supabase, playlist.id)); }
    catch (e) { if (!playlist.preview_product_ids?.length) notifyError(e); }
    loadCollaborators(playlist);
  };
  const loadCollaborators = async (playlist) => {
    try {
      const next = await community.listPlaylistCollaborators(supabase, playlist.id);
      setCollab(next);
      const ids = [playlist.owner_id, ...next.rows.map((r) => r.user_id)].filter(Boolean);
      if (ids.length) { const profiles = await community.getProfilesByIds(supabase, ids); setProfileById((previous) => new Map([...previous, ...profiles])); }
    } catch { setCollab({ available: false, rows: [] }); }
  };
  const isPlaylistOwner = Boolean(authUser && details && page?.type === 'playlist' && details.owner_id === authUser.id);
  const canEditItems = page?.type === 'playlist' && community.canEditPlaylist(details, authUser?.id, collab.rows);
  const addCollaborator = async (friend) => {
    if (!details?.id) return;
    setBusy(true); setError('');
    try { await community.addPlaylistCollaborator(supabase, details.id, friend.user_id); await loadCollaborators(details); setNotice(`${friend.display_name || friend.username} can now add products.`); }
    catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  const removeCollaborator = async (userId) => {
    if (!details?.id) return;
    setBusy(true); setError('');
    try {
      await community.removePlaylistCollaborator(supabase, details.id, userId);
      if (userId === authUser?.id) { setCollabSheetOpen(false); closePage(); setRefresh((v) => v + 1); setNotice('You left the playlist.'); return; }
      await loadCollaborators(details);
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  const shareInviteLink = async () => {
    if (!details?.id) return;
    setBusy(true); setError('');
    try {
      const code = await community.getPlaylistInviteCode(supabase, details.id);
      const link = code ? community.playlistInviteLink(code) : null;
      if (!link) { setError("Invite links aren't switched on yet."); return; }
      setInviteLink(link);
      if (navigator.share) { try { await navigator.share({ title: details.title, text: 'Add products to my ayna playlist with me:', url: link }); return; } catch { /* dismissed: the link stays on screen */ } }
      try { await navigator.clipboard.writeText(link); setNotice('Invite link copied.'); } catch { /* the link is shown to select */ }
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  // Opened from a product page's review list: open that review.
  useEffect(() => {
    if (!seedPostId || !supabase) return;
    community.getFeedPost(supabase, seedPostId).then((post) => { if (post) openPost(post); else setError('This post isn’t available anymore.'); }).catch(notifyError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedPostId]);
  // Opened from elsewhere (Ecosystem -> Save as a playlist -> Open playlist).
  useEffect(() => {
    if (seedPlaylistId && supabase) openPlaylistById(seedPlaylistId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedPlaylistId]);
  // Opened from You -> Your reviews and posts: her own profile page.
  useEffect(() => {
    if (seedUsername && supabase) openProfile(seedUsername);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedUsername]);
  // Opened from a shared playlist invite link (MobileApp keeps the code
  // through sign-in in sessionStorage).
  const inviteAsked = useRef(false);
  useEffect(() => {
    const code = readPendingInvite();
    if (!code || !supabase) return;
    if (!authUser) {
      if (!inviteAsked.current) { inviteAsked.current = true; setNotice('Sign in to join the shared playlist.'); requireAccount('shared playlists'); }
      return;
    }
    clearPendingInvite();
    community.joinPlaylistByCode(supabase, code).then(async (result) => {
      if (!result.ok) { setError(result.message); return; }
      setTab('playlists'); setPlaylistSection('mine'); setRefresh((v) => v + 1);
      await openPlaylistById(result.playlistId);
      setNotice('You joined this playlist. You can add and remove products.');
    }).catch(notifyError);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser, supabase]);
  const openPlaylistById = async (id) => {
    try { const playlist = await community.getPlaylist(supabase, id); if (playlist) await openPlaylist(playlist); else setError('This playlist isn’t available anymore.'); } catch (e) { notifyError(e); }
  };
  const refreshPlaylist = async (id) => {
    const [next, nextItems] = await Promise.all([community.getPlaylist(supabase, id), community.listPlaylistItems(supabase, id)]);
    if (next) setDetails(next);
    setItems(nextItems);
    if (next) loadCollaborators(next);
    setRefresh((value) => value + 1);
  };
  const startPlaylistEdit = () => {
    setEditTitle(details.title || ''); setEditDescription(details.description || '');
    setEditVisibility(details.visibility || 'public'); setEditCoverMode('photo');
    setEditCoverText(''); setEditCoverPhoto(null); setEditingPlaylist(true);
  };
  const savePlaylist = async () => {
    if (!editTitle.trim() || !authUser || !details?.id || breaksCommunityRules(editTitle, editDescription)) return;
    setBusy(true); setError('');
    let uploaded;
    try {
      const patch = { title: editTitle, description: editDescription, visibility: editVisibility };
      if (editCoverPhoto || editCoverMode === 'color') {
        const file = editCoverMode === 'photo' ? editCoverPhoto : await makePlaylistCoverFile(editCoverText || editTitle, editCoverColor);
        uploaded = await uploadCommunityImage(supabase, file, { folder: 'covers', userId: authUser.id });
        patch.coverUrl = uploaded.url;
      }
      await community.updatePlaylist(supabase, details.id, patch);
      await refreshPlaylist(details.id);
      setEditingPlaylist(false); setNotice('Playlist updated.');
    } catch (e) { if (uploaded) await deleteCommunityImage(supabase, uploaded.path); notifyError(e); }
    finally { setBusy(false); }
  };
  const addPlaylistProduct = async () => {
    if (!productId || !details?.id) return;
    setBusy(true); setError('');
    try { await community.addToPlaylist(supabase, details.id, productId); await refreshPlaylist(details.id); setProductId(null); setNotice('Product added.'); }
    catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  const removePlaylistProduct = async (id) => {
    if (!details?.id) return;
    setBusy(true); setError('');
    try { await community.removeFromPlaylist(supabase, details.id, id); await refreshPlaylist(details.id); setNotice('Product removed.'); }
    catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  const confirmDeletePlaylist = async () => {
    if (!deletePlaylistTarget) return;
    setBusy(true); setError('');
    try { await community.deletePlaylist(supabase, deletePlaylistTarget.id); setDeletePlaylistTarget(null); closePage(); setRefresh((value) => value + 1); setNotice('Playlist deleted.'); }
    catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const openTopic = (t) => { if (!t?.id) return; setPage({ type: 'topic', id: t.id }); setDetails(true); setError(''); screenRef.current?.querySelector('.am-scroll')?.scrollTo?.(0, 0); };
  const openTopics = () => { setPage({ type: 'topics', id: 'all' }); setDetails(true); setError(''); };
  const openProfile = async (username) => {
    if (!username) return;
    setPage({ type: 'profile', id: username }); setDetails(null); setProfilePosts([]); setProfilePlaylists([]); setError('');
    try {
      const nextProfile = await community.getProfileByUsername(supabase, username);
      setDetails(nextProfile);
      if (nextProfile?.user_id) {
        const [postsResult, playlistsResult] = await Promise.allSettled([
          community.listFeedPosts(supabase, { authorIds: [nextProfile.user_id], limit: 8 }),
          community.listPlaylists(supabase, { section: nextProfile.user_id === authUser?.id ? 'mine' : 'owner', ownerIds: [nextProfile.user_id], limit: 8 }),
        ]);
        if (postsResult.status === 'fulfilled') setProfilePosts(postsResult.value);
        if (playlistsResult.status === 'fulfilled') setProfilePlaylists(playlistsResult.value);
      }
    } catch (e) { notifyError(e); }
  };
  const openNotifications = async () => {
    if (!authUser) { requireAccount('notifications'); return; }
    setPage({ type: 'notifications' }); setError('');
    try {
      const rows = await community.listNotifications(supabase);
      // Nov 16 (founder: "make sure the whole community workflow works"): say who did it.
      let people = new Map();
      try { people = await community.getProfilesByIds(supabase, rows.map((r) => r.actor_id)); } catch { /* names optional */ }
      setDetails(rows.map((r) => ({ ...r, actor: people.get(r.actor_id) || null })));
      await community.markNotificationsRead(supabase);
    } catch (e) { notifyError(e); }
  };
  // The header bell's Community items open this page (founder, Nov 11: one bell, not two).
  const openNotesRef = useRef(openNotifications);
  openNotesRef.current = openNotifications;
  useEffect(() => {
    const go = () => openNotesRef.current?.();
    window.addEventListener('ayna:open-community-notifications', go);
    // Dec 8: a tapped announcement notification opens the Announcements tab.
    const announcements = () => setTab('announcements');
    window.addEventListener('ayna:open-community-announcements', announcements);
    return () => {
      window.removeEventListener('ayna:open-community-notifications', go);
      window.removeEventListener('ayna:open-community-announcements', announcements);
    };
  }, []);

  const openFriends = () => {
    if (!authUser) { requireAccount('friends'); return; }
    setPage({ type: 'friends' }); setDetails(true); setError(''); setFriendHandle('');
    setRefresh((v) => v + 1);
  };
  const addFriendByHandle = async () => {
    const handle = community.normalizeHandle(friendHandle);
    if (!handle) { setError('Type their @username, like @maya.k'); return; }
    if (!profile) { setError('Set up your community profile first.'); return; }
    if (handle === profile.username) { setError("That's you."); return; }
    setBusy(true); setError('');
    try {
      const target = await community.getProfileByUsername(supabase, handle);
      if (!target) { setError(`No one is called @${handle} yet.`); return; }
      const state = community.friendshipState(friendships, authUser.id, target.user_id);
      if (state.state === 'friends') { setNotice(`You and @${handle} are already friends.`); return; }
      if (state.state === 'requested') { setNotice(`Request already sent to @${handle}.`); return; }
      if (state.state === 'incoming') await community.acceptFriendRequest(supabase, state.row.id);
      else await community.sendFriendRequest(supabase, authUser.id, target.user_id);
      setFriendHandle(''); setRefresh((v) => v + 1);
      setNotice(state.state === 'incoming' ? `You and @${handle} are now friends.` : `Friend request sent to @${handle}.`);
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };
  const [unfriendAsk, setUnfriendAsk] = useState(null);
  const answerFriendRequest = async (row, accept) => {
    setBusy(true); setError('');
    try {
      if (accept) await community.acceptFriendRequest(supabase, row.id); else await community.removeFriendship(supabase, row.id);
      setRefresh((v) => v + 1);
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const uploadAvatar = async (file) => {
    if (!authUser || !profile || !file) return;
    setBusy(true); setError('');
    try {
      checkImageFile(file);
      const uploaded = await uploadCommunityImage(supabase, file, { folder: 'avatars', userId: authUser.id });
      try {
        const next = await community.setAvatarPath(supabase, authUser.id, uploaded.path);
        setProfile(next); setDetails((previous) => previous?.user_id === authUser.id ? { ...previous, avatar_url: uploaded.path } : previous);
        setProfileById((previous) => new Map(previous).set(authUser.id, next));
        setNotice('Profile picture updated.');
      } catch (error) {
        await deleteCommunityImage(supabase, uploaded.path);
        throw error;
      }
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const saveProfile = async () => {
    if (!authUser || !profileName.trim() || !profileHandle.trim() || breaksCommunityRules(profileName, profileHandle)) return;
    setBusy(true); setError('');
    try {
      const next = await community.upsertCommunityProfile(supabase, authUser.id, { username: profileHandle, displayName: profileName });
      setProfile(next); setNotice('Profile saved');
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const startProfileEdit = () => {
    setEditProfileName(profile?.display_name || '');
    setEditProfileHandle(profile?.username || '');
    setEditProfileBio(profile?.bio || '');
    setEditingProfile(true);
    setError('');
  };

  const saveProfileEdit = async () => {
    if (!authUser || !profile || !editProfileName.trim() || !editProfileHandle.trim() || breaksCommunityRules(editProfileName, editProfileBio)) return;
    if (editProfileName.trim().length > 50 || editProfileBio.trim().length > 160) {
      setError('Use up to 50 characters for your name and 160 for your bio.');
      return;
    }
    setBusy(true); setError('');
    try {
      const next = await community.upsertCommunityProfile(supabase, authUser.id, {
        username: editProfileHandle, displayName: editProfileName, bio: editProfileBio,
        avatarUrl: profile.avatar_url,
      });
      setProfile(next);
      setDetails((previous) => previous?.user_id === authUser.id ? next : previous);
      setProfileById((previous) => new Map(previous).set(authUser.id, next));
      setPage({ type: 'profile', id: next.username });
      setEditingProfile(false);
      setNotice('Community profile updated.');
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  // Drafts: saved on this device as she types, so a stray tap, the app going
  // to the background or a failed post never loses it. Closing with words or
  // photos in the composer asks first; the draft is cleared only on Discard
  // or after the post has saved.
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [posted, setPosted] = useState(null); // { id, text } after a post saves
  useEffect(() => { if (!posted) return undefined; const t = window.setTimeout(() => setPosted(null), 8000); return () => window.clearTimeout(t); }, [posted]);
  const resetComposer = () => {
    setBody(''); setStarter(''); setProductId(seedProductId || null); setAnonymous(false); setPhotos([]); setRating(5);
    setPlaylistTitle(''); setPlaylistVisibility('public'); setCoverMode('color'); setCoverText(''); setCoverPhoto(null); setSelectedFriendIds([]); setError(''); setPostTopicId(null);
  };
  const composeDirty = Boolean(!isOnlyStarter(body, starter) || playlistTitle.trim() || photos.length || coverPhoto);
  const draftStoreKey = draftKey('app', authUser?.id || 'guest');
  const { clear: clearStoredDraft } = useComposerDraft({
    key: draftStoreKey,
    enabled: true,
    draft: { kind: compose || 'post', body, productId, rating, anonymous, playlistTitle, friendIds: selectedFriendIds, photos },
    restore: (d) => {
      if (body.trim() || playlistTitle.trim()) return;
      if (seedProductId && d.productId && String(d.productId) !== String(seedProductId)) return;
      setBody(d.body); setPlaylistTitle(d.playlistTitle); setAnonymous(d.anonymous); setSelectedFriendIds(d.friendIds);
      if (d.productId) setProductId(d.productId);
      if (d.rating) setRating(d.rating);
      if (d.photos.length) setPhotos(photosFromDraft(d.photos));
    },
  });
  useEffect(() => {
    if (!confirmDiscard) return;
    screenRef.current?.querySelector('.am-discard .am-primary')?.focus({ preventScroll: true });
  }, [confirmDiscard]);
  // A prompt starter or saved draft: caret goes to the end of what's there.
  useEffect(() => {
    if (!compose || !starter) return undefined;
    const t = window.setTimeout(() => { const el = document.getElementById('am-post-text'); if (el) { const n = el.value.length; el.focus({ preventScroll: true }); el.setSelectionRange(n, n); } }, 60);
    return () => window.clearTimeout(t);
  }, [compose]); // eslint-disable-line react-hooks/exhaustive-deps
  const discardCompose = () => { setConfirmDiscard(false); resetComposer(); clearStoredDraft(); setCompose(null); };
  const requestCloseCompose = () => {
    if (busy) return; // never close while a post is on its way
    if (confirmDiscard) { setConfirmDiscard(false); return; }
    if (composeDirty) { setConfirmDiscard(true); return; }
    discardCompose();
  };
  escapeRef.current = () => {
    if (showRules) { setShowRules(false); return; }
    if (typeSheet) { setTypeSheet(false); return; }
    if (editingPlaylist || editingProfile || reportPost || deletePlaylistTarget || editPost || suggestOpen || collabSheetOpen || likersPost) {
      setEditingPlaylist(false); setEditingProfile(false); setReportPost(null); setDeletePlaylistTarget(null); setEditPost(null); setSuggestOpen(false); setCollabSheetOpen(false); setLikersPost(null);
      return;
    }
    if (compose) requestCloseCompose();
  };

  const submit = async () => {
    if (busy) return;
    if (compose === 'playlist' ? !playlistTitle.trim() : compose !== 'recommend' && isOnlyStarter(body, starter)) return;
    if (compose === 'playlist' ? breaksCommunityRules(playlistTitle) : breaksCommunityRules(body)) return;
    if (compose === 'review' && !productId) { setError('Choose a product to review.'); return; }
    if (compose === 'recommend' && (!productId || !selectedFriendIds.length)) { setError('Choose a product and at least one friend.'); return; }
    if (!authUser && (compose === 'review' || compose === 'playlist' || compose === 'recommend')) { requireAccount(compose === 'review' ? 'reviews' : compose === 'playlist' ? 'playlists' : 'friend recommendations'); return; }
    if (authUser && !profile) { setError('Set up your community profile first.'); return; }
    setBusy(true); setError('');
    const kind = compose;
    // Step 1: save. Only this decides success; on a failure the composer
    // stays open with everything she wrote and an inline error.
    let client = null;
    const saved = await submitDraft({
      key: draftStoreKey,
      save: async () => {
        client = authUser ? supabase : getGuestClient();
        const userId = authUser?.id || await ensureGuestSession();
        if (kind === 'recommend') {
          await community.sendRecommendations(client, userId, productId, selectedFriendIds, body);
          return null;
        }
        if (kind === 'playlist') {
          let uploadedCover;
          try {
            if (coverMode === 'photo' && !coverPhoto) throw new Error('Choose a cover photo first.');
            const coverFile = coverMode === 'photo' ? coverPhoto : await makePlaylistCoverFile(coverText || playlistTitle, coverColor);
            uploadedCover = await uploadCommunityImage(client, coverFile, { folder: 'covers', userId });
            const result = await community.createPlaylist(client, userId, { title: playlistTitle, visibility: playlistVisibility, coverUrl: uploadedCover.url });
            let productAdded = true;
            if (productId) { try { await community.addToPlaylist(client, result.id, productId); } catch { productAdded = false; } }
            return { result, productAdded };
          } catch (error) {
            if (uploadedCover) await deleteCommunityImage(client, uploadedCover.path);
            throw error;
          }
        }
        const product = productsById.get(String(productId));
        const topics = [...new Set([...extractHashtagTopics(body), ...suggestTopicsForProducts(product ? [product] : [])])].slice(0, 5);
        const media = [];
        try {
          for (const photo of photos) media.push(await uploadCommunityImage(client, photo, { folder: 'posts' }));
          return await community.createPost(client, userId, { kind, body, topics, media, isAnonymous: !authUser || anonymous, productId: kind === 'review' ? productId : null, rating: kind === 'review' ? rating : null, taggedProductIds: kind === 'review' || !productId ? [] : [productId], topicId: kind === 'review' ? null : postTopicId });
        } catch (e) {
          await Promise.all(media.map((item) => deleteCommunityImage(client, item.path).catch(() => {})));
          throw e;
        }
      },
    });
    setBusy(false);
    if (!saved.ok) {
      // Errors thrown before the network (a missing cover photo) carry their own words.
      setError(saved.error?.message === 'Choose a cover photo first.' ? saved.error.message : community.friendlyError(saved.error));
      if (proLimitFeature(saved.error) === 'playlists') openProPaywall({ feature: 'playlists' });
      return;
    }
    // Step 2: it's saved. Close, confirm, refresh. Nothing here can turn a
    // saved post into an error.
    setConfirmDiscard(false); resetComposer(); clearStoredDraft(); setCompose(null); setRefresh((v) => v + 1);
    if (kind === 'recommend') { setNotice('Recommendation sent to your friend.'); return; }
    if (kind === 'playlist') {
      const { result, productAdded } = saved.result;
      if (!productAdded) setNotice('Playlist created, but the product could not be added.');
      setTab('playlists');
      try { await openPlaylist(result); } catch { /* saved; the list will show it */ }
      return;
    }
    setPosted({ id: saved.result?.id || null, text: kind === 'question' ? 'Your question is posted.' : kind === 'review' ? 'Your review is posted.' : 'Your post is live.' });
    // Dec 15 (founder: community notifications never asked): after her first post, ask for notifications so she
    // hears when someone replies. MobileApp asks once (PUSH_ASK_EVENT); iOS shows its own prompt.
    try { window.dispatchEvent(new Event(PUSH_ASK_EVENT)); } catch { /* ignore */ }
    screenRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const viewPosted = async () => {
    const id = posted?.id; setPosted(null);
    if (!id) return;
    try { const post = await community.getFeedPost(authUser ? supabase : getGuestClient(), id); if (post) await openPost(post); } catch { /* it's in the feed */ }
  };

  const submitComment = async () => {
    if (!commentBody.trim() || !details?.id || breaksCommunityRules(commentBody)) return;
    setBusy(true); setError('');
    try {
      const client = authUser ? supabase : getGuestClient();
      const userId = authUser?.id || await ensureGuestSession();
      await community.createComment(client, userId, { postId: details.id, parentId: replyTo, body: commentBody, isAnonymous: !authUser || anonymous, productId });
      setComments(await community.listComments(client, details.id)); setCommentBody(''); setReplyTo(null); setProductId(null);
      if (authUser) { try { window.dispatchEvent(new Event(PUSH_ASK_EVENT)); } catch { /* ignore */ } }
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  // Like/Helpful and Save change at once everywhere the post shows and roll
  // back with a note if the server says no (Strava-style instant kudos).
  const patchPost = (id, fn) => {
    const map = (list) => list.map((p) => (p.id === id ? fn(p) : p));
    setPosts(map); setProfilePosts(map);
    setSearchResults((r) => (r ? { ...r, posts: map(r.posts || []) } : r));
    setDetails((d) => (d && d.id === id && page?.type === 'post' ? fn(d) : d));
  };
  const inFlight = useRef(new Set());
  const togglePost = async (post, kind) => {
    if (!authUser) { requireAccount(kind === 'save' ? 'saved posts' : 'reactions'); return; }
    const key = `${kind}:${post.id}`;
    if (inFlight.current.has(key)) return;
    const on = !post[kind === 'save' ? 'viewer_saved' : 'viewer_found_helpful'];
    inFlight.current.add(key);
    patchPost(post.id, (p) => applyToggle(p, kind, on));
    try {
      if (kind === 'save') await community.setSaved(supabase, authUser.id, post.id, on);
      else await community.setHelpful(supabase, authUser.id, { postId: post.id }, on);
      if (kind === 'save') setNotice(on ? 'Saved.' : 'Removed from saved.');
      else setEngageTick((v) => v + 1);
    } catch {
      patchPost(post.id, (p) => applyToggle(p, kind, !on));
      setError(kind === 'save' ? 'Couldn’t save that. Try again.' : 'Couldn’t send that. Try again.');
    } finally { inFlight.current.delete(key); }
  };
  const share = async (post) => {
    const r = await sharePost(post);
    if (r === 'copied') setNotice('Link copied.');
    else if (r === 'failed') setError('Couldn’t copy the link.');
  };

  const confirmDelete = async (deleteTarget) => {
    if (!deleteTarget || busy) return;
    setArmedDelete(null); setPostMenuId(null);
    setBusy(true); setError('');
    try {
      const client = authUser ? supabase : getGuestClient();
      const userId = authUser?.id || await getGuestId();
      if (!client || !userId) throw new Error('Please sign in again to delete this post.');
      await community.deletePost(client, deleteTarget.id, userId);
      setPosts((previous) => previous.filter((post) => post.id !== deleteTarget.id));
      if (page?.type === 'post' && page.id === deleteTarget.id) closePage();
      setProfilePosts((previous) => previous.filter((post) => post.id !== deleteTarget.id));
      setNotice('Post deleted.'); setRefresh((value) => value + 1);
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const startEdit = (post) => {
    setPostMenuId(null); setError('');
    setEditPost(post); setEditBody(post.body || ''); setEditRating(normalizeRating(post.rating));
  };
  const saveEdit = async () => {
    if (!editPost || busy) return;
    const isReview = editPost.kind === 'review';
    if (isReview && !normalizeRating(editRating)) { setError('Pick a star rating.'); return; }
    setBusy(true); setError('');
    try {
      const client = authUser ? supabase : getGuestClient();
      if (!client) throw new Error('Please sign in again to edit this post.');
      const nextBody = editBody.trim();
      const patch = { body: nextBody, ...(isReview ? { rating: normalizeRating(editRating) } : {}) };
      await community.updatePost(client, editPost.id, patch);
      const apply = (p) => (p.id === editPost.id ? { ...p, ...patch, edited_at: new Date().toISOString() } : p);
      setPosts((prev) => prev.map(apply));
      setProfilePosts((prev) => prev.map(apply));
      if (page?.type === 'post' && details?.id === editPost.id) setDetails((d) => apply(d));
      setEditPost(null); setNotice(isReview ? 'Review updated.' : 'Post updated.');
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  const submitReport = async () => {
    if (!reportPost) return;
    setBusy(true); setError('');
    try {
      const client = authUser ? supabase : getGuestClient();
      const userId = authUser?.id || await ensureGuestSession();
      // A reply is reported as a comment (Apple 1.2: every piece of member content can be reported).
      await community.fileReport(client, userId, reportPost.isComment
        ? { targetType: 'comment', postId: reportPost.postId || null, commentId: reportPost.id, reportedUserId: reportPost.author_id || null, reason: reportReason }
        : { targetType: 'post', postId: reportPost.id, reason: reportReason });
      setReportPost(null); setNotice('Report sent. Thank you for helping keep Community safe.');
    } catch (e) { notifyError(e); } finally { setBusy(false); }
  };

  useEffect(() => {
    if (search.trim().length < 2 || !supabase) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const results = await searchCommunityTolerant(community.searchCommunity, supabase, search);
        if (active) setSearchResults(results);
      } catch (e) { if (active) notifyError(e); }
    }, 250);
    return () => { active = false; window.clearTimeout(timer); };
  }, [search, supabase]);

  const popIcon = (e) => { const b = e.currentTarget; b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop'); };
  const renderPost = (post, i = 0) => {
    if (post.author_id && !post.is_mine && blockedIds.includes(post.author_id)) return null;
    const anon = post.is_anonymous || !post.author_id;
    const authorName = anon ? 'Anonymous' : post.author_display_name || post.author_username || 'Community member';
    const kind = POST_KINDS[post.kind] ? post.kind : 'post';
    const helpful = Number(post.helpful_count) || 0;
    const replies = Number(post.comment_count) || 0;
    const media = post.media || [];
    const full = page?.type === 'post' && details?.id === post.id;
    // One card per post (founder Oct 27 01:11): her first sentence is the bold title, the rest is 3 lines in the feed.
    const { title, rest } = splitPostTitle(post.body);
    const topic = postTopic(post);
    // Dec 16 (founder: "make it like 2 lines and a small Read more"): the feed shows two lines of the post.
    const long = !full && rest.length > 80;
    const armed = armedDelete === post.id;
    // One word everywhere (web and app): Helpful, never Like.
    const likeWord = 'Helpful';
    return <article ref={engagement.trackView(post.id)} className={`am-note ay-postcard is-${kind}${full ? ' is-full' : ''}`} style={{ '--i': Math.min(typeof i === 'number' ? i : 0, 6) }} data-vt-target={full ? 'post' : undefined} data-kind={kind} key={post.id}>
      <div className="am-note-head">
        <CommunityAvatar name={authorName} path={!anon ? profileById.get(post.author_id)?.avatar_url : null} anonymous={anon} />
        <div className="am-note-who">
          <span className="am-author-line">{anon || !post.author_username ? <strong>{authorName}</strong> : <button type="button" onClick={() => openProfile(post.author_username)}>{authorName}</button>}<VerifiedBadge title={badgeFor(post.author_id, anon)} compact /></span>
          <small><time dateTime={post.created_at || undefined} title={fullTime(post.created_at)}>{timeLabel(post.created_at)}</time>{post.edited_at ? ' · Edited' : ''}</small>
        </div>
        <div className="am-post-menu-wrap">
          <button type="button" className="am-post-more" aria-label={`More options for ${authorName}'s post`} aria-expanded={postMenuId === post.id} onClick={() => { setArmedDelete(null); setPostMenuId((id) => id === post.id ? null : post.id); }}><CommunityIcon name="more" size={18} /></button>
          {postMenuId === post.id && <div className="am-post-menu">
            {post.is_mine && <button type="button" onClick={() => startEdit(post)}>{post.kind === 'review' ? 'Edit review' : 'Edit post'}</button>}
            <button type="button" onClick={() => { setPostMenuId(null); share(post); }}>Copy link</button>
            {isTeam && <button type="button" onClick={() => { setPostMenuId(null); toggleTeamPick(post); }}>{teamPicks.some((t) => t.post_id === post.id) ? 'Remove team pick' : 'Pick for Community'}</button>}
            {post.is_mine ? <button type="button" className={armed ? 'is-armed' : undefined} disabled={busy} onClick={() => (armed ? confirmDelete(post) : setArmedDelete(post.id))}>{armed ? 'Tap again to delete' : 'Delete post'}</button>
              : <><button type="button" onClick={() => { setPostMenuId(null); setReportPost(post); }}>Report post</button>
                {post.author_id && <button type="button" className={armedBlock === post.id ? 'is-armed' : undefined} onClick={() => (armedBlock === post.id ? blockAuthor(post) : setArmedBlock(post.id))}>{armedBlock === post.id ? 'Tap again to block' : anon ? 'Block this member' : `Block ${authorName}`}</button>}</>}
          </div>}
        </div>
      </div>
      {/* The topic chip, and what kind of post this is (a small Question or Review pill). */}
      {(topic || kind !== 'post') && <div className="ay-postcard__tags">
        {kind === 'question' && <span className="ay-postcard__pill is-question"><TypeIcon kind="question" size={14} />Question</span>}
        {kind === 'review' && <span className="ay-postcard__pill is-review"><TypeIcon kind="review" size={14} />Review</span>}
        {kind === 'review' && normalizeRating(post.rating) > 0 && <span className="ay-postcard__stars"><RatingStars value={post.rating} className="am-post-stars" /></span>}
        {topic && <span className="ay-postcard__topic">{topic.label}</span>}
        {kind === 'review' && post.would_recommend === true && <span className="ay-postcard__status">Would recommend</span>}
        {kind === 'review' && post.would_recommend === false && <span className="ay-postcard__status">Wouldn’t recommend</span>}
        {kind === 'question' && <span className={`ay-postcard__status${replies ? '' : ' is-open'}`}>{replies ? 'Answered' : 'Needs answers'}</span>}
      </div>}
      {title && (full ? <h2 className="ay-postcard__title">{title}</h2> : <h3 className="ay-postcard__title"><button type="button" onClick={() => openPost(post)}>{title}</button></h3>)}
      {rest && (full ? <p className="am-note-body">{rest}</p> : <button type="button" className={`am-note-body${long ? ' is-clamped' : ''}`} onClick={() => openPost(post)}>{rest}</button>)}
      {long && <button type="button" className="am-readmore" onClick={() => openPost(post)}>Read more</button>}
      {media.length > 0 && <div className={`am-polaroids n-${Math.min(media.length, 4)}`}>{media.slice(0, 4).map((photo, k) => <button type="button" key={photo.path} className="am-polaroid" onClick={() => openPost(post)} aria-label={`Open ${authorName}'s post, photo ${k + 1}`}><img src={publicMediaUrl(photo.path)} alt="" loading="lazy" /></button>)}</div>}
      {full && postProductIds(post).length > 0 && <p className="am-modnote">Experiences, not medical advice.</p>}
      {postProductIds(post).slice(0, 1).map((id) => <ProductMention key={id} productId={id} productsById={productsById} quizAnswers={quizAnswers} matchOpts={matchOpts} onOpenProduct={onOpenProduct} onSeeMatch={seeMatch} />)}
      <PostStats post={post} engagement={engagement} variant="app" likeNoun="found this helpful" onOpenLikers={setLikersPost} />
      <div className="am-note-actions">
        <button type="button" className="am-act-like" aria-pressed={Boolean(post.viewer_found_helpful)} aria-label={`${likeWord}${helpful ? `, ${helpful}` : ''}`} onClick={(e) => { if (authUser && !post.viewer_found_helpful) popIcon(e); togglePost(post, 'helpful'); }}><CommunityIcon name="heart" size={18} /><span aria-hidden="true">{likeWord}{helpful ? <b>{helpful}</b> : null}</span></button>
        <button type="button" aria-label={`${kind === 'question' ? 'Answer' : 'Reply'}${replies ? `, ${replies}` : ''}`} onClick={() => openPost(post)}><CommunityIcon name="comment" size={18} /><span aria-hidden="true">{kind === 'question' ? 'Answer' : 'Reply'}{replies ? <b>{replies}</b> : null}</span></button>
        <button type="button" aria-label="Share" onClick={() => share(post)}><CommunityIcon name="share" size={18} /></button>
        <button type="button" className="am-act-save" aria-pressed={Boolean(post.viewer_saved)} aria-label={post.viewer_saved ? 'Saved' : 'Save'} onClick={(e) => { if (authUser && !post.viewer_saved) popIcon(e); togglePost(post, 'save'); }}><CommunityIcon name="bookmark" size={18} /></button>
      </div>
    </article>;
  };

  const feedPosts = posts;
  // The pull quote: only a post the ayna team picked by hand, labelled as theirs.
  const memberQuote = pickTeamQuote([...feedPosts, ...(pickedPost ? [pickedPost] : [])], teamPicks);
  // The quote sits a few notes away from the post it quotes.
  const quotedAt = memberQuote ? feedPosts.findIndex((p) => p.id === memberQuote.post.id) : -1;
  const newPostsCount = useNewPostsCount(supabase, posts, { enabled: tab !== 'playlists' && tab !== 'announcements' && tab !== 'following' && !page && !search, kind: tab === 'question' || tab === 'review' ? tab : null });
  const showNewPosts = () => setRefresh((v) => v + 1);
  const quoteSlot = quotedAt >= 0 && quotedAt <= 5 ? quotedAt + 4 : 2;
  const quoteBlock = () => {
    if (!memberQuote) return null;
    const q = memberQuote.post;
    const anon = q.is_anonymous || !q.author_id;
    const who = anon ? 'A member' : q.author_display_name || q.author_username || 'A member';
    return <figure className="am-quote">
      <span className="am-quote-label">Picked by the ayna team</span>
      <blockquote><button type="button" onClick={() => openPost(q)}><mark>{memberQuote.lead}</mark>{memberQuote.rest ? ` ${memberQuote.rest}` : ''}</button></blockquote>
      <figcaption><strong>{who}</strong><span>{Number(q.helpful_count) || 0} found this helpful</span></figcaption>
    </figure>;
  };

  const renderEmpty = () => {
    const copy = {
      'for-you': ['No posts yet', 'Be the first to post.', 'Write a post', 'post', 'chat', 'pink'],
      following: ['Nothing here yet', 'Your feed gets better when you follow topics and people you care about.', 'Explore', null, 'spark', 'peri'],
      question: ['No questions yet', null, 'Ask', 'question', 'chat', 'butter'],
      review: ['No reviews yet', null, 'Review', 'review', 'spark', 'mint'],
      playlists: ['No playlists yet', 'Collect your favorites.', 'Create', 'playlist', 'bookmark', 'pink'],
    }[tab];
    return <FeedEmpty title={copy[0]} body={copy[1]} actionLabel={copy[2]} onAction={() => copy[3] ? openCompose(copy[3]) : setTab('for-you')} />;
  };

  if (!supabase) return <div className="am-screen"><MobileHeader activeTab="community" onGoBrowse={onGoBrowse} onGoEco={onGoEco} /><EmptyState art="offline" tone="butter" title="Community isn’t loading" body="We couldn’t reach the community. Check your connection and tap Try again." actionLabel="Try again" onAction={() => setRefresh((n) => n + 1)} secondaryLabel="Shop" onSecondary={onGoBrowse} /></div>;
  return <div className="am-screen" ref={screenRef}>
    <MobileHeader activeTab="community" initial={headerInitial} onGoBrowse={onGoBrowse} onGoEco={onGoEco} onGoCommunity={() => {}} onOpenSaved={onOpenSaved} onOpenProfile={onOpenProfile} />
    <div className="am-scroll" data-tour="community">
      {!page && <div className="am-top"><div className="am-title"><h1>Community</h1></div><div className="am-top-actions">{/* One profile entry point (Community critique, Oct 27): the app's own avatar in the top bar. Her community profile is in the Topics sheet. Search is one icon. */}<button type="button" className="am-icon-button" aria-label="Search Community" aria-expanded={searchOpen || Boolean(search)} onClick={() => { if (searchOpen && search) { setSearch(''); setSearchResults(null); } setSearchOpen((v) => !v); }}><CommunityIcon name="search" /></button>{/* Founder, Nov 11 (less repetitive): one bell, in the app header; replies are in it. */}<button type="button" className="am-post-btn" data-tour="community-compose" onClick={() => setTypeSheet(true)}><CommunityIcon name="plus" size={18} />Post</button></div></div>}
      {error && <p className="am-error" role="alert">{error}</p>}{notice && <p className="am-notice" role="status">{notice}</p>}{posted && <p className="am-notice am-posted" role="status">{posted.text}{posted.id && <button type="button" className="am-posted-view" onClick={viewPosted}>View post</button>}</p>}
      {page ? <div className="am-subpage" key={`${page.type}-${page.id || 'current'}`}>
        <div className="am-subpage-header"><button type="button" className="am-back" onClick={closePage} aria-label="Back to Community"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg></button><span className="am-subpage-title">{({ playlist: 'Playlist', profile: 'Profile', notifications: 'Updates', post: 'Post', friends: 'Friends', topic: 'Topic', topics: 'Topics by members' })[page.type] || 'Community'}</span></div>
        {!details && <p className="am-empty" role="status">Loading…</p>}
        {page.type === 'post' && details && <>{renderPost(details)}<h2 className="am-section">Replies</h2>{comments.map((c) => <div className="am-comment" key={c.id}><div className="am-meta"><div className="am-author"><CommunityAvatar name={c.author_display_name || c.author_username} path={!c.is_anonymous && c.author_id ? profileById.get(c.author_id)?.avatar_url : null} anonymous={c.is_anonymous || !c.author_id} /><span>{c.is_anonymous || !c.author_id ? 'Anonymous' : c.author_display_name || c.author_username}</span><VerifiedBadge title={badgeFor(c.author_id, c.is_anonymous)} compact /></div><span>{timeLabel(c.created_at)}</span></div><p>{c.body}</p>{c.product_id && <ProductMention productId={c.product_id} productsById={productsById} quizAnswers={quizAnswers} matchOpts={matchOpts} onOpenProduct={onOpenProduct} onSeeMatch={seeMatch} />}<span className="am-comment-acts"><button type="button" onClick={() => setReplyTo(c.id)}>Reply</button>{authUser?.id && c.author_id === authUser.id ? <button type="button" className="am-comment-del" onClick={() => removeComment(c)} aria-label="Delete your reply">Delete</button> : <button type="button" className="am-comment-del" onClick={() => { setReportReason('harassment'); setReportPost({ id: c.id, isComment: true, postId: details?.id || null, author_id: c.author_id || null }); }} aria-label="Report this reply">Report</button>}</span></div>)}<div className="am-compose-inline">{replyTo && <button type="button" onClick={() => setReplyTo(null)}>Replying · cancel</button>}<RuleField value={commentBody} maxLength={COMMENT_MAX} onChange={(e) => setCommentBody(e.target.value)} placeholder="Add to the conversation" aria-label="Your reply" onShowRules={openRules} /><CharRing length={commentBody.length} max={COMMENT_MAX} className="ay-ring am-ring" /><ProductPicker products={products} value={productId} onChange={setProductId} />{authUser && <label className="am-anon"><input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />Reply anonymously</label>}<button type="button" className="am-primary" disabled={busy || !commentBody.trim() || breaksCommunityRules(commentBody)} onClick={submitComment}>Post reply</button></div></>}
        {page.type === 'topic' && <TopicPage variant="app" supabase={supabase} user={authUser} topicId={page.id} refreshKey={refresh} renderPost={(p, i) => renderPost(p, i)}
          onCompose={(t) => { setPostTopicId(t.id); openCompose('post'); }} onRequireAuth={requireAccount} onShowRules={openRules}
          onDeleted={() => openTopics()} onTopicsChanged={userTopics.reload} toast={setNotice} />}
        {page.type === 'topics' && <TopicDirectory variant="app" supabase={supabase} user={authUser} refreshKey={refresh} onOpen={(t) => openTopic(t)} onCreate={() => setStartTopic(true)}
          onSuggest={openSuggestTopic} onRequireAuth={requireAccount} onTopicsChanged={userTopics.reload} />}
        {page.type === 'playlist' && details && <section className="am-playlist-detail">
          <div className="am-playlist-detail-hero">{details.cover_url ? <img className="am-cover-detail" src={publicMediaUrl(details.cover_url)} alt="Playlist cover" /> : <span className="am-mosaic" aria-hidden="true">{[0, 1, 2, 3].map((slot) => { const product = productsById.get(String(items[slot]?.product_id)); return <span key={slot} className={`am-mosaic-tile is-${slot}`}>{product && <ProductImage product={product} src={product.image || product.imageUrl || product.images?.[0]} alt="" allowBrandLogo={product.type === 'digital'} style={{ objectFit: 'contain' }} />}</span>; })}</span>}<div className="am-playlist-detail-copy"><small>{details.item_count ?? items.length} {(details.item_count ?? items.length) === 1 ? 'pick' : 'picks'}{collab.rows.length > 0 && <span className="am-collab-label">Collaborative</span>}</small><h2 className="am-detail-title">{details.title}</h2>{details.description && <p className="am-detail-copy">{details.description}</p>}</div></div>
          {authUser?.id === details.owner_id && <div className="am-playlist-owner-actions">
            <button type="button" className="am-secondary" onClick={startPlaylistEdit}>Edit</button>
            <button type="button" className="am-secondary" onClick={() => setDeletePlaylistTarget(details)}>Delete</button>
          </div>}
          {collab.available && (isPlaylistOwner || collab.rows.length > 0) && <div className="am-collab">
            <div className="am-collab-copy">
              <span className="am-collab-title">Collaborators</span>
              <span className="am-collab-avatars" aria-hidden="true">{[details.owner_id, ...collab.rows.map((r) => r.user_id)].slice(0, 5).map((id) => { const who = profileById.get(id); return <CommunityAvatar key={id} name={who?.display_name || who?.username || 'Member'} path={who?.avatar_url} />; })}</span>
              <small>{collab.rows.length ? `${[details.owner_id, ...collab.rows.map((r) => r.user_id)].map((id) => profileById.get(id)?.display_name || profileById.get(id)?.username).filter(Boolean).slice(0, 3).join(', ')}${collab.rows.length + 1 > 3 ? ` and ${collab.rows.length + 1 - 3} more` : ''}` : 'Invite friends to add products with you.'}</small>
            </div>
            {isPlaylistOwner ? <button type="button" className="am-secondary" onClick={() => { setCollabSheetOpen(true); setError(''); }}>{collab.rows.length ? 'Manage' : 'Add a friend'}</button>
              : canEditItems ? <button type="button" className="am-secondary" disabled={busy} onClick={() => removeCollaborator(authUser.id)}>Leave</button> : null}
          </div>}
          <div className="am-playlist-section-heading"><span>Products</span><strong>{details.item_count ?? items.length}</strong></div>
          {items.map((item) => { const by = collab.rows.length && item.added_by ? profileById.get(item.added_by) : null; return <div className="am-playlist-item" key={item.product_id}>
            <ProductMention productId={item.product_id} productsById={productsById} quizAnswers={quizAnswers} matchOpts={matchOpts} onOpenProduct={onOpenProduct} onSeeMatch={seeMatch} />
            {by && <small className="am-item-by">Added by {item.added_by === authUser?.id ? 'you' : by.display_name || `@${by.username}`}</small>}
            {canEditItems && <button type="button" disabled={busy} onClick={() => removePlaylistProduct(item.product_id)}>Remove</button>}
          </div>; })}
          {items.length === 0 && !error && <p className="am-empty">No products added yet.</p>}
          {canEditItems && <div className="am-card am-playlist-add">
            <h3>Add a product</h3><ProductPicker products={products.filter((item) => !items.some((saved) => String(saved.product_id) === String(item.id)))} value={productId} onChange={setProductId} />
            <button type="button" className="am-primary" disabled={busy || !productId} onClick={addPlaylistProduct}>Add to playlist</button>
          </div>}
        </section>}
        {page.type === 'profile' && details && <section className="am-profile-detail"><div className="am-profile-hero"><CommunityAvatar name={details.display_name} path={details.avatar_url} /><div><h2 className="am-detail-title">{details.display_name}</h2><p className="am-detail-copy am-handle-line">@{details.username}<VerifiedBadge title={badgeFor(details.user_id)} /></p></div></div>{details.bio && <p className="am-profile-bio">{details.bio}</p>}{authUser?.id === details.user_id && <div className="am-profile-owner"><button type="button" className="am-secondary" onClick={startProfileEdit}>Edit profile</button><button type="button" className="am-secondary" onClick={openFriends}>Friends</button>{blockedIds.length > 0 && <button type="button" className="am-secondary" onClick={() => setShowBlocked((v) => !v)} aria-expanded={showBlocked}>Blocked ({blockedIds.length})</button>}<label className="am-avatar-upload"><span>Change photo</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/gif" disabled={busy} onChange={(event) => { const file = event.target.files?.[0]; if (file) uploadAvatar(file); event.target.value = ''; }} /></label></div>}{authUser?.id === details.user_id && showBlocked && blockedIds.length > 0 && <ul className="am-blocked" aria-label="People you blocked">{blockedIds.map((id) => <li key={id}><span>{profileById.get(id)?.display_name || profileById.get(id)?.username || 'Someone you blocked'}</span><button type="button" className="am-secondary" onClick={() => unblock(id)}>Unblock</button></li>)}</ul>}{authUser && details.user_id !== authUser.id && blockedIds.includes(details.user_id) && <div className="am-profile-actions"><button type="button" className="am-secondary" onClick={() => unblock(details.user_id)}>Unblock</button></div>}{authUser && details.user_id !== authUser.id && !blockedIds.includes(details.user_id) && <div className="am-profile-actions"><button type="button" className="am-primary" onClick={async () => { try { const on = !followingIds.includes(details.user_id); await community.setFollowing(supabase, authUser.id, details.user_id, on); setFollowingIds((ids) => on ? [...ids, details.user_id] : ids.filter((id) => id !== details.user_id)); } catch (e) { notifyError(e); } }}>{followingIds.includes(details.user_id) ? 'Following' : 'Follow'}</button><button type="button" className="am-secondary" onClick={async () => { try { const state = community.friendshipState(friendships, authUser.id, details.user_id); if (state.state === 'none') await community.sendFriendRequest(supabase, authUser.id, details.user_id); else if (state.state === 'incoming') await community.acceptFriendRequest(supabase, state.row.id); else return; setRefresh((v) => v + 1); } catch (e) { notifyError(e); } }}>{({ none: 'Add friend', incoming: 'Accept request', requested: 'Requested', friends: 'Friends' })[community.friendshipState(friendships, authUser.id, details.user_id).state]}</button></div>}<div className="am-profile-content"><div className="am-playlist-section-heading"><span>Playlists</span><strong>{profilePlaylists.length}</strong></div>{profilePlaylists.length ? <div className="am-profile-playlists">{profilePlaylists.map((list) => <button type="button" key={list.id} onClick={() => openPlaylist(list)}><span className="am-profile-playlist-cover">{list.cover_url ? <img src={publicMediaUrl(list.cover_url)} alt="" /> : 'ayna'}</span><span><strong>{list.title}</strong><small>{list.item_count || 0} {(list.item_count || 0) === 1 ? 'product' : 'products'}</small></span><span aria-hidden="true">→</span></button>)}</div> : <p className="am-profile-empty">No playlists shared yet.</p>}<div className="am-playlist-section-heading"><span>Posts</span><strong>{profilePosts.length}</strong></div>{profilePosts.length ? profilePosts.map(renderPost) : <p className="am-profile-empty">No posts shared yet.</p>}</div></section>}
        {page.type === 'friends' && authUser && (() => {
          const others = (rows, status, mine) => rows.filter((r) => r.status === status && (mine === null || (r.requester_id === authUser.id) === mine));
          const incoming = others(friendships, 'pending', false);
          const sent = others(friendships, 'pending', true);
          const friendsRows = others(friendships, 'accepted', null);
          const who = (r) => friendshipProfiles.get(r.requester_id === authUser.id ? r.addressee_id : r.requester_id);
          const row = (r, actions) => { const p = who(r); return <div className="am-friend-row" key={r.id}>
            <button type="button" className="am-friend-open" disabled={!p} onClick={() => p && openProfile(p.username)}><CommunityAvatar name={p?.display_name || 'Member'} path={p?.avatar_url} /><span><strong>{p?.display_name || 'Community member'}</strong>{p?.username && <small>@{p.username}</small>}</span></button>
            {actions}
          </div>; };
          return <section className="am-friends-page">
            <h2 className="am-detail-title">Friends</h2>
            <p className="am-detail-copy">Friends are mutual: you both say yes. Friends can open playlists you share with Friends, and you can add them as collaborators.</p>
            <form className="am-friend-add" onSubmit={(e) => { e.preventDefault(); addFriendByHandle(); }}>
              <label className="am-field-label" htmlFor="am-friend-handle">Add a friend by username</label>
              <div className="am-friend-add-row"><span aria-hidden="true">@</span><input id="am-friend-handle" value={friendHandle.replace(/^@+/, '')} onChange={(e) => setFriendHandle(e.target.value)} placeholder="username" autoCapitalize="none" autoCorrect="off" spellCheck="false" maxLength={25} /><button type="submit" className="am-primary" disabled={busy || friendHandle.trim().replace(/^@+/, '').length < 3}>Send request</button></div>
            </form>
            {/* Dec 14 (founder: "can friends find each other by phone... easily invite contacts"): find friends
                already on ayna from your contacts (iPhone), or invite anyone with your link. */}
            <div className="am-friend-find">
              {canPickContact() && <button type="button" className="am-primary" onClick={() => setInviteMode('find')}>Find friends in my contacts</button>}
              <button type="button" className="am-secondary" onClick={() => setInviteMode('invite')}>Invite friends to ayna</button>
            </div>
            {incoming.length > 0 && <><h3 className="am-friends-heading">Requests <span>{incoming.length}</span></h3>{incoming.map((r) => row(r, <span className="am-friend-actions"><button type="button" className="am-primary" disabled={busy} onClick={() => answerFriendRequest(r, true)}>Accept</button><button type="button" className="am-secondary" disabled={busy} onClick={() => answerFriendRequest(r, false)}>Decline</button></span>))}</>}
            <h3 className="am-friends-heading">Your friends <span>{friendsRows.length}</span></h3>
            {/* Nov 16 (founder): unfriend, with a one-tap "Sure?" so it's never by accident. Either friend can end it. */}
            {friendsRows.length ? friendsRows.map((r) => row(r, unfriendAsk === r.id
              ? <span className="am-friend-actions"><button type="button" className="am-primary" disabled={busy} onClick={async () => { setUnfriendAsk(null); await answerFriendRequest(r, false); setNotice('Removed from your friends.'); }}>Unfriend</button><button type="button" className="am-secondary" disabled={busy} onClick={() => setUnfriendAsk(null)}>Keep</button></span>
              : <button type="button" className="am-secondary" disabled={busy} onClick={() => setUnfriendAsk(r.id)} aria-label={`Unfriend ${who(r)?.display_name || 'this member'}`}>Friends ✓</button>)) : <p className="am-collab-empty">No friends yet. Add someone by their @username, or from their profile.</p>}
            {sent.length > 0 && <><h3 className="am-friends-heading">Sent <span>{sent.length}</span></h3>{sent.map((r) => row(r, <button type="button" className="am-secondary" disabled={busy} onClick={() => answerFriendRequest(r, false)}>Cancel</button>))}</>}
          </section>;
        })()}
        {inviteMode === 'find' && authUser && <FindFriendsSheet userId={authUser.id} inviteUrl={inviteLinkFor(authUser.id)} onClose={() => { setInviteMode(null); setRefresh((v) => v + 1); }} />}
        {inviteMode === 'invite' && authUser && <InviteSheet url={inviteLinkFor(authUser.id)} userId={authUser.id} onClose={() => setInviteMode(null)} />}
        {page.type === 'notifications' && authUser && <FriendRecs supabase={supabase} userId={authUser.id} productsById={productsById} onOpenProduct={onOpenProduct} />}
        {/* Nov 16 (founder): each update says who, and has the next step right there: accept a friend request,
            follow back, or open the post. */}
        {page.type === 'notifications' && Array.isArray(details) && details.map((n) => {
          const who = n.actor?.display_name || (n.actor?.username ? `@${n.actor.username}` : 'Someone');
          const text = ({
            follow: `${who} followed you.`, friend_request: `${who} sent you a friend request.`, friend_accepted: `${who} accepted your friend request.`,
            comment: `${who} replied to your post.`, reply: `${who} replied to you.`, helpful: `${who} found your post helpful.`,
            playlist_saved: `${who} saved your playlist.`, recommendation: `${who} recommended a product to you.`,
          })[n.type] || n.message || n.body || `${who}: ${String(n.type || 'new activity').replace(/_/g, ' ')}`;
          const fs = n.actor_id ? community.friendshipState(friendships, authUser.id, n.actor_id) : null;
          const openWho = n.actor?.username ? () => openProfile(n.actor.username) : null;
          const openIt = n.post_id ? async () => { try { const post = await community.getFeedPost(supabase, n.post_id); if (post) openPost(post); else setNotice('That post was removed.'); } catch (e) { notifyError(e); } } : null;
          return (
            <div className="am-card am-note" key={n.id}>
              <p>{openWho ? <button type="button" className="am-note__who" onClick={openWho}>{text}</button> : text}</p>
              <small>{timeLabel(n.created_at)}</small>
              <span className="am-note__acts">
                {n.type === 'friend_request' && fs?.state === 'incoming' && <>
                  <button type="button" className="am-primary" disabled={busy} onClick={() => answerFriendRequest(fs.row, true)}>Accept</button>
                  <button type="button" className="am-secondary" disabled={busy} onClick={() => answerFriendRequest(fs.row, false)}>Decline</button>
                </>}
                {n.type === 'friend_request' && fs?.state === 'friends' && <span className="am-note__done">You're friends</span>}
                {n.type === 'follow' && n.actor_id && !followingIds.includes(n.actor_id) && <button type="button" className="am-primary" disabled={busy} onClick={async () => { try { await community.setFollowing(supabase, authUser.id, n.actor_id, true); setFollowingIds((ids) => [...new Set([...ids, n.actor_id])]); setNotice(`Following ${who}.`); } catch (e) { notifyError(e); } }}>Follow back</button>}
                {openIt && <button type="button" className="am-secondary" onClick={openIt}>See post</button>}
              </span>
            </div>
          );
        })}
        {/* Nov 2 audit: an empty Updates page was blank. */}
        {page.type === 'notifications' && details == null && <p className="am-collab-empty" aria-busy="true">Loading updates…</p>}
        {page.type === 'notifications' && Array.isArray(details) && details.length === 0 && <p className="am-collab-empty">No likes, replies or follows yet. They show up here.</p>}
        {page.type === 'profile' && details && !authUser && <div className="am-profile-actions"><button type="button" className="am-primary" onClick={() => requireAccount('following people')}>Follow</button><button type="button" className="am-secondary" onClick={() => requireAccount('friends')}>Add friend</button></div>}
      </div> : <>
        {authUser && !profile && profileState === 'ready' && <div className="am-card am-profile-setup"><strong>Join Community</strong><p>Health answers stay private.</p><div className="am-profile-setup-fields"><RuleField as="input" aria-label="Display name" value={profileName} maxLength={50} onChange={(e) => setProfileName(e.target.value)} placeholder="Display name" onShowRules={openRules} /><RuleField as="input" aria-label="Username" value={profileHandle} maxLength={30} onChange={(e) => setProfileHandle(e.target.value)} placeholder="Username" onShowRules={openRules} /></div><button type="button" disabled={busy || !profileName.trim() || !profileHandle.trim() || breaksCommunityRules(profileName, profileHandle)} onClick={saveProfile}>Create profile</button></div>}
        {(searchOpen || search) && <div className="am-search"><CommunityIcon name="search" size={19} /><input autoFocus={searchOpen && !search} value={search} onChange={(e) => { setSearch(e.target.value); setSearchResults(null); }} placeholder="Search people, posts, playlists" aria-label="Search community" />{search && <button type="button" aria-label="Clear search" onClick={() => { setSearch(''); setSearchResults(null); }}>×</button>}</div>}
        {/* Dec 15 (founder, Frenzy-style): in search, Invite a friend opens her contacts: Follow anyone already on ayna, Invite everyone else with a ready-made message. */}
        {(searchOpen || search) && authUser && inviteLinkFor(authUser.id) && <button type="button" className="am-invite-row" onClick={() => setInviteMode(canPickContact() ? 'find' : 'invite')}><span className="am-invite-row__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.2" /><path d="M3.5 19c.6-3.1 2.8-5 5.5-5s4.9 1.9 5.5 5" /><path d="M18 8v6M15 11h6" /></svg></span><span className="am-invite-row__txt"><b>Invite a friend</b><small>{canPickContact() ? 'Find people from your contacts' : 'Share your invite link'}</small></span><span aria-hidden="true">›</span></button>}
        {!page && inviteMode === 'find' && authUser && <FindFriendsSheet userId={authUser.id} inviteUrl={inviteLinkFor(authUser.id)} onClose={() => { setInviteMode(null); setRefresh((v) => v + 1); }} />}
        {!page && inviteMode === 'invite' && authUser && <InviteSheet url={inviteLinkFor(authUser.id)} userId={authUser.id} onClose={() => setInviteMode(null)} />}
        {search ? <div className="am-search-results">{search.trim().length < 2 ? <p className="am-search-message">Type at least two letters to search Community.</p> : !searchResults ? <p className="am-search-message">Searching Community…</p> : <>
          {searchResults.people.length > 0 && <section><h2>People</h2>{searchResults.people.map((p) => <button type="button" className="am-list-row" key={p.user_id} onClick={() => openProfile(p.username)}><CommunityAvatar name={p.display_name} path={p.avatar_url} /><span>{p.display_name}<small>@{p.username}</small></span></button>)}</section>}
          {searchResults.posts.length > 0 && <section><h2>Posts</h2>{searchResults.posts.map(renderPost)}</section>}
          {searchResults.playlists.length > 0 && <section><h2>Playlists</h2>{searchResults.playlists.map((p) => <button type="button" className="am-list-row" key={p.id} onClick={() => openPlaylist(p)}><span className="am-cover">{p.cover_url ? <img src={publicMediaUrl(p.cover_url)} alt="" /> : 'ayna'}</span><span>{p.title}<small>{p.item_count || 0} {(p.item_count || 0) === 1 ? 'product' : 'products'}</small></span></button>)}</section>}
          {!searchResults.people.length && !searchResults.posts.length && !searchResults.playlists.length && <EmptyState compact art="search" tone="mint" title="No results" body="Try a name, topic, or playlist." />}
        </>}</div> : <>
          {/* Five feeds in one pill bar that never scrolls, then one Topics button (Community audit, issue 6). */}
          <div className="am-segs" data-tour="community-tabs" role="tablist" aria-label="Community sections">{NAV_TABS.map(([key, label]) => <button type="button" role="tab" aria-selected={tab === key} key={key} className={`am-seg${tab === key ? ' is-active' : ''}`} onClick={() => key === 'following' && !authUser ? requireAccount('your following feed') : setTab(key)}>{label}</button>)}</div>
          {/* Uniqueness pass: topics as colour blocks on the feeds that filter by topic; the Topics sheet stays one tap away. */}
          {tab === 'playlists' ? null : topicsTab ? <TopicBands className="is-onerow" followed={followedTopics} scope={topicScope} onScope={setTopicScope} onEdit={() => setTopicSheetOpen(true)} editLabel="All topics" max={4} suggest={['periods', 'cramps', 'pcos']} onFollow={toggleTopic} /> : <button type="button" className="am-topics-btn" aria-haspopup="dialog" onClick={() => setTopicSheetOpen(true)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" /></svg>Topics{topicsTab && topicScope !== 'all' ? <span className="am-topics-btn__on">{topicScope === 'mine' ? 'Mine' : topicLabel(topicScope)}</span> : null}{tab === 'announcements' && <span className="am-topics-btn__on">Announcements</span>}</button>}
          {topicsTab && scopedTopics && !feedOffline && posts.length === 0 && !loading && <FeedEmpty title={topicScope === 'mine' ? 'Nothing in your topics yet' : `No ${topicLabel(topicScope)} posts yet`} body="New posts tagged with these topics show up here." actionLabel="See all posts" onAction={() => setTopicScope('all')} />}
          {tab === 'announcements' && <Announcements supabase={supabase} user={authUser} products={products} productsById={productsById} articles={articles} teamBadges={teamBadges} variant="app" onOpenProduct={onOpenProduct} onOpenPlaylist={openPlaylistById} onOpenArticle={onOpenArticle} onOpenProfile={openProfile} onRequireAuth={requireAccount} onShowRules={openRules} />}
          {feedOffline && <div className="am-community-empty-slot"><EmptyState art="offline" tone="butter" title="Community needs a connection" body="Posts load again when you’re back online." actionLabel="Try again" onAction={() => setRefresh((n) => n + 1)} /></div>}
          {tab === 'for-you' && !feedOffline && !scopedTopics && posts.length === 0 && !loading && <FeedEmpty title="No posts yet" body="Be the first to post: a question, a tip or what works for you." actionLabel="Write a post" onAction={() => openCompose('post')} />}
          {tab === 'playlists' ? <>{/* Nov 16 (founder: "very disorganized"): one row, Community · Friends · Mine, and New. No extra heading or Topics row. */}<div className="am-pl-bar"><div className="am-playlist-switch"><button type="button" aria-pressed={playlistSection === 'recent'} onClick={() => setPlaylistSection('recent')}>Community</button><button type="button" aria-pressed={playlistSection === 'friends'} onClick={() => authUser ? setPlaylistSection('friends') : requireAccount('friends-only playlists')}>Friends</button><button type="button" aria-pressed={playlistSection === 'mine'} onClick={() => authUser ? setPlaylistSection('mine') : requireAccount('your playlists')}>Mine</button></div><button type="button" className="am-pl-new" onClick={() => openCompose('playlist')}>+ New</button></div><ul className="am-playlist-rows">{playlists.map((p) => <li key={p.id}><button type="button" className="am-playlist-row" onClick={() => openPlaylist(p)}><PlaylistThumb playlist={p} productsById={productsById} /><span className="am-playlist-row-copy"><strong>{p.title}</strong><small>{p.item_count || 0} {(p.item_count || 0) === 1 ? 'product' : 'products'} · by {p.owner_display_name || 'ayna community'}{p.collaborator_count > 0 || p.is_collaborator ? ' · Collaborative' : ''}</small></span><span className="am-playlist-row-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></span></button></li>)}</ul>{!loading && playlists.length === 0 && renderEmpty()}</> : <>{newPostsCount > 0 && !loading ? <button type="button" className="am-new-posts" onClick={showNewPosts}>{newPostsCount === 1 ? '1 new post' : `${newPostsCount > 20 ? '20+' : newPostsCount} new posts`}</button> : null}{loading && posts.length === 0 ? <div className="am-skel-list" aria-busy="true" aria-label="Loading posts">{[0, 1, 2].map((k) => <div key={k} className="am-skel" style={{ '--i': k }} aria-hidden="true"><span className="am-skel-dot" /><span className="am-skel-line" /><span className="am-skel-line is-mid" /></div>)}</div> : posts.map((p, i) => <div key={p.id} className="am-note-slot">{renderPost(p, i)}{i === quoteSlot && tab === 'for-you' && quoteBlock()}</div>)}{!loading && !feedOffline && posts.length === 0 && tab !== 'for-you' && tab !== 'announcements' && !(topicsTab && scopedTopics) && renderEmpty()}{cursor && <button type="button" className="am-more" disabled={loading} onClick={loadMore}>Show more posts</button>}</>}
          {loading && tab === 'playlists' && <p className="am-empty">Loading…</p>}
          <button type="button" className="am-rules-foot" onClick={openRules}>Community rules</button>
        </>}
      </>}
    </div>
    {editingPlaylist && <SheetLayer {...backdropTap(() => setEditingPlaylist(false))}><div className="am-sheet am-compose-sheet" role="dialog" aria-modal="true" aria-label="Edit playlist" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2>Edit playlist</h2><button type="button" aria-label="Close" onClick={() => setEditingPlaylist(false)}>×</button></div>
      <label className="am-field-label" htmlFor="am-edit-playlist-title">Playlist name</label><RuleField as="input" id="am-edit-playlist-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} onShowRules={openRules} />
      <label className="am-field-label" htmlFor="am-edit-playlist-description">Description</label><RuleField id="am-edit-playlist-description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="What is this collection for?" onShowRules={openRules} />
      <PlaylistAudiencePicker id="am-edit-playlist-visibility" value={editVisibility} onChange={setEditVisibility} />
      <PlaylistCoverPicker title={editTitle} mode={editCoverMode} onMode={setEditCoverMode} color={editCoverColor} onColor={setEditCoverColor} text={editCoverText} onText={setEditCoverText} photo={editCoverPhoto} onPhoto={setEditCoverPhoto} existingCoverUrl={publicMediaUrl(details?.cover_url)} />
      <button type="button" className="am-primary" disabled={busy || !editTitle.trim() || breaksCommunityRules(editTitle, editDescription)} onClick={savePlaylist}>{busy ? 'Saving…' : 'Save changes'}</button>
    </div></SheetLayer>}
    {editingProfile && <SheetLayer {...backdropTap(() => setEditingProfile(false))}><div className="am-sheet am-compose-sheet" role="dialog" aria-modal="true" aria-label="Edit community profile" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2>Edit profile</h2><button type="button" aria-label="Close" onClick={() => setEditingProfile(false)}>×</button></div>
      <p className="am-detail-copy">This is your public Community profile. Your health answers stay private.</p>
      <label className="am-field-label" htmlFor="am-profile-display-name">Display name</label>
      <RuleField as="input" id="am-profile-display-name" value={editProfileName} maxLength={50} onChange={(event) => setEditProfileName(event.target.value)} onShowRules={openRules} />
      <label className="am-field-label" htmlFor="am-profile-username">Username</label>
      <input id="am-profile-username" value={editProfileHandle} maxLength={24} autoCapitalize="none" onChange={(event) => setEditProfileHandle(event.target.value.toLowerCase())} />
      <small className="am-profile-help">You can change your username once every 30 days.</small>
      <label className="am-field-label" htmlFor="am-profile-bio">Bio</label>
      <RuleField id="am-profile-bio" value={editProfileBio} maxLength={BIO_MAX} onChange={(event) => setEditProfileBio(event.target.value)} placeholder="A little about you" onShowRules={openRules} />
      <CharRing length={editProfileBio.length} max={BIO_MAX} className="ay-ring am-ring" />
      <small className="am-profile-help">{editProfileBio.length}/160</small>
      {error && <p className="am-error" role="alert">{error}</p>}
      <button type="button" className="am-primary" disabled={busy || !editProfileName.trim() || !editProfileHandle.trim() || breaksCommunityRules(editProfileName, editProfileBio)} onClick={saveProfileEdit}>{busy ? 'Saving…' : 'Save profile'}</button>
    </div></SheetLayer>}
    {deletePlaylistTarget && <SheetLayer {...backdropTap(() => setDeletePlaylistTarget(null))}><div className="am-sheet" role="dialog" aria-modal="true" aria-label="Delete playlist" onClick={(e) => e.stopPropagation()}><div className="am-sheet-head"><h2>Delete playlist?</h2><button type="button" aria-label="Close" onClick={() => setDeletePlaylistTarget(null)}>×</button></div><p className="am-detail-copy">This removes the playlist and its product list. This cannot be undone.</p><button type="button" className="am-primary" disabled={busy} onClick={confirmDeletePlaylist}>{busy ? 'Deleting…' : 'Delete playlist'}</button><button type="button" className="am-secondary" onClick={() => setDeletePlaylistTarget(null)}>Cancel</button></div></SheetLayer>}
    {likersPost && <SheetLayer {...backdropTap(() => setLikersPost(null))}><div className="am-sheet am-likers-sheet" role="dialog" aria-modal="true" aria-labelledby="am-likers-title" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2 id="am-likers-title">Found this helpful</h2><button type="button" aria-label="Close" onClick={() => setLikersPost(null)}>×</button></div>
      <LikersList supabase={supabase} post={likersPost} user={authUser} friendships={friendships} refreshKey={refresh} variant="app"
        onRequireAuth={(f) => { setLikersPost(null); requireAccount(f); }}
        onOpenProfile={(handle) => { setLikersPost(null); openProfile(handle); }}
        onAddFriend={async (l) => { try { await community.sendFriendRequest(supabase, authUser.id, l.userId); setRefresh((v) => v + 1); } catch (e) { notifyError(e); throw e; } }}
        onAcceptFriend={async (l) => { const fs = community.friendshipState(friendships, authUser.id, l.userId); if (!fs.row) return; try { await community.acceptFriendRequest(supabase, fs.row.id); setRefresh((v) => v + 1); } catch (e) { notifyError(e); throw e; } }} />
      <p className="ay-likers-note">Who viewed a post is never shown.</p>
    </div></SheetLayer>}
    {topicSheetOpen && <TopicSheet followed={followedTopics} onToggle={toggleTopic} onClose={closeTopicSheet} onSuggest={openSuggestTopic}
      scope={topicsTab ? topicScope : null} onScope={topicsTab ? (k) => { setTopicScope(k); setTopicSheetOpen(false); } : null}
      onMembers={userTopics.available ? () => { setTopicSheetOpen(false); openTopics(); } : null}
      onAnnouncements={() => { setTopicSheetOpen(false); setTab('announcements'); }}
      onProfile={authUser ? () => { setTopicSheetOpen(false); if (profile) openProfile(profile.username); else setNotice('Create your community profile below.'); } : null} />}
    {typeSheet && <SheetLayer {...backdropTap(() => setTypeSheet(false))}><div className="am-sheet am-types-sheet" role="dialog" aria-modal="true" aria-labelledby="am-types-title" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2 id="am-types-title">Share with the community</h2><button type="button" aria-label="Close" onClick={() => setTypeSheet(false)}>×</button></div>
      <ul className="am-types">{POST_TYPES.map(([k, l, hint]) => <li key={k}><button type="button" className="am-type" onClick={() => { setTypeSheet(false); openCompose(k); }}><span className="am-type-icon"><TypeIcon kind={k} size={20} /></span><span><strong>{l}</strong><small>{hint}</small></span></button></li>)}</ul>
      <p className="am-field-label">Or start with</p>
      <div className="am-starters">{PROMPTS.filter((pr) => pr.starter).map((pr) => <button type="button" key={pr.key} onClick={() => { setTypeSheet(false); openCompose(pr.kind, pr); }}>{pr.title}</button>)}</div>
    </div></SheetLayer>}
    {suggestOpen && <SuggestTopicSheet onClose={() => setSuggestOpen(false)} onShowRules={openRules} onSent={() => { setSuggestOpen(false); setNotice('Thanks. The team reads every suggestion.'); }} />}
    {collabSheetOpen && details && page?.type === 'playlist' && <SheetLayer {...backdropTap(() => setCollabSheetOpen(false))}><div className="am-sheet am-compose-sheet am-collab-sheet" role="dialog" aria-modal="true" aria-labelledby="am-collab-title" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2 id="am-collab-title">Collaborators</h2><button type="button" aria-label="Close" onClick={() => setCollabSheetOpen(false)}>×</button></div>
      <p className="am-detail-copy">Collaborators can add and remove products. Only you can change the name, cover and who can see it.</p>
      {collab.rows.length > 0 && <div className="am-collab-list">{collab.rows.map((r) => { const p = profileById.get(r.user_id); return <div className="am-friend-row" key={r.user_id}><span className="am-friend-open"><CommunityAvatar name={p?.display_name || 'Member'} path={p?.avatar_url} /><span><strong>{p?.display_name || 'Community member'}</strong>{p?.username && <small>@{p.username}</small>}</span></span><button type="button" className="am-secondary" disabled={busy} onClick={() => removeCollaborator(r.user_id)}>Remove</button></div>; })}</div>}
      <h3 className="am-friends-heading">Add a friend</h3>
      {(() => { const open = friendProfiles.filter((f) => !collab.rows.some((r) => r.user_id === f.user_id)); return open.length ? <div className="am-collab-list">{open.map((f) => <div className="am-friend-row" key={f.user_id}><span className="am-friend-open"><CommunityAvatar name={f.display_name || f.username} path={f.avatar_url} /><span><strong>{f.display_name || f.username}</strong><small>@{f.username}</small></span></span><button type="button" className="am-primary" disabled={busy} onClick={() => addCollaborator(f)}>Add</button></div>)}</div> : <p className="am-collab-empty">{friendProfiles.length ? 'All your friends are already on this playlist.' : 'No friends yet. Share the invite link instead, or add friends from Friends.'}</p>; })()}
      <h3 className="am-friends-heading">Invite link</h3>
      <p className="am-detail-copy">Anyone with the link can join as a collaborator after signing in.</p>
      {inviteLink && <input className="am-invite-link" readOnly value={inviteLink} aria-label="Invite link" onFocus={(e) => e.target.select()} />}
      <button type="button" className="am-primary" disabled={busy} onClick={shareInviteLink}>{inviteLink ? 'Share the link again' : 'Share invite link'}</button>
      {error && <p className="am-error" role="alert">{error}</p>}
    </div></SheetLayer>}
    {editPost && <SheetLayer {...backdropTap(() => setEditPost(null))}><div className="am-sheet am-compose-sheet" role="dialog" aria-modal="true" aria-label={editPost.kind === 'review' ? 'Edit review' : 'Edit post'} onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2>{editPost.kind === 'review' ? 'Edit review' : 'Edit post'}</h2><button type="button" aria-label="Close" onClick={() => setEditPost(null)}>×</button></div>
      {editPost.kind === 'review' && <div className="am-rating"><span id="am-edit-rating-label">Your rating</span><RatingPicker value={editRating} onChange={setEditRating} label="Your rating" /></div>}
      <label className="am-field-label" htmlFor="am-edit-text">{editPost.kind === 'review' ? 'Your experience' : 'Your post'}</label>
      <RuleField id="am-edit-text" value={editBody} maxLength={POST_MAX} onChange={(e) => setEditBody(e.target.value)} onShowRules={openRules} />
      <CharRing length={editBody.length} max={POST_MAX} className="ay-ring am-ring" />
      {error && <p className="am-error" role="alert">{error}</p>}
      <button type="button" className="am-primary am-submit" disabled={busy || !editBody.trim() || breaksCommunityRules(editBody) || (editPost.kind === 'review' && !normalizeRating(editRating))} onClick={saveEdit}>{busy ? 'Saving…' : 'Save changes'}</button>
    </div></SheetLayer>}
    {reportPost && <SheetLayer {...backdropTap(() => setReportPost(null))}><div className="am-sheet" role="dialog" aria-modal="true" aria-label={reportPost.isComment ? 'Report reply' : 'Report post'} onClick={(e) => e.stopPropagation()}><div className="am-sheet-head"><h2>{reportPost.isComment ? 'Report reply' : 'Report post'}</h2><button type="button" onClick={() => setReportPost(null)}>×</button></div><p className="am-detail-copy">Tell us what needs review.</p><select value={reportReason} onChange={(e) => setReportReason(e.target.value)}><option value="misinformation">Health misinformation</option><option value="harassment">Harassment</option><option value="spam">Spam</option><option value="other">Something else</option></select><button type="button" className="am-primary" disabled={busy} onClick={submitReport}>Send report</button></div></SheetLayer>}
    {compose && <SheetLayer {...backdropTap(requestCloseCompose)}><div className="am-sheet am-compose-sheet" role="dialog" aria-modal="true" aria-label="Create in Community" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><div><h2>{({ post: 'New post', question: 'Ask a question', review: 'Write a review', playlist: 'Create a playlist', recommend: 'Recommend a product' })[compose]}</h2></div><button type="button" aria-label="Close" onClick={requestCloseCompose}>×</button></div>
      <div className="am-type-row" aria-label="What would you like to share?">{[['post','Post'],['question','Question'],['review','Review'],['playlist','Playlist'],['recommend','Recommend']].map(([kind,label]) => <button type="button" key={kind} className={compose === kind ? 'is-active' : ''} aria-pressed={compose === kind} onClick={() => { if (!authUser && ['review','playlist','recommend'].includes(kind)) { requireAccount(kind === 'review' ? 'reviews' : kind === 'playlist' ? 'playlists' : 'friend recommendations'); return; } setCompose(kind); setError(''); }}>{label}</button>)}</div>
      {compose === 'playlist' ? <><label className="am-field-label" htmlFor="am-playlist-name">Playlist name</label><RuleField as="input" id="am-playlist-name" data-autofocus value={playlistTitle} onChange={(e) => setPlaylistTitle(e.target.value)} placeholder="e.g. My everyday essentials" onShowRules={openRules} /><PlaylistAudiencePicker id="am-new-playlist-visibility" value={playlistVisibility} onChange={setPlaylistVisibility} /><PlaylistCoverPicker title={playlistTitle} mode={coverMode} onMode={setCoverMode} color={coverColor} onColor={setCoverColor} text={coverText} onText={setCoverText} photo={coverPhoto} onPhoto={setCoverPhoto} /></> : <><label className="am-field-label" htmlFor="am-post-text">{compose === 'question' ? 'Your question' : compose === 'review' ? 'Your experience' : compose === 'recommend' ? 'A note to your friends' : 'Your post'}</label><RuleField id="am-post-text" data-autofocus={compose !== 'review' || undefined} value={body} maxLength={POST_MAX} onChange={(e) => setBody(e.target.value)} onShowRules={openRules} placeholder={compose === 'question' ? 'What would you like to ask? Add #topics if helpful.' : compose === 'review' ? 'How was it for you?' : compose === 'recommend' ? 'Add a note (optional)' : 'What’s on your mind? Add #topics if helpful.'} /><CharRing length={body.length} max={POST_MAX} className="ay-ring am-ring" />{hashtagSuggestions.length > 0 && <div className="am-hashtags" aria-label="Suggested hashtags">{hashtagSuggestions.map((tag) => <button type="button" key={tag.key} onClick={() => setBody((text) => text.replace(/#(?:[A-Za-z][\w-]*)?$/, `${tag.tag} `))}>{tag.tag}</button>)}</div>}</>}
      {compose === 'review' && <div className="am-rating" role="radiogroup" aria-label="Your rating"><span>Your rating</span><div className="am-stars">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={rating === n} aria-label={`${n} out of 5`} className={n <= rating ? 'is-on' : ''} onClick={() => setRating(n)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" /></svg></button>)}</div></div>}
      {userTopics.available && compose !== 'review' && compose !== 'recommend' && compose !== 'playlist' && <PostInPicker id="am-post-in" className="is-app" topics={userTopics.mine} value={postTopicId} onChange={setPostTopicId} />}
      <ProductPicker products={products} value={productId} onChange={setProductId} />
      {compose !== 'playlist' && compose !== 'recommend' && <label className="am-photo-input"><strong>Add photos</strong><span>Up to 4 images</span><span className="am-photo-cta">Choose photos</span><input type="file" accept="image/*" multiple onChange={(e) => { try { const files = Array.from(e.target.files || []).slice(0, MAX_POST_PHOTOS); files.forEach(checkImageFile); setPhotos(files); setError(''); } catch (error) { setError(error.message); } }} /></label>}
      {compose !== 'playlist' && compose !== 'recommend' && photos.length > 0 && <PhotoThumbs files={photos} onRemove={(i) => setPhotos((cur) => cur.filter((_, j) => j !== i))} />}
      {compose === 'recommend' && <div className="am-friends"><strong>Send to friends</strong>{friendProfiles.length ? friendProfiles.map((friend) => <label key={friend.user_id}><input type="checkbox" checked={selectedFriendIds.includes(friend.user_id)} onChange={(e) => setSelectedFriendIds((ids) => e.target.checked ? [...ids, friend.user_id] : ids.filter((id) => id !== friend.user_id))} /> {friend.display_name || friend.username}</label>) : <p>Add friends in Community profiles first.</p>}</div>}
      {authUser && compose !== 'playlist' && compose !== 'recommend' && <label className="am-anon"><input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} /> Post anonymously</label>}
      {error && <p className="am-error" role="alert">{error}</p>}
      <button type="button" className="am-rules-link" onClick={openRules}>Community rules</button>
      <button type="button" className={`am-primary am-submit${compose === 'playlist' ? ' am-submit-static' : ''}`} disabled={busy || (compose === 'playlist' ? breaksCommunityRules(playlistTitle) : breaksCommunityRules(body) || (compose !== 'recommend' && isOnlyStarter(body, starter)))} onClick={submit}>{busy ? 'Sharing…' : compose === 'playlist' ? 'Create playlist' : compose === 'recommend' ? 'Send recommendation' : compose === 'question' ? 'Ask question' : compose === 'review' ? 'Post review' : 'Share post'}</button>
    </div>{confirmDiscard && <div className="am-discard-layer" onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) setConfirmDiscard(false); }}><div className="am-discard" role="alertdialog" aria-modal="true" aria-labelledby="am-discard-title" aria-describedby="am-discard-copy">
      <h3 id="am-discard-title">Discard this {compose === 'playlist' ? 'playlist' : compose === 'review' ? 'review' : compose === 'question' ? 'question' : compose === 'recommend' ? 'recommendation' : 'post'}?</h3>
      <p id="am-discard-copy">What you wrote will be deleted.</p>
      <button type="button" className="am-primary" onClick={() => setConfirmDiscard(false)}>Keep editing</button>
      <button type="button" className="am-secondary" onClick={discardCompose}>Discard</button>
    </div></div>}</SheetLayer>}
    {startTopic && <TopicEditor variant="app" supabase={supabase} user={authUser} onShowRules={openRules} onClose={() => setStartTopic(false)}
      onSaved={(t) => { setStartTopic(false); userTopics.reload(); setNotice(t?.status === 'pending' ? 'Topic started. It shows in Community once the ayna team has checked it.' : 'Topic started.'); if (t?.id) openTopic(t); }} />}
    {showRules && <div className="am-sheet-backdrop am-rules-backdrop" {...backdropTap(() => setShowRules(false))}><div className="am-sheet am-rules-sheet" role="dialog" aria-modal="true" aria-label="Community rules" onClick={(e) => e.stopPropagation()}>
      <div className="am-sheet-head"><h2>Community rules</h2><button type="button" aria-label="Close" onClick={() => setShowRules(false)}>×</button></div>
      <CommunityRulesList />
      <button type="button" className="am-primary" onClick={() => setShowRules(false)}>Got it</button>
    </div></div>}
  </div>;
}
