import React, { useState } from 'react';
import { savePendingReferralCode, attachPendingReferral } from '../../utils/badges.js';
import { getSupabaseClient } from '../../utils/supabaseClient.js';

/* Dec 15: a friend sent an invite link but she downloaded the app instead, so there's no ?ref to read.
   She types the friend's code (or pastes the whole link). It counts for the friend once her email is
   verified, the same server rule as the website. New accounts only (7 days), never her own code. */
export default function InviteCodeEntry({ defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const [code, setCode] = useState('');
  const [state, setState] = useState(null); // 'busy' | 'ok' | 'bad' | 'no'
  const submit = async (e) => {
    e.preventDefault();
    if (!savePendingReferralCode(code)) { setState('bad'); return; }
    setState('busy');
    let ok = false;
    try { ok = await attachPendingReferral(getSupabaseClient()); } catch { ok = false; }
    setState(ok ? 'ok' : 'no');
  };
  if (!open) return <button type="button" className="fic__open" onClick={() => setOpen(true)}>Got an invite code from a friend?</button>;
  if (state === 'ok') return <p className="fic__msg" role="status">Thanks! Your friend gets credit once your email is verified.</p>;
  return (
    <form className="fic" onSubmit={submit}>
      <label htmlFor="fic-code">Friend’s invite code or link</label>
      <div className="fic__row">
        <input id="fic-code" value={code} onChange={(e) => { setCode(e.target.value); setState(null); }} autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="e.g. 3f9a1c07b2" inputMode="text" />
        <button type="submit" disabled={!code.trim() || state === 'busy'}>{state === 'busy' ? 'Adding…' : 'Add'}</button>
      </div>
      {state === 'bad' && <p className="fic__msg is-err" role="alert">That doesn’t look like an invite code. It’s the letters and numbers after ref= in their link.</p>}
      {state === 'no' && <p className="fic__msg is-err" role="alert">That code can’t be added. Codes work only on accounts made in the last 7 days, and not your own.</p>}
    </form>
  );
}
