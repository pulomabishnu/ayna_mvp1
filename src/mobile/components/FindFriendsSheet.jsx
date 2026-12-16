import AppPortal from './AppPortal.jsx';
import React, { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import { getSupabaseClient } from '../../utils/supabaseClient';
import { apiUrl } from '../../utils/apiUrl.js';
import { setFollowing } from '../../utils/community/communityStore.js';
import { readContactsForMatching, openSms, INVITE_TEXT } from '../utils/invite.js';
import { codeFromInviteLink } from '../../utils/badges.js';
import './free-product-progress.css';

/* Find friends (founder, Dec 14: "can they link their phone numbers so friends can find them... so they can
   easily invite contacts"). Two lists from her contacts:
   - On ayna: people who turned on "Let friends find me"; Follow follows them in the Community (Dec 15, founder).
   - Invite: everyone else; Invite opens Messages with the invite typed in, she sends it.
   Contacts are read in the phone and only number hashes are sent to match; nothing is stored. */
async function matchOnServer(contacts) {
  const supabase = getSupabaseClient();
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  const res = await fetch(apiUrl('/api/find-friends'), { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ hashes: contacts.map((c) => c.hash) }) });
  return (await res.json().catch(() => ({}))).friends || [];
}

// loadContacts / matchFriends / addFriend can be swapped in tests and previews.
export default function FindFriendsSheet({ userId, inviteUrl, onClose, loadContacts = readContactsForMatching, matchFriends = matchOnServer, addFriend = (id) => setFollowing(getSupabaseClient(), userId, id, true) }) {
  const [state, setState] = useState({ phase: 'loading', contacts: [], friends: [], error: '' });
  const [added, setAdded] = useState({});
  const [q, setQ] = useState('');
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const contacts = await loadContacts();
        let friends = [];
        try { friends = await matchFriends(contacts); } catch { /* matching is a bonus; inviting still works */ }
        if (live) setState({ phase: 'ready', contacts, friends, error: '' });
        // Counts only, never names or numbers.
        try { posthog.capture('find_friends_loaded', { has_contacts: contacts.length > 0, friends_on_ayna: friends.length }); } catch { /* ignore */ }
      } catch (e) {
        if (live) setState({ phase: 'error', contacts: [], friends: [], error: e?.code === 'denied' ? 'denied' : 'failed' });
        try { posthog.capture('find_friends_failed', { reason: e?.code === 'denied' ? 'contacts_denied' : 'failed' }); } catch { /* ignore */ }
      }
    })();
    return () => { live = false; };
  }, []);
  const onAyna = new Set(state.friends.map((f) => f.hash));
  const nameByHash = new Map(state.contacts.map((c) => [c.hash, c.name]));
  const search = q.trim().toLowerCase();
  // Dec 15 (TestFlight): real names A to Z first; contacts saved as just a number or emoji go last.
  const hasName = (n) => /\p{L}/u.test(String(n || '')) && !/^\+?[\d\s()-]+$/.test(String(n || ''));
  const others = state.contacts
    .filter((c) => !onAyna.has(c.hash) && (!search || String(c.name || '').toLowerCase().includes(search) || String(c.phone || '').includes(search)))
    .sort((a, b) => (hasName(b.name) - hasName(a.name)) || String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base' }))
    .slice(0, 300);
  const add = async (f) => {
    setAdded((a) => ({ ...a, [f.userId]: 'sending' }));
    // Dec 16 review: "Following" only after it worked (setFollowing already treats "already following" as success).
    try {
      await addFriend(f.userId);
      setAdded((a) => ({ ...a, [f.userId]: 'sent' }));
      try { posthog.capture('friend_followed_from_contacts'); } catch { /* ignore */ }
    } catch {
      setAdded((a) => ({ ...a, [f.userId]: 'failed' }));
    }
  };
  const code = codeFromInviteLink(inviteUrl);
  const text = (c) => { try { posthog.capture('invite_sent', { method: 'contact_sms', surface: 'find_friends' }); } catch { /* ignore */ } return openSms(c.phone, `${code ? `${INVITE_TEXT.replace(/:\s*$/, '')} (in the app, use my invite code ${code}):` : INVITE_TEXT} ${inviteUrl}`); };
  return (
    <AppPortal>
    <div className="fpq-dim" role="presentation" onClick={onClose}>
      <div className="fpq fpf" role="dialog" aria-modal="true" aria-labelledby="fpf-h" onClick={(e) => e.stopPropagation()}>
        <div className="fpq__top"><span>From your contacts</span><button type="button" className="fpq__x" onClick={onClose} aria-label="Close">×</button></div>
        <h2 id="fpf-h">Find friends</h2>
        {state.phase === 'loading' && <p className="fpi__sub" role="status">Looking through your contacts…</p>}
        {state.phase === 'error' && <p className="fpi__note" role="alert">{state.error === 'denied' ? 'Contacts are off for ayna. Turn them on in Settings › ayna › Contacts.' : 'Couldn’t open your contacts. Try again.'}</p>}
        {state.phase === 'ready' && <>
          {state.friends.length > 0 && <>
            <p className="fpf__label">On ayna</p>
            <ul className="fpf__list">
              {state.friends.map((f) => (
                <li key={f.userId}>
                  <span className="fpf__who"><b>{nameByHash.get(f.hash) || f.displayName || f.username}</b><small>@{f.username}</small></span>
                  <button type="button" className="fpf__btn is-add" disabled={added[f.userId] === 'sending' || added[f.userId] === 'sent'} onClick={() => add(f)}>{added[f.userId] === 'sent' ? 'Following' : added[f.userId] === 'failed' ? 'Try again' : 'Follow'}</button>
                </li>
              ))}
            </ul>
          </>}
          <p className="fpf__label">Invite to ayna</p>
          <input className="fpf__search" type="search" placeholder="Search contacts" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search contacts" />
          <ul className="fpf__list">
            {others.map((c) => (
              <li key={c.hash}>
                <span className="fpf__who"><b>{c.name}</b></span>
                <button type="button" className="fpf__btn" onClick={() => text(c)}>Invite</button>
              </li>
            ))}
            {!others.length && <li className="fpf__empty">No contacts with a US phone number{q ? ' match' : ''}.</li>}
          </ul>
        </>}
        <p className="fpq__note">Your contacts stay on your phone. ayna only checks which numbers belong to people who chose to be findable, and keeps nothing.</p>
      </div>
    </div>
    </AppPortal>
  );
}
