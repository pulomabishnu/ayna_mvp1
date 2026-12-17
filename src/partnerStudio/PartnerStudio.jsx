/**
 * ayna Brand Studio (private preview).
 *
 * Brand-facing destinations (8): Overview, Your products, Evidence & claims, Matching,
 * Competitors, Performance, Reports, Account & billing. ayna team tools (Brand responses,
 * Brand access) sit in their own group. All data comes from GET /api/partner-studio, which is
 * feature-flagged and checks on the server who may see which brand. No simulated shoppers.
 * Design: Figma file mzyNWKlmxlwA8tZR3F3tA6, page "Brand Studio v2 (Dec 3)".
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Icon } from './ui.jsx';
import { Inbox } from './inboxView.jsx';
import { BrandAccess } from './accessView.jsx';
import { accessTokenFromBrowser, readLocal } from './auth.js';
import { setEngRange } from './engine/engagement.js';
import { initPartnerAnalytics, setPartnerContext, track } from './analytics.js';
import { getSupabaseClient } from '../utils/supabaseClient.js';
import { SearchBox } from './searchBox.jsx';
import { AskAyna } from './askAyna.jsx';
import { AnalyzeContext } from './askContext.js';
import { useSubmissions } from './useSubmissions.js';
import { NameDialog } from './v2/nameDialog.jsx';
import { useMyName } from './v2/useMyName.js';
import { EditDrawer } from './v2/editDrawer.jsx';
import { PageHead } from './v2/ui.jsx';
import { brandIntel } from './engine/intel.js';
import { OverviewPage, LiveOverviewPage } from './v2/overview.jsx';
import { MatchingPage } from './v2/matching.jsx';
import { EvidencePage } from './v2/evidence.jsx';
import { CompetitorsPage } from './v2/competitors.jsx';
import { PerformancePage } from './v2/performance.jsx';
import { ReportsPage } from './v2/reports.jsx';
import { AccountPage } from './v2/account.jsx';
import { ProductsPage } from './v2/products.jsx';
import { Onboarding } from './v2/onboarding.jsx';
import { Welcome } from './v2/welcome.jsx';
import { MessagesPage } from './v2/messages.jsx';
import { AllergyTermsPage } from './v2/allergyTerms.jsx';
import { FilterBar } from './v2/filterBar.jsx';
import { ProductDrawer } from './v2/productDrawer.jsx';
import { ProductCtx } from './v2/context.js';
import { scopeData, applyDates } from './engine/scope.js';
import { rangeFor } from './engine/period.js';
import { readWatch, onboardDone, seenKey, saveOnboarding } from './v2/store.js';
import { productsOf } from './engine/claimsResearch.js';

const NAV = [
  { id: 'overview', label: 'Overview', icon: 'overview', views: ['overview'] },
  { id: 'edit', label: 'Your products', icon: 'box', views: ['edit', 'recalls'] },
  { id: 'evidence', label: 'Evidence & claims', icon: 'evidence', views: ['evidence'] },
  { id: 'matching', label: 'Matching', icon: 'target', views: ['matching'] },
  { id: 'competitors', label: 'Competitors', icon: 'competitors', views: ['competitors'] },
  { id: 'performance', label: 'Performance', icon: 'reports', views: ['performance'] },
  { id: 'reports', label: 'Reports', icon: 'doc', views: ['reports'] },
  { id: 'account', label: 'Account & billing', icon: 'tag', views: ['account'] },
];
const MSG_NAV = { id: 'messages', label: 'Messages', icon: 'chat', views: ['messages'] };
const TEAM_NAV = { id: 'inbox', label: 'Brand responses', icon: 'doc', views: ['inbox'] };
const ACCESS_NAV = { id: 'access', label: 'Brand access', icon: 'competitors', views: ['access'] };
const FILTER_VIEWS = ['overview', 'matching', 'evidence', 'competitors', 'performance', 'reports'];
// Matching and Evidence come from listings and page research, not shopper dates: no Dates filter there.
const NO_DATE_VIEWS = ['matching', 'evidence'];
const TERMS_NAV = { id: 'allergy', label: 'Typed terms', icon: 'evidence', views: ['allergy'] };
// Old page names (links, bookmarks, emails) open the page that replaced them.
const ALIAS = { readiness: 'edit', products: 'performance', discovery: 'performance', infogaps: 'competitors', advantage: 'competitors', retail: 'competitors', market: 'competitors', share: 'matching', losses: 'matching', needs: 'matching', brief: 'reports', billing: 'account', claims: 'evidence', actions: 'overview', feed: 'overview' };
const TITLE_OF = { overview: 'Overview', edit: 'Your products', recalls: 'Your products', evidence: 'Evidence & claims', matching: 'Matching', competitors: 'Competitors', performance: 'Performance', reports: 'Reports', account: 'Account & billing', inbox: 'Brand responses', access: 'Brand access', messages: 'Messages', allergy: 'Typed terms' };

const DENIED = {
  not_team_domain: 'Brand Studio is for invited brand accounts and the ayna team. Sign in below with your ayna work email.',
  unconfirmed: 'This email isn’t confirmed yet. Open the confirmation link ayna sent you, then reload.',
  not_listed: 'This account isn’t on the Brand Studio admin list for this deploy. Ask whoever manages Vercel to add it to ADMIN_EMAILS.',
  no_brand_access: 'This account doesn’t have access to a brand in Brand Studio yet. Ask your ayna contact to invite this email.',
};

/** Sign in right here, so she never leaves this page. Google comes back here too (src/utils/authReturn.js). */
function SignIn({ onDone, switching }) {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [mode, setMode] = useState('in'); // 'in' | 'up' (first time: create a password) | 'check' (confirm email) | 'sent' (reset link sent)
  if (!supabase) return <a className="ps-btn ps-btn--ink" href="/">Sign in on the main site</a>;
  const field = { border: '1px solid rgba(62,39,35,.25)', borderRadius: 12, padding: '10px 12px', background: '#fff8dc', minHeight: 44, width: '100%', boxSizing: 'border-box', font: 'inherit' };
  const google = async () => {
    setError(''); setBusy('google');
    try {
      if (switching) await supabase.auth.signOut({ scope: 'local' });
      const { error: e } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback`, queryParams: { prompt: 'select_account' } } });
      if (e) throw e;
    } catch (e) { setError(e?.message || 'Couldn’t start Google sign-in.'); setBusy(''); }
  };
  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy('email');
    // Clear messages (founder, Dec 3): no account yet, already have one, or not invited.
    const lookup = async () => { try { const r = await fetch('/api/brand-studio-account', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.trim() }) }); return r.ok ? (await r.json()).status : null; } catch { return null; } };
    try {
      if (switching) await supabase.auth.signOut({ scope: 'local' });
      if (mode === 'up') {
        const st = await lookup();
        if (st === 'has_account') { setMode('in'); setPassword(''); throw new Error('You already have an account with this email. Sign in with your password, or use Continue with Google.'); }
        if (st === 'not_invited') throw new Error('This email isn’t invited to Brand Studio yet. Use the email your invite went to, or ask the person who manages your brand to invite you.');
        if (password.length < 8) throw new Error('Use at least 8 characters for your password.');
        // First time with this email: create the account. The confirmation link verifies the email.
        const { data: d, error: err } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: 'https://www.aynahealth.co/confirmed', data: { account_type: 'brand_studio' } } });
        if (err) throw err;
        if (d?.session) onDone(); else setMode('check');
      } else {
        const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (err) {
          const st = /invalid login credentials/i.test(err.message || '') ? await lookup() : null;
          if (st === 'no_account') { setMode('up'); throw new Error('There’s no account with this email yet. Create a password below to make one.'); }
          if (st === 'not_invited') throw new Error('This email isn’t invited to Brand Studio yet. Use the email your invite went to, or ask the person who manages your brand to invite you.');
          if (st === 'has_account') throw new Error('Wrong password. Try again, or use Continue with Google if you signed up that way.');
          if (/email not confirmed/i.test(err.message || '')) throw new Error('Confirm your email first: open the link we sent when you created your password.');
          throw err;
        }
        onDone();
      }
    } catch (err) { setError(err?.message || (mode === 'up' ? 'Couldn’t create your account. Try again.' : 'Couldn’t sign in. Check your email and password.')); }
    setBusy('');
  };
  // Forgot password: the same reset link the main site sends (AuthGate). The link opens /auth/callback,
  // which asks for a new password; then she signs in here again.
  const reset = async () => {
    setError('');
    if (!email.trim()) { setError('Type your work email above first, then choose Forgot password.'); return; }
    setBusy('reset');
    try {
      const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/auth/callback` });
      if (err) throw err;
      setMode('sent');
    } catch (err) { setError(err?.message || 'Couldn’t send a reset link just now. Try again in a minute.'); }
    setBusy('');
  };
  if (mode === 'sent') {
    return (
      <div className="ps-callout" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <b>Check your email</b>
        <span>If there’s an account for {email.trim()}, we sent a link to set a new password. Then come back to aynahealth.co/brand-studio and sign in.</span>
        <button type="button" className="ps-btn" onClick={() => { setMode('in'); setPassword(''); }} style={{ justifyContent: 'center' }}>Back to sign in</button>
      </div>
    );
  }
  if (mode === 'check') {
    return (
      <div className="ps-callout" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <b>Check your email</b>
        <span>We sent a confirmation link to {email.trim()}. Open it, then come back here and sign in with your new password.</span>
        <button type="button" className="ps-btn" onClick={() => { setMode('in'); setPassword(''); }} style={{ justifyContent: 'center' }}>Back to sign in</button>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <button type="button" className="ps-btn ps-btn--ink" onClick={google} disabled={Boolean(busy)} style={{ justifyContent: 'center', width: '100%' }}>{busy === 'google' ? 'Opening Google…' : 'Continue with Google'}</button>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input type="email" autoComplete="email" required placeholder="you@yourbrand.com" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
        <input type="password" autoComplete={mode === 'up' ? 'new-password' : 'current-password'} required minLength={mode === 'up' ? 8 : undefined} placeholder={mode === 'up' ? 'Create a password (8+ characters)' : 'Password'} aria-label={mode === 'up' ? 'Create a password' : 'Password'} value={password} onChange={(e) => setPassword(e.target.value)} style={field} />
        <button type="submit" className="ps-btn" disabled={Boolean(busy)} style={{ justifyContent: 'center', width: '100%' }}>{busy === 'email' ? (mode === 'up' ? 'Creating account…' : 'Signing in…') : mode === 'up' ? 'Create account' : 'Sign in with email'}</button>
      </form>
      <p className="ps-small" style={{ margin: 0, textAlign: 'center' }}>
        {mode === 'up' ? <>Already have a password? <button type="button" className="ps-link" onClick={() => { setMode('in'); setError(''); }}>Sign in</button></> : <>First time here? <button type="button" className="ps-link" onClick={() => { setMode('up'); setError(''); }}>Create a password</button></>}
      </p>
      {mode === 'in' ? <p className="ps-small" style={{ margin: 0, textAlign: 'center' }}><button type="button" className="ps-link" onClick={reset} disabled={Boolean(busy)}>{busy === 'reset' ? 'Sending…' : 'Forgot password?'}</button></p> : null}
      {mode === 'up' ? <p className="ps-small" style={{ margin: 0, textAlign: 'center' }}>Use the email you were invited with. By creating an account you agree to ayna’s <a href="/terms-of-use">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p> : null}
      {error ? <p className="ps-small" role="alert" style={{ color: '#3e2723', fontWeight: 700 }}>{error}</p> : null}
    </div>
  );
}

function Gate({ status, denied, onSignedIn }) {
  const copy = {
    401: ['Sign in to Brand Studio', 'Use the email you were invited with.'],
    403: ['No access yet', 'This account isn’t set up for Brand Studio yet. Ask your ayna contact to add this email.'],
    404: ['Not available yet', 'Brand Studio isn’t open on this site yet.'],
    503: ['Data is on its way', 'Your first data refresh isn’t ready yet. Check back soon.'],
    402: ['Your subscription is not active', 'Brand Studio is $39 per month. Ask your ayna contact to set up your subscription, or start it from Account & billing once you are signed in.'],
    error: ['Couldn’t load your data', 'Something went wrong on our side. Refresh the page in a minute.'],
  }[status] || ['Loading', 'Getting your latest numbers…'];
  const switching = status === 403 && denied?.reason === 'not_team_domain';
  return (
    <main className="ps-gate">
      <div className="ps-card ps-card--plain" role={status ? 'alert' : 'status'} style={{ width: 'min(440px, 100%)' }}>
        <span className="ps-num" style={{ fontSize: 30 }}>ayna <em className="ps-beta">beta</em></span>
        <h1 style={{ fontFamily: "'ayna Display','Bricolage Grotesque',sans-serif" }}>{copy[0]}</h1>
        <p>{copy[1]}</p>
        {status === 403 && denied?.reason ? (
          <p className="ps-callout">
            {denied.email ? <span>Signed in as <b>{denied.email}</b>.</span> : null}
            <span>{DENIED[denied.reason] || DENIED.not_listed}</span>
          </p>
        ) : null}
        {status === 401 || switching ? <SignIn onDone={onSignedIn} switching={switching} /> : null}
        {status === 401 || status === 403 ? <p className="ps-small" style={{ margin: 0 }}>Not a partner yet? <a href="/brand-studio/apply">Apply for Brand Studio</a></p> : null}
      </div>
    </main>
  );
}


/** Who is signed in, and a way out. Every SaaS account area has this; brands share devices. */
function Account({ team, name, onEditName, onGuide }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data: d }) => setEmail(d?.user?.email || '')).catch(() => {});
  }, []);
  const signOut = async () => {
    setBusy(true);
    // This device only: the default 'global' sign-out ended her sessions everywhere (founder, Dec 14).
    try { await getSupabaseClient()?.auth.signOut({ scope: 'local' }); } catch { /* reload anyway */ }
    window.location.reload();
  };
  return (
    <div className="ps-account">
      <span className="ps-account-av" aria-hidden="true">{(name || email || '?').slice(0, 1).toUpperCase()}</span>
      <span className="ps-account-t">
        <b title={email}>{name || email || 'Signed in'}</b>
        <small>{team ? 'ayna team' : 'Brand account'}{name && email ? ` · ${email}` : ''}</small>
        <span className="ps-account-links">{onEditName ? <button type="button" className="ps-account-edit" onClick={onEditName}>{name ? 'Edit name' : 'Add your name'}</button> : null}{onGuide ? <button type="button" className="ps-account-edit" onClick={onGuide}>Setup guide</button> : null}</span>
      </span>
      <button type="button" className="ps-account-out" onClick={signOut} disabled={busy}>{busy ? 'Signing out…' : 'Sign out'}</button>
    </div>
  );
}

export default function PartnerStudio({ fetcher = fetch }) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState(null);
  const [denied, setDenied] = useState(null);
  const [brand, setBrand] = useState(() => new URLSearchParams(window.location.search).get('brand') || '');
  const [view, setView] = useState(() => {
    const v = new URLSearchParams(window.location.search).get('view');
    const w = ALIAS[v] || v;
    return w && TITLE_OF[w] ? w : 'overview';
  });
  const [asking, setAsking] = useState(false);
  const [aiRequest, setAiRequest] = useState(null);
  const [reload, setReload] = useState(0);
  const [onboarding, setOnboarding] = useState(false);
  const [welcomed, setWelcomed] = useState(false);
  const [obClosed, setObClosed] = useState(false);
  const [menu, setMenu] = useState(false);
  const [editFocus, setEditFocus] = useState(null);
  const [drawer, setDrawer] = useState('');
  const [editing, setEditing] = useState(null); // { sku, field }: fix one listing in place
  const [scope, setScope] = useState(() => { const q = new URLSearchParams(window.location.search); return { product: q.get('product') || '', category: q.get('category') || '', dates: q.get('dates') || 'all', from: q.get('from') || '', to: q.get('to') || '' }; });
  // Team only: preview exactly what a brand account would be served (the server applies the same rules).
  const [asBrand, setAsBrand] = useState(() => new URLSearchParams(window.location.search).get('as') === 'brand');
  const analyze = useCallback((req) => { setAiRequest(req); setAsking(true); track('partner_studio_ask_opened', { kind: 'analyze' }); }, []);

  useEffect(() => { initPartnerAnalytics(); }, []);

  useEffect(() => {
    let cancelled = false;
    const token = accessTokenFromBrowser();
    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (asBrand) params.set('as', 'brand');
    const q = params.toString() ? `?${params}` : '';
    fetcher(`/api/partner-studio${q}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 403) { const j = await res.json().catch(() => ({})); if (!cancelled) setDenied({ reason: j.reason, email: j.email }); }
          if (!cancelled) setStatus([401, 402, 403, 404, 503].includes(res.status) ? res.status : 'error');
          return;
        }
        const json = await res.json();
        if (cancelled) return;
        setEngRange(json.engRange); // live counts move every date label and filter to today
        setData(json);
        setStatus('ok');
        if (!brand) setBrand(json.brand.name);
      })
      .catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [brand, asBrand, fetcher, reload]);

  const b = data?.brand;
  const bname = b?.name || '';
  const team = data ? data.access !== 'brand' : false;
  const previewing = team && data?.privacy?.view === 'brand';
  // Usage is counted per company (brand) and per kind of viewer, so the team's own clicks can be left out.
  useEffect(() => { setPartnerContext({ brand: bname, viewer: !team ? 'brand' : previewing ? 'team_preview' : 'team' }); }, [bname, team, previewing]);
  // Global filters: one product or one category, applied to every page, export and Ask ayna.
  const scopedBase = useMemo(() => (data && bname ? scopeData(data, bname, scope) : null), [data, bname, scope]);
  // Global date filter: every page, chart and export uses the same dates.
  const todayIso = new Date().toISOString().slice(0, 10);
  const dateRange = useMemo(() => rangeFor(scope.dates || 'all', todayIso, { from: scope.from, to: scope.to }), [scope.dates, scope.from, scope.to, todayIso]);
  const dated = useMemo(() => (scopedBase ? applyDates(scopedBase.data, (scope.dates || 'all') === 'all' ? null : dateRange) : null), [scopedBase, dateRange, scope.dates]);
  const scoped = scopedBase ? { ...scopedBase, data: dated?.data || scopedBase.data } : null;
  const coverage = dated?.coverage;
  const fdata = scoped?.data || data;
  const intel = useMemo(() => (fdata && bname ? brandIntel(fdata, bname) : null), [fdata, bname]);
  const edits = useSubmissions(bname, fetcher, Boolean(data?.features?.submissions && bname));
  // Everyone adds their name once, so every message shows who wrote it.
  const me = useMyName(fetcher, status === 'ok');
  const [nameOpen, setNameOpen] = useState(false);
  // Unread messages from the other side, checked every minute while Messages is closed.
  const [unread, setUnread] = useState(0);
  const [lastMsg, setLastMsg] = useState(null);
  const msgsOn = Boolean(data?.features?.messages && bname);
  useEffect(() => {
    if (!msgsOn || view === 'messages') return undefined;
    let live = true;
    const check = () => {
      const t = accessTokenFromBrowser();
      fetcher(`/api/partner-messages?brand=${encodeURIComponent(bname)}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (!live) return;
          if (!j) { setLastMsg((m) => m || { count: 0 }); return; }
          const seen = readLocal(seenKey(bname)) || '';
          const other = team && !previewing ? 'brand' : 'ayna';
          const list = j.messages || [];
          setUnread(list.filter((m) => m.side === other && m.at > seen).length);
          setLastMsg(list.length ? { ...list[list.length - 1], count: list.length } : { count: 0 });
        })
        .catch(() => { if (live) setLastMsg((m) => m || { count: 0 }); });
    };
    check();
    const id = setInterval(check, 60000);
    return () => { live = false; clearInterval(id); };
  }, [msgsOn, view, bname, fetcher, team, previewing]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (brand) url.searchParams.set('brand', brand);
    url.searchParams.set('view', view);
    if (asBrand) url.searchParams.set('as', 'brand'); else url.searchParams.delete('as');
    for (const k of ['product', 'category', 'from', 'to']) { if (scope[k] && (k !== 'from' && k !== 'to' || scope.dates === 'custom')) url.searchParams.set(k, scope[k]); else url.searchParams.delete(k); }
    if (scope.dates && scope.dates !== 'all') url.searchParams.set('dates', scope.dates); else url.searchParams.delete('dates');
    window.history.replaceState(null, '', url);
  }, [brand, view, asBrand, scope]);
  // Each page gets its own browser tab title (WCAG 2.4.2).
  useEffect(() => { document.title = `${TITLE_OF[view] || 'Brand Studio'}${brand ? ` · ${brand}` : ''} · ayna Brand Studio`; }, [view, brand]);
  // First visit for a brand account: short setup. The team opens it from the toolbar.
  const autoOnboard = Boolean(intel && (!team || previewing) && intel.own.length && !obClosed && !onboardDone(bname));

  const go = useCallback((v0, opts) => {
    const v = ALIAS[v0] || v0;
    // A fix for one product opens its edit form right here, so nobody loses their place.
    if (v === 'edit' && opts?.sku) { setEditing({ sku: opts.sku, field: opts.field, section: opts.section }); track('partner_studio_edit_opened', { from: 'inline' }); return; }
    setEditFocus((v === 'edit' || v === 'recalls') && opts?.sku ? opts : null);
    setView(v); setMenu(false);
    track('partner_studio_module_viewed', { module: v });
    // Land on the part that was clicked: a section of the page, else the top.
    const section = opts?.section;
    window.scrollTo?.(0, 0);
    setTimeout(() => {
      const el = section ? document.getElementById(`sec-${section}`) : null;
      if (el) {
        el.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
        el.classList.add('is-target'); setTimeout(() => el.classList.remove('is-target'), 1800);
        el.setAttribute('tabindex', '-1'); el.focus?.({ preventScroll: true });
      } else document.getElementById('main')?.focus?.({ preventScroll: true });
    }, 80);
  }, []);

  const needName = me.loaded && !me.failed && !me.name;
  // "I'm interested" in checkout on ayna: a message in the brand's thread, so the team sees it.
  const interested = async () => {
    const t = accessTokenFromBrowser();
    try {
      const r = await fetcher('/api/partner-messages', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) }, body: JSON.stringify({ brand: bname, topic: 'other', body: 'We are interested in selling directly through checkout on ayna.' }) });
      if (r.status === 409) { setNameOpen(true); return false; }
      if (r.ok) track('partner_studio_checkout_interest');
      return r.ok;
    } catch { return false; }
  };
  const openProduct = (id) => { setDrawer(id); track('partner_studio_module_viewed', { module: 'product' }); };
  if (status !== 'ok' || !data || !intel) return <Gate status={status} denied={denied} onSignedIn={() => { setStatus(null); setDenied(null); setReload((n) => n + 1); }} />;
  const name = b.displayName || b.name;
  const teamNav = team && !previewing ? [...(data.features?.submissions ? [TEAM_NAV] : []), ...(data.features?.brandAccess ? [ACCESS_NAV] : []), ...(data.features?.allergyTerms ? [TERMS_NAV] : [])] : [];
  const section = [...NAV, MSG_NAV, ...teamNav].find((n) => n.views.includes(view));
  const watch = readWatch(bname); // re-read after setup closes

  let body;
  if (view === 'overview') body = <LiveOverviewPage fetcher={fetcher} liveOn={Boolean(data.features?.livePerformance)} range={(scope.dates || 'all') === 'all' ? null : dateRange} coverage={coverage} onInterest={msgsOn ? interested : undefined} data={fdata} intel={intel} go={go} edits={edits} lastMsg={msgsOn ? lastMsg : undefined} team={team && !previewing} openProduct={openProduct} onOpportunity={(o, kind) => track('partner_studio_action_updated', { status: kind || 'clicked', id: o.id })} />;
  else if (view === 'edit' || view === 'recalls') body = <ProductsPage key={`${bname}-${view}`} data={data} b={b} focus={editFocus} fetcher={fetcher} tab={view === 'recalls' ? 'recalls' : 'edit'} onFix={(sku) => setEditing({ sku })} />;
  else if (view === 'evidence') body = <EvidencePage intel={intel} go={go} review={data.claimReview} team={team && !previewing} reviewsOn={Boolean(data.features?.claimReviews)} fetcher={fetcher} onReviewed={() => setReload((n) => n + 1)} />;
  else if (view === 'matching') body = <MatchingPage intel={intel} go={go} />;
  else if (view === 'competitors') body = <CompetitorsPage data={fdata} intel={intel} watch={watch} />;
  else if (view === 'performance') body = <PerformancePage data={fdata} intel={intel} edits={edits} fetcher={fetcher} liveOn={Boolean(data.features?.livePerformance)} range={(scope.dates || 'all') === 'all' ? null : dateRange} dated={(scope.dates || 'all') !== 'all'} />;
  else if (view === 'reports') body = <ReportsPage data={fdata} intel={intel} edits={edits} team={team && !previewing} fetcher={fetcher} onExport={(kind) => track('partner_studio_export_downloaded', { kind })} />;
  else if (view === 'account') body = <AccountPage brand={bname} fetcher={fetcher} team={team && !previewing} free={!data.features?.billingEnforced} onBilling={(a) => track('partner_studio_billing_clicked', { action: a })} />;
  else if (view === 'messages') body = <MessagesPage brand={bname} name={name} intel={intel} fetcher={fetcher} team={team && !previewing} alerts={Boolean(data.features?.alerts)} onNeedName={() => setNameOpen(true)} onSend={() => track('partner_studio_message_sent')} />;
  else if (view === 'allergy' && team && data.features?.allergyTerms) body = <AllergyTermsPage fetcher={fetcher} />;
  else if (view === 'access' && team && data.features?.brandAccess) body = <div className="bs-page"><PageHead title="Brand access" sub="Who can open each brand's Studio." /><BrandAccess fetcher={fetcher} brands={data.brands || []} current={b.name} /></div>;
  else if (view === 'inbox' && team && data.features?.submissions) body = <div className="bs-page"><PageHead title="Brand responses" sub="Edits brands sent, ready for review." /><Inbox fetcher={fetcher} catalog={data.catalog} go={go} /></div>;
  else body = <OverviewPage data={fdata} intel={intel} go={go} edits={edits} />;

  const navButton = (n) => (
    <button key={n.id} type="button" className="ps-nav" aria-current={n.views.includes(view) ? 'page' : undefined} onClick={() => { if (n.id === 'messages') setUnread(0); go(n.views[0]); }}>
      <Icon name={n.icon} />{n.label}{n.id === 'messages' && unread ? <span className="bs-navbadge" aria-label={`${unread} unread`}>{unread}</span> : null}
    </button>
  );
  const nav = msgsOn ? [NAV[0], MSG_NAV, ...NAV.slice(1)] : NAV;

  return (
    <AnalyzeContext.Provider value={analyze}>
    <ProductCtx.Provider value={openProduct}>
    <div className={`ps bs${menu ? ' is-menu' : ''}`}>
      <a className="ps-skip" href="#main">Skip to main content</a>
      <div className="bs-mbar">
        <span><small>Brand Studio</small><b>{name}</b></span>
        <button type="button" aria-expanded={menu} aria-controls="bs-side" onClick={() => setMenu((m) => !m)}>{menu ? 'Close' : 'Menu'}</button>
      </div>
      <aside className="ps-side" id="bs-side" aria-label="Brand Studio">
        <div className="ps-logo"><b>ayna</b><span>Brand Studio</span><em className="ps-beta">beta</em></div>
        <div className="ps-brandpick">
          {data.brands.length === 1 ? (
            <><span className="ps-brandpick-k">Brand</span><b className="ps-brandpick-one">{name}</b></>
          ) : (
            <>
              <label htmlFor="ps-brand">Brand</label>
              <select id="ps-brand" value={b.name} onChange={(e) => { setBrand(e.target.value); track('partner_studio_brand_switched', { brand: e.target.value }); }}>
                <optgroup label="Brand partners">{data.brands.filter((x) => x.partner !== false).map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}</optgroup>
                <optgroup label="All brands on ayna">{data.brands.filter((x) => x.partner === false).map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}</optgroup>
              </select>
            </>
          )}
        </div>
        <nav aria-label="Sections" className="ps-navgroup">{nav.map(navButton)}<button type="button" className="ps-nav bs-nav-ask" onClick={() => { setAsking(true); track('partner_studio_ask_opened', { kind: 'side' }); }}><Icon name="spark" />Ask ayna</button></nav>
        {teamNav.length ? <nav aria-label="ayna team tools" className="ps-navgroup bs-teamnav"><span className="bs-navlabel">ayna team</span>{teamNav.map(navButton)}</nav> : null}
        <Account team={team} name={me.name} onEditName={me.failed ? undefined : () => setNameOpen(true)} onGuide={() => setOnboarding(true)} />
      </aside>
      <main className="ps-main" id="main" tabIndex={-1}>
        <div className="ps-toolbar">
          <SearchBox nav={[...nav, ...teamNav]} catalog={data.catalog || []} brand={b.brand || b.name} go={go} ask={(question) => { setAiRequest({ question }); setAsking(true); track('partner_studio_ask_opened', { kind: 'search' }); }} />
          <div className="ps-top-actions">
            {team ? <button type="button" className={`ps-btn ps-btn--sm${previewing ? ' is-previewing' : ''}`} aria-pressed={previewing} onClick={() => { setAsBrand((v) => !v); track('partner_studio_brand_preview', { on: !previewing }); }}>{previewing ? 'Brand view · Exit' : 'View as brand'}</button> : null}
            <button type="button" className="ps-btn ps-btn--ink" onClick={() => { setAsking(true); track('partner_studio_ask_opened'); }}>Ask ayna</button>
          </div>
        </div>
        {FILTER_VIEWS.includes(view) && !(view === 'evidence' && !productsOf(bname).length) ? <FilterBar noDates={NO_DATE_VIEWS.includes(view)} catalog={data.catalog} brand={bname} scope={{ ...scope, ...(scopedBase?.scope || {}) }} count={intel.own.length} coverage={coverage} today={todayIso} onChange={(s) => { setScope(s); track('partner_studio_filter_changed', { product: s.product ? 'one' : 'all', category: s.category || 'all', dates: s.dates || 'all' }); }} /> : null}
        <div className="ps-page" key={view}>{body}</div>
      </main>
      {needName || nameOpen ? <NameDialog current={me.name} required={needName} team={team && !previewing} onSave={(n) => me.save(n).then((saved) => { track('partner_studio_name_saved'); return saved; })} onClose={() => setNameOpen(false)} /> : null}
      {!needName && autoOnboard && !onboarding && !welcomed ? <Welcome brand={bname} name={me.name} products={intel.own.length} onStart={() => { setWelcomed(true); track('partner_studio_welcome', { action: 'start' }); }} onSkip={() => { setWelcomed(true); setObClosed(true); saveOnboarding(bname, readWatch(bname)); track('partner_studio_welcome', { action: 'skip' }); }} /> : null}
      {!needName && (onboarding || (autoOnboard && welcomed)) ? <Onboarding intel={intel} data={data} go={go} onClose={() => { setOnboarding(false); setObClosed(true); }} onStep={(s) => track('partner_studio_onboarding_step', { step: s })} /> : null}
      <AskAyna open={asking} onClose={() => setAsking(false)} data={data} b={b} view={view} pageTitle={section?.label || TITLE_OF[view]} filtersText="" fetcher={fetcher} asBrand={asBrand} request={aiRequest} onRequestDone={() => setAiRequest(null)} />
      {editing ? <EditDrawer data={data} b={b} focus={editing} fetcher={fetcher} onClose={() => setEditing(null)} onAll={() => { const f = editing; setEditing(null); setEditFocus(f); setView('edit'); window.scrollTo?.(0, 0); }} /> : null}
      {drawer ? <ProductDrawer id={drawer} data={data} brand={bname} go={go} onClose={() => setDrawer('')} onFilter={(id) => setScope((sc) => ({ ...sc, product: id, category: '' }))} /> : null}
    </div>
    </ProductCtx.Provider>
    </AnalyzeContext.Provider>
  );
}
