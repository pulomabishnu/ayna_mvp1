/* Evidence & claims: what each product page claims and what it cites. Documentation, never efficacy.
   Patterns: EWG Skin Deep "data availability" (None, Limited, Fair, Robust); Examine-style claim
   rows with the source type beside each claim. Figma: Brand Studio v2 / Evidence & claims. */
import React, { useState } from 'react';
import { PageHead, Card, Tag, Meter, StackBar, Note, EmptyState, More, ProductLink } from './ui.jsx';
import { BACKING, TOPICS, PRODUCTS, productsOf, researchMeta, documentationLevel } from '../engine/claimsResearch.js';
import { LEVEL_LABEL, shortName, niceDate } from '../engine/intel.js';
import { accessTokenFromBrowser } from '../auth.js';

const TONE = { product_study: 'dark', ingredient_study: 'sky', unnamed_study: 'butter', none: 'neutral' };
const PART = [['product_study', 'Study of the product'], ['ingredient_study', 'Ingredient research'], ['unnamed_study', 'Unnamed source'], ['none', 'Nothing cited']];
const counts = (claims) => Object.fromEntries(PART.map(([k]) => [k, claims.filter((c) => c.backing === k).length]));
const parts = (claims) => { const c = counts(claims); return PART.map(([key, label]) => ({ key, label, value: c[key] })); };
const describe = (claims) => {
  const c = counts(claims);
  return [`${claims.length} ${claims.length === 1 ? 'claim' : 'claims'}`, c.product_study ? `${c.product_study} cite a product study` : null, c.ingredient_study ? `${c.ingredient_study} cite ingredient research` : null, c.unnamed_study ? `${c.unnamed_study} name an unshown source` : null, c.none ? `${c.none} cite nothing` : null].filter(Boolean).join(' · ');
};

export function EvidencePage({ intel, go, review: stored, team, reviewsOn, fetcher, onReviewed }) {
  const brand = intel.brand;
  const inScope = new Set(intel.own.map((p) => p.id));
  const mine = productsOf(brand).filter((p) => inScope.has(p.sku));
  const meta = researchMeta(brand);
  const [pick, setPick] = useState(mine[0]?.sku || '');
  const product = mine.find((p) => p.sku === pick) || mine[0];
  const rivals = !product ? [] : (() => {
    return PRODUCTS.filter((p) => p.brand !== brand && p.category === product.category)
      .map((p) => ({ ...p, share: p.claims.filter((c) => c.backing === 'product_study').length / (p.claims.length || 1) }))
      .sort((a, b) => b.share - a.share || b.claims.length - a.claims.length).slice(0, 7);
  })();
  const topicShare = !product ? [] : (() => {
    const inCat = PRODUCTS.filter((p) => p.category === product.category);
    const n = {};
    for (const p of inCat) for (const t of new Set(p.claims.map((c) => c.topic))) n[t] = (n[t] || 0) + 1;
    const mineT = new Set(product.claims.map((c) => c.topic));
    return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([t, k]) => ({ t, label: TOPICS[t] || t, k, of: inCat.length, yours: mineT.has(t) }));
  })();

  if (!mine.length) {
    return (
      <div className="bs-page">
        <PageHead title="Evidence & claims" sub="What your product pages claim and what they cite." />
        <EmptyState title="Your product pages are in the research queue">ayna reads each product page, quotes every health or benefit claim and records what the page cites. You will see it here as a draft, then reviewed. <button type="button" className="bs-link" onClick={() => go('edit')}>Send your product pages</button></EmptyState>
      </div>
    );
  }
  const review = stored || meta?.review || {};
  const reviewed = review.status === 'reviewed';
  const rows = [{ ...product, you: true }, ...rivals];

  return (
    <div className="bs-page">
      <PageHead title="Evidence & claims" sub="What your product pages claim and what they cite. It never says whether a product works." />
      <p className={`bs-banner is-${reviewed ? 'ok' : 'draft'}`}><Tag tone={reviewed ? 'sky' : 'butter'}>{reviewed ? 'Reviewed' : 'Draft'}</Tag>{reviewed ? `Reviewed by the ayna team${review.at ? ` on ${niceDate(review.at)}` : ''}.${review.note ? ` ${review.note}` : ''}` : `Researched from your ${mine.length === 1 ? 'product page' : `${mine.length} product pages`} on ${meta?.checked ? niceDate(meta.checked) : 'recently'}. Not yet reviewed by the ayna team. Send a correction on any claim.`}</p>

      {team && reviewsOn ? <ReviewBar brand={brand} reviewed={reviewed} review={review} fetcher={fetcher} onDone={onReviewed} /> : null}

      <Card id="sec-documents" title="How much each page documents" right={<span className="bs-muted">None, Limited, Fair, Robust</span>}>
        <ul className="bs-levels">
          {mine.map((p) => { const d = documentationLevel(p.claims); return (
            <li key={p.sku}>
              <button type="button" aria-pressed={p.sku === product.sku} onClick={() => setPick(p.sku)}>
                <span className="bs-levels-n"><b>{shortName(p.name, brand)}</b><small>{describe(p.claims)}</small></span>
                <Meter level={d.level} label={LEVEL_LABEL[d.level]} />
              </button>
            </li>
          ); })}
        </ul>
        <More summary="How the level is set"><p>Robust: at least half the claims cite research and at least one cites a study of the product itself. Fair: at least half cite research, on ingredients only. Limited: some claims cite research. None: no claim cites research. An unnamed source ("doctor recommended", "clinically proven" with no study named) counts as not cited.</p></More>
      </Card>

      <Card title={`What similar ${String(product.category).replace(/-/g, ' ')} products cite`} sub={`Share of each page’s claims by what it cites. ${PRODUCTS.filter((p) => p.category === product.category).length} researched products in this category. Your ${shortName(product.name, brand)} is first.`}>
        <p className="bs-legend">{PART.map(([k, l]) => <span key={k}><i className={`bs-key is-${k}`} aria-hidden="true" />{l}</span>)}</p>
        <ul className="bs-bars">
          {rows.map((p) => (
            <li key={p.sku} className={p.you ? 'is-you' : ''}>
              <span className="bs-bars-n">{p.you ? `${shortName(p.name, brand)} (you)` : `${p.brand} ${shortName(p.name, p.brand)}`}</span>
              <StackBar parts={parts(p.claims)} label={p.name} />
              <span className="bs-bars-v">{counts(p.claims).product_study} of {p.claims.length} cite a product study</span>
            </li>
          ))}
        </ul>
        {topicShare.length ? <p className="bs-small">Most common claims in this category: {topicShare.slice(0, 4).map((x) => `${x.label.toLowerCase()} (${x.k} of ${x.of} pages${x.yours ? ', including yours' : ''})`).join(', ')}.{topicShare.filter((x) => !x.yours).length ? ` Topics other pages cover that yours does not: ${topicShare.filter((x) => !x.yours).slice(0, 3).map((x) => x.label.toLowerCase()).join(', ')}.` : ''}</p> : null}
      </Card>

      <Card title={`${shortName(product.name, brand)}: every claim`} right={<span className="bs-actions"><ProductLink id={product.sku}>Full product view</ProductLink><a className="bs-link" href={product.url} target="_blank" rel="noreferrer">Open product page</a></span>}>
        {/* A page can list many studies without tying them to a claim. Say so up front, from the research
            record, so "No source" next to a claim isn't read as "your page cites nothing". */}
        {product.refs?.label ? <p className="bs-small bs-refs"><b>Studies the page lists:</b> {product.refs.label}.{product.refs.url ? <> <a className="bs-link" href={product.refs.url} target="_blank" rel="noreferrer">See the list</a></> : null} Below, a claim shows a source only when the page puts that study next to it.</p> : null}
        <div className="bs-scroll" tabIndex={0} role="region" aria-label="Table, scrolls sideways"><table className="bs-table bs-claims">
          <thead><tr><th scope="col">Claim, as written</th><th scope="col">What the page cites</th><th scope="col">Note</th></tr></thead>
          <tbody>
            {product.claims.map((c, i) => (
              <tr key={i}>
                <td><q>{c.text}</q>{c.where ? <small> · {c.where}</small> : null}<small className="bs-topic">{TOPICS[c.topic] || c.topic}</small></td>
                <td><Tag tone={TONE[c.backing]}>{BACKING[c.backing]?.short}</Tag>{c.source ? <small className="bs-src">{c.source.url ? <a href={c.source.url} target="_blank" rel="noreferrer">{c.source.label}</a> : c.source.label}</small> : null}</td>
                <td className="bs-muted">{c.note || '–'}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
        {product.study ? <p className="bs-small"><b>Product study on the page:</b> {product.study}</p> : null}
        <div className="bs-actions"><button type="button" className="bs-btn is-ink" onClick={() => go('edit', { sku: product.sku })}>Send a study or a correction</button></div>
      </Card>
      <Note>Claims are quoted from your live pages. "Ingredient research" means the page cites published research on an ingredient or method, not on this product. ayna is not a regulator and gives no legal, regulatory or medical approval. Confidential documents you send stay private and never appear in competitor views.</Note>
    </div>
  );
}

/** ayna team only: sign off this brand's claim research, or send it back to draft, with an optional note brands see. */
function ReviewBar({ brand, reviewed, review, fetcher, onDone }) {
  const [note, setNote] = useState(review.note || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const save = async (status) => {
    setBusy(true); setErr('');
    const t = accessTokenFromBrowser();
    const r = await fetcher('/api/claim-reviews', { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) }, body: JSON.stringify({ brand, status, note }) }).catch(() => null);
    setBusy(false);
    if (!r?.ok) { setErr('Not saved. Try again.'); return; }
    onDone?.();
  };
  return (
    <Card title="ayna team review" tone="soft" sub={reviewed ? `Signed off${review.by ? ` by ${review.by}` : ''}${review.at ? ` on ${niceDate(review.at)}` : ''}. Brands see it as reviewed.` : 'Read each claim against the live product page and its sources, then sign off. Brands see "Draft" until you do.'}>
      <label className="bs-small" htmlFor="bs-review-note">Note brands will see (optional)</label>
      <textarea id="bs-review-note" className="bs-input" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} placeholder="For example: Checked every claim against the pages on Dec 4." />
      <div className="bs-actions">
        {reviewed ? <button type="button" className="bs-btn" disabled={busy} onClick={() => save('draft')}>Back to draft</button> : null}
        <button type="button" className="bs-btn is-ink" disabled={busy} onClick={() => save('reviewed')}>{reviewed ? 'Update note' : 'Mark as reviewed'}</button>
      </div>
      {err ? <p role="alert" className="bs-small">{err}</p> : null}
    </Card>
  );
}
