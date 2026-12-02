/* Monthly brand brief: one printable page that pulls the headline numbers from
   every section. Real activity and the simulation stay in separate blocks. */
import React, { useState } from 'react';
import { Empty } from './ui.jsx';
import { rangeOf } from './engine/filters.js';
import { pct } from './engine/market.js';
import { buildBrief, briefText, briefCsv, short } from './engine/brief.js';
import { minPeople } from './engine/privacy.js';
import { GAP_NAME } from './engine/readiness.js';

// Names only the routes that brought someone, so the sentence never lists zeros.
function foundText(me) {
  const parts = [['through search', me.search], ['by browsing', me.browse], ['some other way', me.other]].filter(([, n]) => n > 0);
  if (!parts.length) return 'No one found your products on the website in this period.';
  const who = (n) => `${n} ${n === 1 ? 'person' : 'people'}`;
  if (parts.length === 1) return `On the website, ${parts[0][1] > 1 ? 'all ' : ''}${who(parts[0][1])} found your products ${parts[0][0]}.`;
  return `On the website, ${parts.map(([t, n]) => `${who(n)} ${t}`).join(', ').replace(/, ([^,]*)$/, ' and $1')} found your products.`;
}

export function Brief({ data, b, actionState }) {
  const [copied, setCopied] = useState(false);
  const x = buildBrief(data, b, actionState);
  const privateNote = `Private until at least ${minPeople(data)} different people are behind these numbers. The rule is the same for every brand.`;
  if (!x.s.products.length) return <Empty title={`${x.name} has no products listed on ayna yet`}>The brief fills in once products are listed.</Empty>;
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const download = () => {
    const blob = new Blob([briefCsv(x)], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ayna-brief-${String(x.brand).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(briefText(x)); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return (
    <>
      <div className="ps-brief-bar">
        <details className="ps-menu">
          <summary className="ps-btn ps-btn--ink">Download brief</summary>
          <div className="ps-menu-pop">
            <button type="button" onClick={() => window.print()}>PDF (print)</button>
            <button type="button" onClick={download}>CSV</button>
            <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy as text'}</button>
          </div>
        </details>
      </div>
      <article className="ps-brief" aria-label={`${x.name} brief`}>
        <header className="ps-brief-head">
          <div><span className="ps-small">ayna Partner Studio</span><h2>{x.name} product brief</h2><span className="ps-small ps-muted">{rangeOf(data)} · prepared {today}</span></div>
        </header>
        {x.summary?.length ? (
          <section className="ps-brief-sec ps-brief-sum">
            <h3>In short</h3>
            <ul>{x.summary.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        ) : null}
        <section className="ps-brief-sec">
          <h3>Next action</h3>
          {x.actions.length ? <ol>{x.actions.map((a) => <li key={a.id}><b>{a.title}</b><span className="ps-small"> {a.action}</span></li>)}</ol> : <p>Nothing needs attention right now.</p>}
        </section>
        {x.hidden ? (
          <section className="ps-brief-sec">
            <h3>Real activity on ayna</h3>
            <p>{privateNote}</p>
          </section>
        ) : (
          <>
        <section className="ps-brief-sec">
          <h3>Real activity on ayna</h3>
          <div className="ps-brief-nums">
            <div><b>{x.s.tot.opened}</b><span>product views</span></div>
            <div><b>{x.s.tot.buy}</b><span>clicks to retailer</span></div>
            <div><b>{x.s.tot.detail}</b><span>website page views</span></div>
            <div><b>{x.s.tot.seen}</b><span>times shown in the app’s Explore tab</span></div>
          </div>
          <p>{x.top ? `${short(x.top.name, x.name)} was viewed most (${x.top.opened}).` : 'No product views yet.'} {x.bestCat && x.bestCat.myOpened ? `You have ${pct(x.bestCat.myShare)} of product views in ${x.bestCat.label.toLowerCase()}.` : ''}</p>
        </section>
        <section className="ps-brief-sec">
          <h3>How shoppers found you</h3>
          <p>{foundText(x.d.me)} {x.d.peers.searchShare != null && x.d.me.total >= 10 ? `Other brands in your categories get ${pct(x.d.peers.searchShare)} of views from search.` : ''}</p>
        </section>
          </>
        )}
        <section className="ps-brief-sec">
          <h3>Product status</h3>
          <p>{x.r.score != null ? `${x.r.score}% of listing checks passed.` : 'Not checked yet.'} {x.r.gaps.length ? `To fix: ${x.r.gaps.slice(0, 3).map((g) => `${(GAP_NAME[g.key] || g.label).toLowerCase()} (${g.products.length} ${g.products.length === 1 ? 'product' : 'products'})`).join(', ')}.` : 'No open gaps.'}</p>
        </section>
        <section className="ps-brief-sec ps-brief-sim">
          <h3>Product match simulation <span className="ps-sim-label">Simulation only</span></h3>
          {x.recs.length ? <ul>{x.recs.map((rc) => <li key={rc.id}>{rc.label}: {rc.mine} selections, {Math.round(rc.share ?? 0)}% of top-3 spots across {rc.shoppers} test shoppers.</li>)}</ul> : <p>Your products aren’t in the simulation yet.</p>}
          <p className="ps-small ps-muted">Simulated. Not real shoppers, sales or clinical suitability.</p>
        </section>
        <footer className="ps-small ps-muted">Counts are different people per product, ayna team accounts and bots excluded. Small numbers: read them as direction, not proof. Partner status never changes rankings or recommendations.</footer>
      </article>
    </>
  );
}
