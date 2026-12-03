/* Your name in Brand Studio: asked once after sign-in (required), editable from the account
   box. Messages show it, so the ayna team and your colleagues always know who wrote what. */
import React, { useEffect, useRef, useState } from 'react';

/** required: no way to close until a name is saved (first sign-in). */
export function NameDialog({ current = '', required, onSave, onClose, team }) {
  const parts = current.split(' ');
  const [first, setFirst] = useState(parts[0] || '');
  const [last, setLast] = useState(parts.slice(1).join(' '));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('input')?.focus();
    const key = (e) => {
      if (e.key === 'Escape' && !required) closeRef.current?.();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('input, button')].filter((x) => !x.disabled);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); prev?.focus?.(); };
  }, [required]);
  const submit = async (e) => {
    e.preventDefault();
    const full = `${first.trim()} ${last.trim()}`.trim();
    if (!first.trim() || !last.trim()) { setErr('Enter your first and last name.'); return; }
    setBusy(true); setErr('');
    try { await onSave(full); onClose?.(); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="bs-modal" role="presentation" onMouseDown={(e) => { if (!required && e.target === e.currentTarget) onClose?.(); }}>
      <form className="bs-dialog bs-namedlg" role="dialog" aria-modal="true" aria-labelledby="bs-name-t" aria-describedby="bs-name-d" ref={ref} onSubmit={submit} noValidate>
        <h2 id="bs-name-t">{required ? 'Welcome to Brand Studio' : 'Your name'}</h2>
        <p id="bs-name-d" className="bs-muted">{required ? 'Add your name so ' : 'Your name shows on your messages, so '}{team ? 'brands know who on the ayna team is writing.' : 'the ayna team and your colleagues know who is writing.'}</p>
        <div className="bs-namegrid">
          <label>First name<input className="bs-input" name="given-name" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} maxLength={40} required aria-invalid={Boolean(err && !first.trim())} /></label>
          <label>Last name<input className="bs-input" name="family-name" autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} maxLength={40} required aria-invalid={Boolean(err && !last.trim())} /></label>
        </div>
        {err ? <p className="bs-small" role="alert"><b>{err}</b></p> : null}
        <div className="bs-actions">
          {required ? null : <button type="button" className="bs-btn" onClick={onClose}>Cancel</button>}
          <button type="submit" className="bs-btn is-ink" disabled={busy}>{busy ? 'Saving…' : required ? 'Continue' : 'Save'}</button>
        </div>
      </form>
    </div>
  );
}
