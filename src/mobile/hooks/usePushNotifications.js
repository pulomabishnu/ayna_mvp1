import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import posthog from 'posthog-js';
import { registerDeviceToken } from '../utils/deviceTokenApi.js';

/**
 * Push permission is asked in context, never on launch (Apple HIG
 * onboarding; anti-vibe guide 6b): if she already allowed it, registration
 * runs on mount; otherwise the prompt waits until `askNow` is true, which
 * MobileApp sets after her first save or add. iOS only for now, per the
 * current ask; Android can be added the same way
 * once it's wanted. Runs regardless of sign-in state (the OS permission
 * prompt isn't gated on having an account), and whenever a real device
 * token AND a signed-in userId both exist, sends the token to
 * /api/device-tokens so it's stored against that account.
 *
 * Registration + storage only, nothing here sends a push. That needs the
 * APNs auth key wired in server-side, a separate, later piece of work.
 */
export function usePushNotifications(userId, askNow = false) {
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | requesting | granted | denied | error

  // Tracks the last `${token}:${userId}` pair already POSTed, so a re-render
  // (e.g. userId reference changing without actually changing) doesn't
  // re-send the same registration on every render.
  const sentRef = useRef(null);

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'ios') return undefined;

    let cancelled = false;
    const regListenerPromise = PushNotifications.addListener('registration', (result) => {
      if (cancelled) return;
      setToken(result.value);
      setStatus('granted');
    });
    const errListenerPromise = PushNotifications.addListener('registrationError', (err) => {
      if (cancelled) return;
      console.warn('[push] registration error:', err?.error || err);
      setStatus('error');
    });

    (async () => {
      try {
        const current = await PushNotifications.checkPermissions();
        if (current.receive !== 'granted' && !askNow) { if (!cancelled) setStatus('idle'); return; }
        setStatus('requesting');
        if (current.receive !== 'granted') {
          try { posthog.capture('push_permission_prompted'); } catch { /* analytics never blocks permission */ }
        }
        const perm = current.receive === 'granted' ? current : await PushNotifications.requestPermissions();
        if (perm.receive !== 'granted') {
          try { posthog.capture('push_permission_denied'); } catch { /* ignore */ }
          if (!cancelled) setStatus('denied');
          return;
        }
        if (current.receive !== 'granted') {
          try { posthog.capture('push_permission_granted'); } catch { /* ignore */ }
        }
        // Fires the native APNs registration; the 'registration' listener
        // above receives the resulting token asynchronously.
        await PushNotifications.register();
      } catch (err) {
        console.warn('[push] permission/register failed:', err?.message || err);
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      regListenerPromise.then((handle) => handle.remove()).catch(() => {});
      errListenerPromise.then((handle) => handle.remove()).catch(() => {});
    };
  }, [askNow]);

  useEffect(() => {
    if (!token || !userId) return;
    const key = `${token}:${userId}`;
    if (sentRef.current === key) return;
    registerDeviceToken(token, 'ios')
      .then(() => {
        sentRef.current = key;
        try { posthog.capture('push_token_registered'); } catch { /* ignore */ }
      })
      .catch((err) => console.warn('[push] token storage failed:', err?.message || err));
  }, [token, userId]);

  return { token, status };
}

/**
 * Where a tapped notification opens. The server sends `data.route: 'today'`
 * (Today reminders, api/today-reminders.js) and `data.productId` (recall
 * alerts, api/fda-recall.js); broadcasts carry neither and just open the app.
 */
export function routeForPush(data = {}) {
  if (!data || typeof data !== 'object') return null;
  if (data.productId) return { screen: 'product', productId: String(data.productId) };
  if (data.route === 'today') return { screen: 'today' };
  // Dec 8: an announcement push opens the Announcements tab.
  if (data.route === 'community' && data.tab === 'announcements') return { screen: 'community', tab: 'announcements' };
  // Nov 25: a reply, comment or helpful vote opens that post; follows and friend requests open her updates.
  if (data.route === 'community' && data.postId) return { screen: 'community-post', postId: String(data.postId) };
  if (data.route === 'community') return { screen: 'community' };
  if (data.route === 'saved') return { screen: 'saved' };
  // Update #2: the free-product push (api/_rewardPush.js).
  if (data.route === 'free-product') return { screen: 'free-product', stage: data.stage === 'reward' ? 'reward' : 'progress' };
  return null;
}

/** Calls onRoute(route) when she taps a notification (iOS). */
export function usePushRoutes(onRoute) {
  const ref = useRef(onRoute);
  useEffect(() => { ref.current = onRoute; });
  useEffect(() => {
    if (Capacitor.getPlatform() !== 'ios') return undefined;
    const handle = PushNotifications.addListener('pushNotificationActionPerformed', (action) => {
      const route = routeForPush(action?.notification?.data);
      // iOS Update #1: which kind of push and where the tap went (never the message text or a product name).
      const data = action?.notification?.data || {};
      try { posthog.capture('push_notification_opened', { destination: route?.screen || 'none', pushType: typeof data.type === 'string' ? data.type.slice(0, 40) : null, category: typeof data.category === 'string' ? data.category.slice(0, 40) : null }); } catch { /* ignore */ }
      // Update #2: the free-product push opens its own sheet over whatever screen she's on.
      if (route?.screen === 'free-product') { import('../components/openFreeProductSheet.jsx').then((m) => m.openFreeProductSheet(route.stage)).catch(() => {}); return; }
      if (route) ref.current?.(route);
    });
    return () => { handle.then((h) => h.remove()).catch(() => {}); };
  }, []);
}
