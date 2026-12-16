import { useEffect, useState } from 'react';
import { PRO_CHANGED_EVENT } from './paywall.js';
import { requestPro } from '../utils/proApi.js';
import { getSupabaseClient } from '../utils/supabaseClient.js';

/* Dec 15 (founder: "if you have Pro it should show the sale price on the product card too"): one shared,
   cached answer to "is she Pro (paid or trial)?" for every product card, so a Shop page of 20 cards makes
   one /api/pro call, not 20. Re-checked when Pro changes or she signs in or out. Signed out or on any error: false. */
let active = false;
let started = false;
const listeners = new Set();
const set = (v) => { if (v !== active) { active = v; listeners.forEach((fn) => fn(v)); } };
const load = () => requestPro().then((s) => set(Boolean(s?.active))).catch(() => set(false));

function start() {
  if (started || typeof window === 'undefined') return;
  started = true;
  load();
  window.addEventListener(PRO_CHANGED_EVENT, load);
  try { getSupabaseClient()?.auth.onAuthStateChange((event) => { if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') load(); }); } catch { /* no client */ }
}

export function useIsProMember() {
  const [v, setV] = useState(active);
  useEffect(() => {
    start();
    listeners.add(setV);
    setV(active);
    return () => { listeners.delete(setV); };
  }, []);
  return v;
}
