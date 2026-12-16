import AppPortal from './AppPortal.jsx';
import React, { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import { canPickContact, inviteFromContacts, shareInvite, INVITE_TEXT } from '../utils/invite.js';
import FindFriendsSheet from './FindFriendsSheet.jsx';
import InviteCodeEntry from './InviteCodeEntry.jsx';
import { codeFromInviteLink } from '../../utils/badges.js';
import './free-product-progress.css';
import FriendsArt from '../../components/art/FriendsArt.jsx';

/* "Invite a friend" (Dec 14 app sync: connect contacts):
   - Find friends in my contacts (iPhone, signed in): who's already on ayna (Add friend) and everyone else (Invite).
   - Pick from contacts (iPhone): Apple's picker, then Messages with the invite typed in. She sends it.
   - Share link: the share sheet (Messages, WhatsApp, Instagram...), or copy on the web.
   ayna never stores her contacts. */
export default function InviteSheet({ url, userId = null, onClose, onDone, text: baseText = INVITE_TEXT, welcome = false, friendsNeeded = 3 }) {
  // Dec 15: friends who get the app instead of opening the link type this code, so it rides along in every invite.
  const myCode = codeFromInviteLink(url);
  const text = myCode ? `${baseText.replace(/:\s*$/, '')} (in the app, use my invite code ${myCode}):` : baseText;
  const [note, setNote] = useState('');
  const [finding, setFinding] = useState(false);
  const contacts = canPickContact();
  // Dec 16 (founder: "make sure we have every metric we need"): the invite funnel. Counts and methods only.
  const ev = (name, props = {}) => { try { posthog.capture(name, { surface: welcome ? 'after_signup' : 'sheet', ...props }); } catch { /* analytics never blocks */ } };
  useEffect(() => { ev('invite_sheet_viewed'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const done = (how) => { ev('invite_sent', { method: how }); try { onDone?.(how); } catch { /* analytics only */ } };
  const pick = async () => {
    const r = await inviteFromContacts({ url, text });
    if (r === 'texted' || r === 'emailed') { done(r); onClose(); return; }
    if (r === 'no-number') setNote('That contact has no phone number or email. Try someone else, or share the link.');
    else if (r === 'denied') setNote('Contacts are off for ayna. Turn them on in Settings › ayna, or share the link instead.');
  };
  const share = async () => {
    const r = await shareInvite({ url, text });
    if (r === 'copied') { setNote('Link copied. Paste it in a message to your friend.'); done('copied'); return; }
    if (r === 'shared') { done('shared'); onClose(); }
    if (r === 'failed') setNote(`Couldn't open sharing. Your link: ${url}`);
  };
  if (finding) return <FindFriendsSheet userId={userId} inviteUrl={url} onClose={onClose} />;
  return (
    <AppPortal>
    <div className="fpq-dim" role="presentation" onClick={onClose}>
      <div className="fpq fpi" role="dialog" aria-modal="true" aria-labelledby="fpi-h" onClick={(e) => e.stopPropagation()}>
        <div className="fpq__top">
          <span>{welcome ? 'Welcome to ayna' : 'Invite a friend'}</span>
          <button type="button" className="fpq__x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <FriendsArt className="fpi__art" />
        {welcome && <div className="fpi__dots" aria-label={`0 of ${friendsNeeded} friends so far`}>{Array.from({ length: friendsNeeded }, (_, i) => <span key={i} />)}</div>}
        <h2 id="fpi-h">{welcome ? `Invite ${friendsNeeded} friends toward a free product` : 'Who should try ayna?'}</h2>
        <p className="fpi__sub">{welcome
          ? `Each friend who makes a free account with your link fills your Friends badge. ${friendsNeeded} friends is one step to a free product.`
          : 'It counts once they make a free account with your link.'}</p>
        <div className="fpi__acts">
          {contacts && userId && (
            <button type="button" className="fpq__save" onClick={() => { ev('find_friends_opened'); setFinding(true); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="3" /><circle cx="16.5" cy="10" r="2.4" /><path d="M3.5 19c.6-3.1 2.8-5 5.5-5s4.9 1.9 5.5 5M14.5 15.2c.6-.3 1.3-.5 2-.5 2.1 0 3.6 1.5 4 4.3" /></svg>
              Find friends in my contacts
            </button>
          )}
          {contacts && (
            <button type="button" className={userId ? 'fpq__back' : 'fpq__save'} onClick={pick}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.9-3.6 3.7-5.5 7-5.5s6.1 1.9 7 5.5" /></svg>
              Pick from contacts
            </button>
          )}
          <button type="button" className={contacts ? 'fpq__back' : 'fpq__save'} onClick={share}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M6 12v7h12v-7" /></svg>
            Share link
          </button>
        </div>
        {note && <p className="fpi__note" role="status">{note}</p>}
        {contacts && <p className="fpq__note">ayna never stores your contacts. Messages only send when you press send.</p>}
        {welcome && <InviteCodeEntry />}
        {welcome && <button type="button" className="fpi__later" onClick={() => { ev('invite_skipped'); onClose(); }}>Not now</button>}
      </div>
    </div>
    </AppPortal>
  );
}
