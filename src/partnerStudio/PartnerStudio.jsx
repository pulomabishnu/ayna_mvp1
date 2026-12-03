/**
 * ayna Partner Studio (Phase 1, private preview).
 * Seven sections: Overview, Products, Shopper activity, Competitors,
 * Recommendations, Reports, Plan and billing (plus a team-only Brand responses inbox when
 * submissions are on). All data comes from GET /api/partner-studio, which is
 * feature-flagged and checks who may see which brand on the server.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Icon, Drawer, SyntheticBadge } from './ui.jsx';
import { Actions } from './actionsBoard.jsx';
import { Products } from './productsView.jsx';
import { Market } from './marketView.jsx';
import { Overview } from './overviewView.jsx';
import { Discovery } from './discoveryView.jsx';
import { Brief } from './briefView.jsx';
import { Billing } from './billingView.jsx';
import { Inbox } from './inboxView.jsx';
import { BrandAccess } from './accessView.jsx';
import { InfoGaps } from './infoGapView.jsx';
import { Retail } from './retailView.jsx';
import { Advantage } from './advantageView.jsx';
import { Needs } from './needsView.jsx';
import { Recalls } from './recallsView.jsx';
import { Evidence, Claims, Share, Losses, Competitors, Feed, Reports, OutOfScope } from './views.jsx';
import { inScope } from './format.js';
import { accessTokenFromBrowser, readLocal, writeLocal } from './auth.js';
import { initPartnerAnalytics, track } from './analytics.js';
import { rollupCsv } from './csv.js';
import { getSupabaseClient } from '../utils/supabaseClient.js';
import { brandWouldBeHidden, minPeople } from './engine/privacy.js';
import { EditInfo } from './editView.jsx';
import { FilterBar } from './filterBar.jsx';
import { TrafficStrip } from './trafficView.jsx';
import { SearchBox } from './searchBox.jsx';
import { applyFilters, DEFAULT_FILTERS, filtersFor, filterSummary } from './engine/filters.js';
import { ENG_RANGE } from './engine/engagement.js';
import { AskAyna } from './askAyna.jsx';
import { AnalyzeContext, textOf } from './askContext.js';

// Basic plan ($39/mo): six sections. Pages that belong together sit under one
// menu item with tabs; the action plan and updates open from the Overview.
const NAV = [
  { id: 'overview', label: 'Overview', icon: 'overview', views: ['overview'] },
  { id: 'products', label: 'Products', icon: 'box', views: ['edit', 'readiness', 'recalls'], tabs: [['edit', 'Your products'], ['recalls', 'FDA recall check']] },
  { id: 'activity', label: 'Shopper activity', icon: 'reports', views: ['products', 'discovery'], tabs: [['products', 'By product'], ['discovery', 'How shoppers find you']] },
  { id: 'market', label: 'Competitors', icon: 'competitors', views: ['competitors', 'advantage', 'infogaps', 'retail', 'market'], tabs: [['competitors', 'Compare products'], ['advantage', 'Strengths and gaps'], ['retail', 'Where they sell'], ['market', 'Category opportunities']] },
  { id: 'share', label: 'Recommendations', icon: 'share', views: ['losses', 'share', 'needs'], tabs: [['losses', 'Why not selected'], ['share', 'Selection share'], ['needs', 'By shopper need']] },
  { id: 'brief', label: 'Reports', icon: 'doc', views: ['brief', 'reports'], tabs: [['brief', 'Product brief'], ['reports', 'Data and methods']] },
  { id: 'billing', label: 'Plan and billing', icon: 'tag', views: ['billing'] },
];
// Old page names still open the page that replaced them (links, bookmarks, actions).
const ALIAS = { readiness: 'edit', infogaps: 'advantage' };
const TEAM_NAV = { id: 'inbox', label: 'Brand responses', icon: 'doc', views: ['inbox'] };
const ACCESS_NAV = { id: 'access', label: 'Brand access', icon: 'competitors', views: ['access'] };
// Pages built from the whole catalog work for every brand; the rest need the recommendation benchmark.
const OPEN_TO_ALL = ['overview', 'products', 'discovery', 'readiness', 'infogaps', 'edit', 'market', 'retail', 'recalls', 'actions', 'feed', 'reports', 'brief', 'billing', 'inbox', 'access'];
const TITLE_OF = { overview: 'Overview', products: 'Shopper activity', market: 'Competitors', competitors: 'Competitors', share: 'Recommendations', losses: 'Recommendations', reports: 'Reports', brief: 'Reports', discovery: 'Shopper activity', readiness: 'Products', billing: 'Plan and billing', inbox: 'Brand responses', access: 'Brand access', infogaps: 'Competitors', edit: 'Products', advantage: 'Competitors', retail: 'Competitors', recalls: 'Products', needs: 'Recommendations', actions: 'Action plan', feed: 'Updates on your products', claims: 'Competitor content & positioning', evidence: 'Product information' };
const SUBTITLE = {
  overview: 'What to do next, and how your products are doing.',
  products: 'Views and clicks for each product.',
  market: 'Categories and brands shoppers look at most.',
  actions: 'What to fix next, most useful first.',
  evidence: 'What your listings include compared with similar products.',
  claims: 'What your product pages say compared with competitors. Quoted as written.',
  share: 'How often ayna selects your products for test shoppers.',
  losses: 'Why your products weren’t selected for test shoppers.',
  competitors: 'Your product next to similar ones.',
  feed: 'Reviews, fact checks and changes on your products.',
  reports: 'Export your numbers and see how they’re calculated.',
  brief: 'A one-page summary you can download.',
  discovery: 'How shoppers reach your products.',
  readiness: 'Which product facts are on file, and what’s missing.',
  billing: 'Your plan and how commission would work.',
  inbox: 'Responses brands sent from their action plan.',
  access: 'Invite brand people and see who can open which brand. Only the ayna team sees this page.',
  infogaps: 'Each listing field, and how often similar products fill it.',
  edit: 'What ayna shows for each product. Change anything that’s out of date.',
  advantage: 'Where your listings are ahead or behind.',
  retail: 'Where similar products are sold.',
  recalls: 'Your products checked against FDA recalls.',
  needs: 'Who gets selected for each shopper need.',
};

const DENIED = {
  not_team_domain: 'Partner Studio is for @aynahealth.co accounts. Sign in below with your ayna work email.',
  unconfirmed: 'This email isn’t confirmed yet. Open the confirmation link ayna sent you, then reload.',
  not_listed: 'This account isn’t on the Partner Studio admin list for this deploy. Ask whoever manages Vercel to add it to ADMIN_EMAILS.',
  no_brand_access: 'This account doesn’t have access to a brand in Partner Studio yet. Ask your ayna contact to invite this email.',
};

/** Sign in right here, so she never leaves this page. Google comes back here too (src/utils/authReturn.js). */
function SignIn({ onDone, switching }) {
  const supabase = getSupabaseClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  if (!supabase) return <a className="ps-btn ps-btn--ink" href="/">Sign in on the main site</a>;
  const field = { border: '1px solid rgba(62,39,35,.25)', borderRadius: 12, padding: '10px 12px', background: '#fff8dc', minHeight: 44, width: '100%', boxSizing: 'border-box', font: 'inherit' };
  const google = async () => {
    setError(''); setBusy('google');
    try {
      if (switching) await supabase.auth.signOut();
      const { error: e } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/auth/callback`, queryParams: { prompt: 'select_account' } } });
      if (e) throw e;
    } catch (e) { setError(e?.message || 'Couldn’t start Google sign-in.'); setBusy(''); }
  };
  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy('email');
    try {
      if (switching) await supabase.auth.signOut();
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (err) throw err;
      onDone();
    } catch (err) { setError(err?.message || 'Couldn’t sign in. Check your email and password.'); }
    setBusy('');
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <button type="button" className="ps-btn ps-btn--ink" onClick={google} disabled={Boolean(busy)} style={{ justifyContent: 'center', width: '100%' }}>{busy === 'google' ? 'Opening Google…' : 'Continue with Google'}</button>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input type="email" autoComplete="email" required placeholder="you@yourbrand.com" aria-label="Work email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
        <input type="password" autoComplete="current-password" required placeholder="Password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={field} />
        <button type="submit" className="ps-btn" disabled={Boolean(busy)} style={{ justifyContent: 'center', width: '100%' }}>{busy === 'email' ? 'Signing in…' : 'Sign in with email'}</button>
      </form>
      {error ? <p className="ps-small" role="alert" style={{ color: '#3e2723', fontWeight: 700 }}>{error}</p> : null}
    </div>
  );
}

function Gate({ status, denied, onSignedIn }) {
  const copy = {
    401: ['Sign in to Partner Studio', 'Use the email ayna invited you with.'],
    403: ['No access yet', 'This account isn’t set up for Partner Studio yet. Ask your ayna contact to add this email.'],
    404: ['Not available yet', 'Partner Studio isn’t open on this site yet.'],
    503: ['Data is on its way', 'Your first data refresh isn’t ready yet. Check back soon.'],
    error: ['Couldn’t load your data', 'Something went wrong on our side. Refresh the page in a minute.'],
  }[status] || ['Loading', 'Getting your latest numbers…'];
  const switching = status === 403 && denied?.reason === 'not_team_domain';
  return (
    <main className="ps-gate">
      <div className="ps-card ps-card--plain" role={status ? 'alert' : 'status'} style={{ width: 'min(440px, 100%)' }}>
        <span className="ps-num" style={{ fontSize: 30 }}>ayna</span>
        <h1 style={{ fontFamily: "'ayna Display','Bricolage Grotesque',sans-serif" }}>{copy[0]}</h1>
        <p>{copy[1]}</p>
        {status === 403 && denied?.reason ? (
          <p className="ps-callout">
            {denied.email ? <span>Signed in as <b>{denied.email}</b>.</span> : null}
            <span>{DENIED[denied.reason] || DENIED.not_listed}</span>
          </p>
        ) : null}
        {status === 401 || switching ? <SignIn onDone={onSignedIn} switching={switching} /> : null}
      </div>
    </main>
  );
}


/** Who is signed in, and a way out. Every SaaS account area has this; brands share devices. */
function Account({ team }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data: d }) => setEmail(d?.user?.email || '')).catch(() => {});
  }, []);
  const signOut = async () => {
    setBusy(true);
    try { await getSupabaseClient()?.auth.signOut(); } catch { /* reload anyway */ }
    window.location.reload();
  };
  return (
    <div className="ps-account">
      <span className="ps-account-av" aria-hidden="true">{(email || '?').slice(0, 1).toUpperCase()}</span>
      <span className="ps-account-t">
        <b title={email}>{email || 'Signed in'}</b>
        <small>{team ? 'ayna team' : 'Brand account'}</small>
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
    return v && TITLE_OF[v] ? (ALIAS[v] || v) : 'overview';
  });
  const [cat, setCat] = useState('');
  const [source, setSource] = useState(null);
  const [actionMap, setActionMap] = useState({});
  const [ackMap, setAckMap] = useState({});
  const [asking, setAsking] = useState(false);
  const [aiRequest, setAiRequest] = useState(null);
  // The toolbar already has Ask ayna; the floating button appears once the toolbar scrolls away.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const on = () => setScrolled(window.scrollY > 160); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);
  const analyze = useCallback((req) => { setAiRequest(req); setAsking(true); track('partner_studio_ask_opened', { kind: 'analyze' }); }, []);
  const [filters, setFilters] = useState(() => { const q = new URLSearchParams(window.location.search); return { ...DEFAULT_FILTERS, period: q.get('period') || 'all', category: q.get('cat') || '', compare: q.get('compare') || 'all' }; });
  const [reload, setReload] = useState(0);
  // Team only: preview exactly what a brand account would be served (the server applies the same rules).
  const [asBrand, setAsBrand] = useState(() => new URLSearchParams(window.location.search).get('as') === 'brand');

  useEffect(() => { initPartnerAnalytics(); track('partner_studio_opened'); }, []);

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
          if (!cancelled) setStatus([401, 403, 404, 503].includes(res.status) ? res.status : 'error');
          return;
        }
        const json = await res.json();
        if (cancelled) return;
        setData(json);
        setStatus('ok');
        if (!brand) setBrand(json.brand.name);
      })
      .catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [brand, asBrand, fetcher, reload]);

  const b = data?.brand;
  const bname = b?.name || '';
  const actionState = useMemo(() => actionMap[bname] ?? (bname ? readLocal(`ps-actions:${bname}`) : {}), [actionMap, bname]);
  const ack = useMemo(() => ackMap[bname] ?? (bname ? readLocal(`ps-ack:${bname}`) : {}), [ackMap, bname]);
  const catEff = b?.categories?.some((x) => x.id === cat) ? cat : b?.categories?.[0]?.id || '';

  useEffect(() => {
    const url = new URL(window.location.href);
    if (brand) url.searchParams.set('brand', brand);
    url.searchParams.set('view', view);
    if (asBrand) url.searchParams.set('as', 'brand'); else url.searchParams.delete('as');
    for (const [k, q, d] of [['period', 'period', 'all'], ['category', 'cat', ''], ['compare', 'compare', 'all']]) {
      if (filters[k] && filters[k] !== d) url.searchParams.set(q, filters[k]); else url.searchParams.delete(q);
    }
    window.history.replaceState(null, '', url);
  }, [brand, view, asBrand, filters]);
  // Each page gets its own browser tab title (WCAG 2.4.2), so tabs and history say where you are.
  useEffect(() => { document.title = `${TITLE_OF[view] || 'Partner Studio'}${brand ? ` · ${brand}` : ''} · ayna Partner Studio`; }, [view, brand]);

  const [editFocus, setEditFocus] = useState(null);
  const go = useCallback((v0, opts) => { const v = ALIAS[v0] || v0; setEditFocus(v === 'edit' && opts?.sku ? opts : null); setView(v); track('partner_studio_module_viewed', { module: v }); window.scrollTo?.(0, 0); }, []);
  const setAction = useCallback((id, s) => {
    const next = { ...actionState, [id]: s };
    writeLocal(`ps-actions:${bname}`, next);
    setActionMap((m) => ({ ...m, [bname]: next }));
    track('partner_studio_action_updated', { status: s });
  }, [actionState, bname]);
  const setAck = useCallback((id) => {
    const next = { ...ack, [id]: true };
    writeLocal(`ps-ack:${bname}`, next);
    setAckMap((m) => ({ ...m, [bname]: next }));
  }, [ack, bname]);
  const openSource = useCallback((r) => { setSource(r); track('partner_studio_source_opened', { module: view }); }, [view]);
  const closeSource = useCallback(() => setSource(null), []);
  const onExport = useCallback(() => {
    const blob = new Blob([rollupCsv(data)], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ayna-partner-studio-${String(b?.name || 'brand').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${data.run.runId}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    track('partner_studio_export_downloaded', { kind: 'csv' });
  }, [data, b]);

  // A page applies only the filters it shows; the rest stay at their defaults (whole window, every category).
  const fdata = useMemo(() => {
    const on = filtersFor(view);
    const f = Object.fromEntries(Object.keys(DEFAULT_FILTERS).map((k) => [k, on.includes(k) ? filters[k] : DEFAULT_FILTERS[k]]));
    return applyFilters(data, bname, f);
  }, [data, bname, filters, view]);

  if (status !== 'ok' || !data) return <Gate status={status} denied={denied} onSignedIn={() => { setStatus(null); setDenied(null); setReload((n) => n + 1); }} />;
  const scoped = inScope(b);
  const name = b.displayName || b.name;
  const team = data.access !== 'brand';
  const previewing = team && data.privacy?.view === 'brand';
  const nav = team && !previewing ? [...NAV, ...(data.features?.submissions ? [TEAM_NAV] : []), ...(data.features?.brandAccess ? [ACCESS_NAV] : [])] : NAV;
  const section = nav.find((n) => n.views.includes(view));

  let body;
  if (!scoped && !OPEN_TO_ALL.includes(view)) body = <OutOfScope b={b} go={go} />;
  else if (view === 'overview') body = <Overview data={fdata} b={b} go={go} actionState={actionState} features={data.features} fetcher={fetcher} catalogAll={data.catalog} filterBar={<FilterBar view={view} value={filters} onChange={(f) => { setFilters(f); track('partner_studio_filter_changed', { period: f.period, compare: f.compare, category: Boolean(f.category), product: Boolean(f.product) }); }} catalog={data.catalog} brand={b.name} />} />;
  else if (view === 'products') body = <Products data={fdata} b={b} go={go} />;
  else if (view === 'discovery') body = <Discovery data={fdata} b={b} go={go} />;
  else if (view === 'brief') body = <Brief data={fdata} b={b} actionState={actionState} />;
  else if (view === 'billing') body = <Billing data={fdata} b={b} team={team && !previewing} />;
  else if (view === 'edit') body = <EditInfo data={data} b={b} focus={editFocus} fetcher={fetcher} />;
  else if (view === 'advantage') body = <><Advantage data={fdata} b={b} go={go} /><details className="ps-fold"><summary>Listing fields compared with similar products</summary><InfoGaps data={fdata} b={b} go={go} embedded /></details></>;
  else if (view === 'retail') body = <Retail data={fdata} b={b} />;
  else if (view === 'recalls') body = <Recalls b={b} fetcher={fetcher} />;
  else if (view === 'needs') body = <Needs data={data} b={b} go={go} />;
  else if (view === 'access' && team && data.features?.brandAccess) body = <BrandAccess fetcher={fetcher} brands={data.brands || []} current={b.name} />;
  else if (view === 'inbox' && team && data.features?.submissions) body = <div className="ps-bento"><Inbox fetcher={fetcher} catalog={data.catalog} go={go} /></div>;
  else if (view === 'market') body = <Market data={fdata} b={b} go={go} />;
  else if (view === 'actions') body = <Actions b={b} actionState={actionState} setAction={setAction} go={go} features={data.features} fetcher={fetcher} />;
  else if (view === 'evidence') body = <Evidence data={data} b={b} openSource={openSource} />;
  else if (view === 'claims') body = <Claims data={data} b={b} />;
  else if (view === 'share') body = <Share data={data} b={b} cat={catEff} setCat={setCat} go={go} />;
  else if (view === 'losses') body = <Losses data={data} b={b} cat={catEff} setCat={setCat} go={go} />;
  else if (view === 'competitors') body = <Competitors b={b} data={data} />;
  else if (view === 'feed') body = <Feed b={b} ack={ack} setAck={setAck} />;
  else body = <><Reports data={data} b={b} onExport={onExport} /><div className="ps-bento ps-gap-top"><TrafficStrip traffic={fdata.traffic} period={fdata.period} /></div></>;

  return (
    <AnalyzeContext.Provider value={analyze}>
    <div className="ps">
      <a className="ps-skip" href="#main">Skip to main content</a>
      <aside className="ps-side" aria-label="Partner Studio">
        <div className="ps-logo"><b>ayna</b><span>Partner Studio</span></div>
        <div className="ps-brandpick">
          {data.brands.length === 1 ? (
            <>
              <span className="ps-brandpick-k">Brand</span>
              <b className="ps-brandpick-one">{b.displayName || b.name}</b>
            </>
          ) : (
            <>
          <label htmlFor="ps-brand">Brand</label>
          <select id="ps-brand" value={b.name} onChange={(e) => { setBrand(e.target.value); setFilters((f) => ({ ...f, product: '' })); track('partner_studio_brand_switched', { brand: e.target.value }); }}>
            <optgroup label="Brand partners">{data.brands.filter((x) => x.partner !== false).map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}</optgroup>
            <optgroup label="All brands on ayna">{data.brands.filter((x) => x.partner === false).map((x) => <option key={x.name} value={x.name}>{x.name}</option>)}</optgroup>
          </select>
            </>
          )}
        </div>
        <nav aria-label="Sections" className="ps-navgroup">
          {nav.map((n) => (
            <button key={n.id} type="button" className="ps-nav" aria-current={n.views.includes(view) ? 'page' : undefined} onClick={() => go(n.views[0])}>
              <Icon name={n.icon} />{n.label}
            </button>
          ))}
        </nav>
        <Account team={team} />
      </aside>
      <main className="ps-main" id="main">
        <div className="ps-toolbar">
          <SearchBox nav={nav} catalog={data.catalog || []} brand={b.brand || b.name} go={go} ask={(question) => { setAiRequest({ question }); setAsking(true); track('partner_studio_ask_opened', { kind: 'search' }); }} />
          <div className="ps-top-actions">
            {team ? (
              <button type="button" className={`ps-btn ps-btn--sm${previewing ? ' ps-btn--ink' : ''}`} aria-pressed={previewing} onClick={() => { setAsBrand((v) => !v); track('partner_studio_brand_preview', { on: !previewing }); }}>
                {previewing ? 'Back to team view' : 'Preview brand view'}
              </button>
            ) : null}
            <SyntheticBadge text={`Data to ${ENG_RANGE.split(' to ')[1]}`} />
            {!['inbox', 'access', 'edit', 'billing'].includes(view) ? <button type="button" className="ps-btn" onClick={() => analyze({ title: view === 'overview' ? `${name} overview` : (section?.tabs?.find(([id]) => id === view)?.[1] || TITLE_OF[view]), text: textOf(document.getElementById('main')) })}>Explain this page</button> : null}
            <button type="button" className="ps-btn ps-btn--ink" onClick={() => { setAsking(true); track('partner_studio_ask_opened'); }}>Ask ayna</button>
          </div>
        </div>
        <header className="ps-top">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1>{TITLE_OF[view]}</h1>
            <p className="ps-muted">{SUBTITLE[view]}</p>
          </div>
        </header>
        {previewing ? <p className="ps-callout ps-preview-note" role="status">Brand preview: what {name} sees.{minPeople(data) > 0 ? ` Activity shows only with ${minPeople(data)}+ people.` : ''}</p> : null}
        {!previewing && team && brandWouldBeHidden(data) ? <p className="ps-small ps-muted ps-preview-note">Team view. {name} would see activity numbers as private: fewer than {minPeople(data)} different people are behind them.</p> : null}
        {section?.tabs ? (
          <div className="ps-subtabs" role="tablist" aria-label={section.label}>
            {section.tabs.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={view === id} className="ps-subtab" onClick={() => go(id)}>{label}</button>)}
          </div>
        ) : null}
        {view === 'overview' ? null : <FilterBar view={view} value={filters} onChange={(f) => { setFilters(f); track('partner_studio_filter_changed', { period: f.period, compare: f.compare, category: Boolean(f.category), product: Boolean(f.product) }); }} catalog={data.catalog} brand={b.name} />}
        <div className="ps-page" key={view}>{body}</div>
      </main>
      <AskAyna open={asking} onClose={() => setAsking(false)} data={data} b={b} view={view} pageTitle={section?.tabs?.find(([id]) => id === view)?.[1] || TITLE_OF[view]} filtersText={filtersFor(view).length ? filterSummary(fdata) : ''} fetcher={fetcher} asBrand={asBrand} request={aiRequest} onRequestDone={() => setAiRequest(null)} />
      {!asking && scrolled ? <button type="button" className="ps-ai-fab" onClick={() => { setAsking(true); track('partner_studio_ask_opened'); }}>Ask ayna</button> : null}
      {source ? (
        <Drawer title={source.name} onClose={closeSource}>
          <div className="ps-item"><strong>ayna review record</strong><span className="ps-small">{source.qa.label}{source.qa.at ? ` · ${source.qa.at}` : ''}</span><span className="ps-small">{source.qa.by || 'Not reviewed yet'}</span></div>
          <h3>Sources on file</h3>
          <ul className="ps-list">
            {source.sources.map((s, i) => <li key={i} className="ps-item"><a href={s.url} target="_blank" rel="noreferrer"><strong>{s.title}</strong></a><span className="ps-small">{s.type ? s.type.replace(/_/g, ' ') : 'source'}{s.supports ? ` · supports: ${s.supports}` : ''}</span></li>)}
            {!source.sources.length ? <li className="ps-item">No sources logged.</li> : null}
          </ul>
          <p className="ps-small ps-muted">Trial registrations are registration records, not proof of results. A clearance is not evidence for every marketing claim.</p>
          <a className="ps-btn ps-btn--ink" href={`mailto:team@aynahealth.co?subject=${encodeURIComponent(`Partner Studio correction: ${source.name}`)}`}>Request a correction</a>
        </Drawer>
      ) : null}
    </div>
    </AnalyzeContext.Provider>
  );
}
