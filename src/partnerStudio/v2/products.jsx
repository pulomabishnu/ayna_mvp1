/* Your products: listing quality (score, parts and fixes), the listing editor (reviewed by the
   ayna team) and the live FDA recall check. */
import React, { useState } from 'react';
import { PageHead, Segmented, Card, Stat, ProductLink, Insight, InfoTip } from './ui.jsx';
import { EditInfo } from '../editView.jsx';
import { Recalls } from '../recallsView.jsx';
import { brandQuality, qualityLabel, PARTS } from '../engine/listingQuality.js';
import { shortName } from '../engine/intel.js';

const TONE = { Excellent: 'is-sky', Good: 'is-sky', Fair: 'is-butter', 'Needs work': 'is-pink' };

function Quality({ data, brand, onFix }) {
  const q = brandQuality(data.catalog || [], brand);
  if (!q.rows.length) return null;
  const weak = q.rows.filter((r) => r.score < 70).length;
  const top = q.rows.flatMap((r) => r.fixes.slice(0, 1).map((f) => ({ ...f, id: r.id, name: r.name }))).sort((a, b) => b.gain - a.gain)[0];
  return (
    <div className="bs-vstack">
      <div className="bs-row3">
        <Stat label="Average listing quality" value={`${q.average}`} caption={`${qualityLabel(q.average)} · out of 100`} def="A 0 to 100 score for how complete each listing is on ayna: shopper information (35 points), safety facts (35, counting only the facts that matter in your category), where to buy (15) and evidence on the product page (15). Products without claim research yet are scored on the other three parts. It measures completeness, never whether a product works." />
        <Stat label="Category average" value={q.categoryAverage == null ? '–' : `${q.categoryAverage}`} caption={q.categoryAverage == null ? '' : q.average >= q.categoryAverage ? 'You are at or above the average for your categories.' : `${q.categoryAverage - q.average} points below the average for your categories.`} def="The average listing quality of every product on ayna in the same categories as yours, each product weighted equally." />
        <Stat label="Listings under 70" value={String(weak)} caption={weak ? 'These are the first to fix.' : 'Every listing scores 70 or more.'} tone={weak ? 'attn' : undefined} />
      </div>
      <Card className="bs-tablecard" title="Score by product" sub="Lowest first. Each fix shows the points it adds." right={<InfoTip label="the parts">{PARTS.map((p) => `${p.label}: ${p.weight} points.`).join(' ')}</InfoTip>}>
        <div className="bs-scroll">
          <table className="bs-table bs-lq">
            <thead><tr><th scope="col">Product</th><th scope="col" className="num">Score</th>{PARTS.map((p) => <th key={p.key} scope="col">{p.label}</th>)}<th scope="col">Top fix</th></tr></thead>
            <tbody>
              {q.rows.map((r) => (
                <tr key={r.id}>
                  <th scope="row"><ProductLink id={r.id}>{shortName(r.name, brand)}</ProductLink></th>
                  <td className="num"><span className={`bs-score ${TONE[qualityLabel(r.score)]}`}>{r.score}</span></td>
                  {PARTS.map((p) => <td key={p.key}>{r.parts[p.key] == null ? <span className="bs-muted">Not researched</span> : <span className="bs-part" title={`${Math.round(r.parts[p.key] * 100)}%`}><i style={{ width: `${Math.round(r.parts[p.key] * 100)}%` }} /></span>}</td>)}
                  <td>{r.fixes[0] ? <><button type="button" className="bs-link" onClick={() => onFix(r.id)}>{r.fixes[0].text} <small>(+{r.fixes[0].gain})</small></button>{r.fixes[0].detail && r.fixes[0].detail !== r.fixes[0].text ? <small className="bs-fixd">{r.fixes[0].detail}</small> : null}</> : <span className="bs-muted">Nothing to fix</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Insight>{top ? `The biggest single gain: ${top.text.charAt(0).toLowerCase()}${top.text.slice(1)} on ${shortName(top.name, brand)}, worth up to ${top.gain} points.` : null}</Insight>
      </Card>
    </div>
  );
}

export function ProductsPage({ data, b, focus: focusIn, fetcher, tab: initial = 'edit' }) {
  const [tab, setTab] = useState(initial === 'edit' && !focusIn ? 'quality' : initial);
  const [focus, setFocus] = useState(focusIn);
  const brand = b.brand || b.name;
  return (
    <div className="bs-page">
      <PageHead title="Your products" sub="How complete each listing is, exactly what ayna shows, and a live recall check. The ayna team reviews every edit before it goes live." />
      <Segmented label="Section" value={tab} onChange={setTab} options={[{ id: 'quality', label: 'Listing quality' }, { id: 'edit', label: 'Listings and edits' }, { id: 'recalls', label: 'Safety and recalls' }]} />
      {tab === 'quality' ? <Quality data={data} brand={brand} onFix={(sku) => { setFocus({ sku }); setTab('edit'); }} /> : (
        <div className="bs-legacy">{tab === 'edit' ? <EditInfo key={focus?.sku || 'all'} data={data} b={b} focus={focus} fetcher={fetcher} /> : <Recalls b={b} fetcher={fetcher} />}</div>
      )}
    </div>
  );
}
