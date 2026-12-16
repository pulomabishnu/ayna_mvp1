import React, { useEffect, useState } from 'react';
import InviteSheet from './InviteSheet.jsx';
import { takeFriendsPrompt } from '../utils/invite.js';

/* Dec 15 (founder): right after a new account, ask once to find friends or invite them; 3 friends fill the
   Friends badge toward a free product. Never on top of another step (where did you hear, analytics choice,
   the trial offer, Pro screen, tips): waits until no dialog is open three checks in a row, on a resting screen.
   Gives up after 3 minutes and simply never shows (Community > Friends and Profile still have Invite). */
export default function FriendsPrompt({ userId, url, ready, friendsNeeded = 3, onShown }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!userId || !ready || open) return undefined;
    let clear = 0;
    const t0 = Date.now();
    const t = window.setInterval(() => {
      const busy = document.querySelector('[role="dialog"], [aria-modal="true"], .consent-banner, .ay-tour, .ay-trialofr');
      clear = busy ? 0 : clear + 1;
      if (clear >= 3) {
        window.clearInterval(t);
        if (takeFriendsPrompt(userId)) { setOpen(true); try { onShown?.(); } catch { /* analytics only */ } }
      } else if (Date.now() - t0 > 180000) window.clearInterval(t);
    }, 900);
    return () => window.clearInterval(t);
  }, [userId, ready, open, onShown]);
  if (!open) return null;
  return <InviteSheet welcome friendsNeeded={friendsNeeded} url={url} userId={userId} onClose={() => setOpen(false)} />;
}
