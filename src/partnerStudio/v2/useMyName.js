/* The signed-in person's Brand Studio name (see nameDialog.jsx). */
import { useEffect, useState } from 'react';
import { accessTokenFromBrowser } from '../auth.js';

const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };

/** { name, loaded, save }. A missing profile table or a network error never blocks the page. */
export function useMyName(fetcher, on) {
  const [state, setState] = useState({ name: '', loaded: false, failed: false });
  useEffect(() => {
    if (!on) return undefined;
    let live = true;
    fetcher('/api/partner-profile', { headers: auth() })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => { if (live) setState({ name: j.name || '', loaded: true, failed: false }); })
      .catch(() => { if (live) setState({ name: '', loaded: true, failed: true }); });
    return () => { live = false; };
  }, [fetcher, on]);
  const save = async (name) => {
    const r = await fetcher('/api/partner-profile', { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ name }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 400 ? 'Enter your first and last name, using letters.' : 'Your name was not saved. Try again.');
    setState({ name: j.name, loaded: true, failed: false });
    return j.name;
  };
  return { ...state, save };
}
