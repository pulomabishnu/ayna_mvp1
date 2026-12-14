import { LocalNotifications as Plugin } from '@capacitor/local-notifications';
import { allowedType, soundFor, typeInfo } from './notifyCategories.js';

/**
 * Every reminder the app schedules on her phone goes through here (Nov 25, founder: "notifs for many different
 * things", "in settings you can turn off different categories", sounds only for what's worth opening).
 * - Each one has a type (notifyCategories.js): from extra.type, or worked out from where it opens.
 * - A category she turned off isn't scheduled at all.
 * - Its sound is ayna's sound for that type (ios/App/App/ayna-*.caf), or none: likes, follows, nudges and offers
 *   arrive quietly in Notification Center ("passive"). Her own reminders are Time Sensitive.
 * - iOS groups them by category.
 * Her choices are cached on the phone (Settings writes them) so reminders can be filtered offline.
 */
export const PREFS_KEY = 'ayna_notify_prefs_v1';
export function readNotifyPrefs() {
  try { const v = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null'); return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
export function writeNotifyPrefs(prefs) {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs || {})); } catch { /* private mode */ }
}

/** The type of a local notification, from its extra. */
export function localType(n) {
  const extra = n?.extra || {};
  if (extra.type) return extra.type;
  if (extra.rundown) return 'rundown';
  if (extra.route === 'routine') return 'reminder';
  if (extra.route === 'pro') return 'pro';
  return 'nudge';
}

const LEVEL = { active: 'active', passive: 'passive', timeSensitive: 'timeSensitive' };

export function withSound(options, prefs = readNotifyPrefs()) {
  if (!options || !Array.isArray(options.notifications)) return options;
  return {
    ...options,
    notifications: options.notifications.filter((n) => allowedType(localType(n), prefs)).map((n) => {
      const type = localType(n);
      const info = typeInfo(type);
      const sound = soundFor(type, prefs);
      return {
        ...(sound ? { sound } : {}),
        threadIdentifier: `ayna-${info.category}`,
        interruptionLevel: LEVEL[info.level] || 'active',
        ...n,
        extra: { ...(n.extra || {}), type },
      };
    }),
  };
}

/** After she turns a category off: cancel what's already waiting in it. */
export async function cancelDisabled(prefs = readNotifyPrefs()) {
  try {
    const pending = await Plugin.getPending();
    const off = (pending?.notifications || []).filter((n) => !allowedType(localType(n), prefs));
    if (off.length) await Plugin.cancel({ notifications: off.map((n) => ({ id: n.id })) });
    return off.length;
  } catch { return 0; }
}

/** Same plugin, but schedule() applies her categories, sounds and levels. Use this instead of the plugin. */
export const LocalNotifications = new Proxy(Plugin, {
  get(target, key) {
    if (key === 'schedule') {
      return (options) => {
        const next = withSound(options);
        return next?.notifications?.length === 0 ? Promise.resolve({ notifications: [] }) : target.schedule(next);
      };
    }
    const value = target[key];
    return typeof value === 'function' ? value.bind(target) : value;
  },
});
