import React, { useState } from 'react';
import { canPickContact, inviteFromContacts, shareInvite, INVITE_TEXT } from '../utils/invite.js';
import './free-product-progress.css';

/* "Invite a friend" (Dec 14 app sync: connect contacts). Two ways, one tap each:
   - Pick from contacts (iPhone app): Apple's picker, then Messages with the invite typed in. She sends it.
   - Share link: the share sheet (Messages, WhatsApp, Instagram...), or copy on the web.
   ayna never reads or uploads her contact list; only the one person she picks fills the message. */
export default function InviteSheet({ url, onClose, onDone, text = INVITE_TEXT }) {
  const [note, setNote] = useState('');
  const contacts = canPickContact();
  const done = (how) => { try { onDone?.(how); } catch { /* analytics only */ } };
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
  return (
    <div className="fpq-dim" role="presentation" onClick={onClose}>
      <div className="fpq fpi" role="dialog" aria-modal="true" aria-labelledby="fpi-h" onClick={(e) => e.stopPropagation()}>
        <div className="fpq__top">
          <span>Invite a friend</span>
          <button type="button" className="fpq__x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <h2 id="fpi-h">Who should try ayna?</h2>
        <p className="fpi__sub">It counts once they make a free account with your link.</p>
        <div className="fpi__acts">
          {contacts && (
            <button type="button" className="fpq__save" onClick={pick}>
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
        {contacts && <p className="fpq__note">ayna only sees the person you pick, to fill in the message. Your contacts are never uploaded.</p>}
      </div>
    </div>
  );
}
