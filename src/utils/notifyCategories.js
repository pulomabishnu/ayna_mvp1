/**
 * ayna's notification categories, sounds and delivery levels (Nov 25, founder: "there should be notifs for many
 * different things and in settings you can turn off different notif categories, and it should all default on").
 * Shared by the app (local reminders, Settings) and the server (pushes). Spec: ayna notification strategy PDF.
 *
 * Every category is on until she turns it off. Safety (recalls on products she owns) and account messages can't be
 * turned off by category; only by turning notifications off entirely.
 *
 * Sound rule (founder, from the research): a sound only for things worth opening. Low-value updates (likes, follows,
 * nudges, offers) arrive silently ("passive"), so ayna's sound keeps meaning something.
 */

export const NOTIFY_CATEGORIES = [
  { id: 'health', label: 'Health & wellness', sub: 'Your daily rundown, weekly recap and check-ins.' },
  { id: 'reminders', label: 'Your reminders', sub: 'Medicines, products and plan reminders you set.' },
  { id: 'matches', label: 'Matches & products', sub: 'New top matches and updates on products you saved.' },
  { id: 'community', label: 'Community', sub: 'Replies, recommendations, follows and friend requests.' },
  { id: 'reads', label: 'Reads', sub: 'Reads picked for your goals.' },
  { id: 'pro', label: 'Ask ayna & Pro', sub: 'Your trial, Pro and Ask ayna updates.' },
  { id: 'news', label: 'ayna news', sub: 'Announcements from the ayna team.' },
  { id: 'offers', label: 'Offers & rewards', sub: 'Off until you turn it on. Free-product progress, partner deals and offers.' },
];
export const CATEGORY_IDS = NOTIFY_CATEGORIES.map((c) => c.id);
const ALWAYS = new Set(['safety', 'account']);

/** Bundled sound files (ios/App/App/*.caf). */
export const SOUNDS = {
  rundown: 'ayna-rundown.caf', // signature: daily rundown, Pro
  discovery: 'ayna-discovery.caf', // weekly recap, new pattern
  match: 'ayna-match.caf', // new top match, price drop, back in stock
  community: 'ayna-community.caf', // replies, mentions, recommendations
  reminder: 'ayna-reminder.caf', // reminders she set herself
};

/**
 * Each kind of notification: its category, its sound, and how it arrives.
 * level: 'active' (banner + sound), 'passive' (quietly to Notification Center), 'timeSensitive' (through Focus).
 */
export const NOTIFY_TYPES = {
  // Health & wellness
  rundown: { category: 'health', sound: 'rundown', level: 'active' },
  weekly_recap: { category: 'health', sound: 'discovery', level: 'active' },
  discovery: { category: 'health', sound: 'discovery', level: 'active' },
  checkin: { category: 'health', sound: null, level: 'passive' },
  nudge: { category: 'health', sound: null, level: 'passive' },
  setup: { category: 'health', sound: null, level: 'passive' },
  // Reminders she set
  reminder: { category: 'reminders', sound: 'reminder', level: 'timeSensitive' },
  // Matches & products
  new_match: { category: 'matches', sound: 'match', level: 'active' },
  price_drop: { category: 'matches', sound: 'match', level: 'active' },
  back_in_stock: { category: 'matches', sound: 'match', level: 'active' },
  catalog: { category: 'matches', sound: null, level: 'passive' },
  // Community: direct interactions make a sound; likes and follows are quiet.
  comment: { category: 'community', sound: 'community', level: 'active' },
  reply: { category: 'community', sound: 'community', level: 'active' },
  recommendation: { category: 'community', sound: 'community', level: 'active' },
  friend_request: { category: 'community', sound: 'community', level: 'active' },
  friend_accepted: { category: 'community', sound: null, level: 'passive' },
  follow: { category: 'community', sound: null, level: 'passive' },
  helpful: { category: 'community', sound: null, level: 'passive' },
  playlist_saved: { category: 'community', sound: null, level: 'passive' },
  // Reads
  read: { category: 'reads', sound: null, level: 'passive' },
  // Ask ayna & Pro
  pro: { category: 'pro', sound: 'rundown', level: 'active' },
  // Dec 16: team news (Community announcements, broadcasts) has its own category, on by default. Anything
  // promotional (deals, rewards nudges) is 'offer' and only goes to people who turned Offers & rewards on.
  announcement: { category: 'news', sound: null, level: 'passive' },
  offer: { category: 'offers', sound: null, level: 'passive' },
  // Always on (only the master switch stops them)
  recall: { category: 'safety', sound: 'match', level: 'timeSensitive' },
  account: { category: 'account', sound: 'rundown', level: 'active' },
};

export const typeInfo = (type) => NOTIFY_TYPES[type] || { category: 'health', sound: null, level: 'passive' };

/** Categories that stay off until she turns them on. App Review 4.5.4: push may be used for promotions or
 *  direct marketing only if people "have explicitly opted in" in the app's UI, with a way to opt out. */
export const OPT_IN_CATEGORIES = new Set(['offers']);

/** Her category switches: every category on unless she turned it off, except opt-in ones (off unless turned on). */
export function categorySettings(saved) {
  const src = saved && typeof saved === 'object' ? saved : {};
  return Object.fromEntries(CATEGORY_IDS.map((id) => [id, OPT_IN_CATEGORIES.has(id) ? src[id] === true : src[id] !== false]));
}

/** May a notification of this type be sent to her? */
export function allowedType(type, prefs = {}) {
  if (prefs.notificationsEnabled === false) return false;
  const { category } = typeInfo(type);
  if (ALWAYS.has(category)) return true;
  return categorySettings(prefs.categories)[category] !== false;
}

/** The sound file for this type, or null (passive, or she turned sounds off). */
export function soundFor(type, prefs = {}) {
  if (prefs.soundsEnabled === false) return null;
  const { sound } = typeInfo(type);
  return sound ? SOUNDS[sound] : null;
}

/** APNs `aps` fields for this type: sound, interruption level, thread. */
export function apsFor(type, prefs = {}) {
  const info = typeInfo(type);
  const sound = soundFor(type, prefs);
  const level = info.level === 'timeSensitive' ? 'time-sensitive' : info.level;
  return { ...(sound ? { sound } : {}), 'interruption-level': level, 'thread-id': `ayna-${info.category}` };
}
