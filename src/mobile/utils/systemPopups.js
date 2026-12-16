import { Capacitor } from '@capacitor/core';
import { hasRecordedChoice, acknowledgeAnalytics, denyConsent, getStoredConsent } from '../../utils/analyticsConsent';

const waitForPosthog = (ms = 5000) => new Promise((resolve) => {
  if (typeof window === 'undefined') return resolve(null);
  if (window.posthog) return resolve(window.posthog);
  const t0 = Date.now();
  const id = setInterval(() => {
    if (window.posthog || Date.now() - t0 > ms) { clearInterval(id); resolve(window.posthog || null); }
  }, 150);
});

/**
 * The two system popups (analytics Allow / Don't Allow, then iPhone notifications). Each one only appears if
 * she hasn't answered it yet, so running it again never repeats a question. Used right after sign-up and, once,
 * for people who already had an account on the App Store app (Dec 16, founder: "put the popups for everyone who
 * already has an account as soon as they get on, only for the people who didn't get to fill it out").
 */
export const LAUNCH_POPUPS_KEY = 'ayna_launch_popups_v1';
export async function runSystemPopups(where = 'after_signup') {
  try { localStorage.setItem(LAUNCH_POPUPS_KEY, '1'); } catch { /* storage blocked */ }
  try {
    if (!Capacitor.isNativePlatform()) return;
    await askAnalyticsChoice();
    if (Capacitor.getPlatform() === 'ios') {
      const { PushNotifications } = await import('@capacitor/push-notifications');
      const p = await PushNotifications.checkPermissions();
      if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') {
        try { localStorage.setItem('ayna_push_asked_v1', '1'); } catch { /* storage blocked */ }
        try { window.posthog?.capture?.('push_permission_prompted', { where }); } catch { /* ignore */ }
        const perm = await PushNotifications.requestPermissions();
        if (perm.receive === 'granted') await PushNotifications.register();
      }
    }
  } catch { /* not native, or dismissed */ }
}


/**
 * The analytics Allow / Don't Allow alert, only if she hasn't chosen yet. Dec 16 analytics audit: asked when a new
 * person starts the quiz (before any answers), so sign-up friction can be measured for people who allow it; the
 * after-sign-up run then skips it. A failure to show the alert is not a choice: nothing is recorded.
 */
let asking = null;
export function askAnalyticsChoice() {
  // One alert at a time: a second call while it is open waits for the same answer.
  if (!asking) asking = askOnce().finally(() => { asking = null; });
  return asking;
}
async function askOnce() {
  try {
    if (!Capacitor.isNativePlatform()) return;
    const { Dialog } = await import('@capacitor/dialog');
    if (!getStoredConsent()) {
      const ph = await waitForPosthog();
      if (ph && !hasRecordedChoice(ph)) {
        const { value } = await Dialog.confirm({
          title: 'Help us make ayna better',
          message: 'Share how you use the app, like which screens you open, so we can fix what doesn’t work. Never your quiz or health answers. Never sold or used for ads. Change it anytime in Settings.',
          okButtonTitle: 'Allow',
          cancelButtonTitle: 'Don’t Allow',
        });
        try { (value ? acknowledgeAnalytics : denyConsent)(ph); } catch { /* analytics never blocks */ }
      }
    }
  } catch { /* not shown: stays undecided */ }
}
