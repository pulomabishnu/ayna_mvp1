/* Apply for Brand Studio: a public form at /brand-studio/apply. No sign-in. The ayna team gets
   the application in Brand access and an email; nothing is emailed to the brand. */
import React, { useState } from 'react';

const CATEGORIES = ['Period care', 'Intimate care', 'Sexual wellness', 'Fertility and pregnancy', 'Postpartum', 'Menopause', 'Pelvic floor and bladder', 'Supplements', 'Skin and hair', 'Devices and tests', 'Services or apps', 'Other'];
const COUNTS = ['1 to 5', '6 to 20', '21 to 50', 'More than 50'];
const ERR = {
  brand_required: 'Add your brand name.',
  name_required: 'Add your name.',
  bad_email: 'Check your email address.',
  bad_website: 'Check your website address.',
  categories_required: 'Pick at least one product type.',
  rate_limited: 'Too many applications from here. Try again in an hour.',
};

export function ApplyPage({ fetcher = fetch }) {
  const [f, setF] = useState({ brand: '', website: '', name: '', email: '', title: '', categories: [], productCount: '', sellsAt: '', message: '', company: '' });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const toggle = (c) => setF((x) => ({ ...x, categories: x.categories.includes(c) ? x.categories.filter((y) => y !== c) : [...x.categories, c] }));
  const submit = async (e) => {
    e.preventDefault();
    const miss = !f.brand.trim() ? 'brand_required' : f.name.trim().length < 2 ? 'name_required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) ? 'bad_email' : !f.categories.length ? 'categories_required' : '';
    if (miss) { setErr(ERR[miss]); return; }
    setBusy(true); setErr('');
    try {
      const r = await fetcher('/api/brand-applications', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(ERR[j.error] || 'Your application was not sent. Try again.');
      setDone(true);
      window.scrollTo?.(0, 0);
    } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <div className="bs bs-applywrap">
      <main className="bs-apply" id="main">
        <a className="bs-apply-logo" href="/for-brands"><b>ayna</b> <span>Brand Studio</span> <em className="ps-beta">beta</em></a>
        {done ? (
          <section className="bs-card bs-apply-done" role="status">
            <h1>Thanks, we got it.</h1>
            <p>The ayna team reviews every application and will email {f.email} within a few business days.</p>
            <p className="bs-small"><a href="/">Back to ayna</a> · <a href="/brand-studio">Already invited? Sign in</a></p>
          </section>
        ) : (
          <>
            <header className="bs-apply-h">
              <h1>Apply for Brand Studio</h1>
              <p>See how shoppers find your products on ayna, what holds them back, and what to fix first.</p>
              <ul className="bs-checks">
                <li>Who each product can be recommended to, and why</li>
                <li>How you compare with similar products</li>
                <li>Real shopper activity, plus messages with the ayna team</li>
              </ul>
              {/* Same wording as the Account page, so the price never reads differently in two places. */}
              <p className="bs-apply-price"><b>Free during early access.</b> Later $39 per month; we’ll tell you before anything changes. No card needed.</p>
            </header>
            <form className="bs-card bs-apply-form" onSubmit={submit} noValidate>
              <div className="bs-apply-grid">
                <label>Brand name<input className="bs-input" required value={f.brand} onChange={set('brand')} autoComplete="organization" maxLength={120} /></label>
                <label>Website<input className="bs-input" value={f.website} onChange={set('website')} placeholder="yourbrand.com" inputMode="url" maxLength={300} /></label>
                <label>Your name<input className="bs-input" required value={f.name} onChange={set('name')} autoComplete="name" maxLength={80} /></label>
                <label>Work email<input className="bs-input" type="email" required value={f.email} onChange={set('email')} autoComplete="email" maxLength={254} /></label>
                <label>Your role<input className="bs-input" value={f.title} onChange={set('title')} placeholder="Founder, Head of Growth…" autoComplete="organization-title" maxLength={80} /></label>
                <label>How many products?
                  <select className="bs-select" value={f.productCount} onChange={set('productCount')}>
                    <option value="">Choose</option>
                    {COUNTS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </label>
              </div>
              <fieldset className="bs-apply-cats">
                <legend>What do you make? <span className="bs-muted">Pick all that apply</span></legend>
                {CATEGORIES.map((c) => <label key={c} className={f.categories.includes(c) ? 'is-on' : ''}><input type="checkbox" checked={f.categories.includes(c)} onChange={() => toggle(c)} />{c}</label>)}
              </fieldset>
              <label>Where do you sell?<input className="bs-input" value={f.sellsAt} onChange={set('sellsAt')} placeholder="Your site, Amazon, Target…" maxLength={300} /></label>
              <label>Anything else? <span className="bs-muted">Optional</span><textarea className="bs-input" rows={3} value={f.message} onChange={set('message')} maxLength={2000} /></label>
              <label className="bs-hp" aria-hidden="true">Company<input tabIndex={-1} autoComplete="off" value={f.company} onChange={set('company')} /></label>
              {err ? <p className="bs-apply-err" role="alert">{err}</p> : null}
              <div className="bs-actions">
                <button type="submit" className="bs-btn is-ink" disabled={busy}>{busy ? 'Sending…' : 'Apply'}</button>
                <a className="bs-link" href="/brand-studio">Already invited? Sign in</a>
              </div>
              <p className="bs-small">By applying you agree to ayna’s <a href="/terms-of-use">Terms</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
