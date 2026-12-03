/* ayna team only: the weekly email exactly as it would be sent, who would get it, and a send
   button that stays off until sending is switched on (Ameera approves the text first). */
import React, { useState } from 'react';
import { accessTokenFromBrowser } from '../auth.js';

export function DigestPanel({ brand, digest, milestones = [], fetcher }) {
  const [state, setState] = useState(null); // { subject, html, text, to, sendEnabled } | { error }
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState('');
  const call = async (send) => {
    setBusy(true); setSent('');
    try {
      const t = accessTokenFromBrowser();
      const r = await fetcher('/api/partner-digest', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) }, body: JSON.stringify({ brand, digest, milestones, send }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error === 'sending_off' ? 'Sending is switched off.' : j.error === 'no_recipients' ? 'Nobody has access to this brand yet.' : j.error === 'rate_limited' ? 'Already sent twice today.' : 'Could not load the email. Try again.');
      if (send) setSent(`Sent to ${j.sent} ${j.sent === 1 ? 'person' : 'people'}.`); else setState(j);
    } catch (x) { setState((s) => ({ ...(s || {}), error: x.message })); }
    setBusy(false);
  };
  return (
    <div className="bs-digest-panel">
      <div className="bs-actions">
        <button type="button" className="bs-btn" disabled={busy} onClick={() => call(false)}>{state?.html ? 'Refresh email preview' : 'Preview the email'}</button>
        {state?.html ? <button type="button" className="bs-btn is-ink" disabled={busy || !state.sendEnabled || !state.to?.length} onClick={() => call(true)}>Send to {state.to?.length || 0} {state.to?.length === 1 ? 'person' : 'people'}</button> : null}
      </div>
      {state?.error ? <p role="alert" className="bs-small">{state.error}</p> : null}
      {sent ? <p role="status" className="bs-small">{sent}</p> : null}
      {state?.html ? (
        <>
          <p className="bs-small"><b>To:</b> {state.to?.length ? state.to.join(', ') : 'nobody yet (add people on Brand access)'}{state.sendEnabled ? '' : ' · Sending is off until the email text is approved.'}{state.milestones?.length ? ` · Includes ${state.milestones.length} new ${state.milestones.length === 1 ? 'milestone' : 'milestones'}, each emailed once.` : ''}</p>
          <iframe className="bs-digest-frame" title="Weekly email preview" srcDoc={state.html} sandbox="" />
        </>
      ) : null}
    </div>
  );
}
