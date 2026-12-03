/* What shoppers searched for: the fixed topics searches on ayna were sorted into, and searches
   that clearly matched one of the brand's own products. ayna never stores the typed text.
   Research basis: Etsy Stats search terms, Amazon Search Query Performance (approved Dec 3). */
import React from 'react';
import { Card, ProductLink, Insight, InfoTip } from './ui.jsx';
import { catLabel } from '../engine/scope.js';
import { shortName, niceDate } from '../engine/intel.js';
import { searchInsight } from '../engine/benchmarks.js';

export function SearchReport({ searches, own, brand }) {
  if (!searches?.people) return null;
  const ownCats = new Set(own.map((p) => p.category));
  const max = Math.max(1, ...searches.topics.map((t) => t.people));
  const name = (id) => { const p = own.find((x) => x.id === id); return p ? shortName(p.name, brand) : id; };
  return (
    <Card title="What shoppers searched for" sub={`${searches.people} people searched ayna ${searches.searches} times, ${niceDate(searches.range.from)} to ${niceDate(searches.range.to)}. Each search is sorted into a product type; your types are marked.`} right={<InfoTip label="search topics">ayna never stores what a shopper types, because it can name a health condition. Each search is counted only by the product type ayna sorted it into, and, when it clearly pointed to one product, by that product. Counts are different people; ayna team accounts and bots are excluded.</InfoTip>}>
      <ul className="bs-topics">
        {searches.topics.map((t) => (
          <li key={t.id} className={ownCats.has(t.id) ? 'is-you' : ''}>
            <span>{catLabel(t.id)}{ownCats.has(t.id) ? <small> · your category</small> : null}</span>
            <span className="bs-journey-bar" aria-hidden="true"><i style={{ width: `${(t.people / max) * 100}%` }} /></span>
            <b>{t.people}</b>
          </li>
        ))}
        <li className="is-muted"><span>By symptom or need, no single product type</span><span /><b>{searches.unsorted}</b></li>
      </ul>
      <h3 className="bs-h3">Searches that pointed to your products</h3>
      {searches.matched.length ? (
        <ul className="bs-kv">{searches.matched.map((m) => <li key={m.id}><ProductLink id={m.id}>{name(m.id)}</ProductLink><b>{m.people} {m.people === 1 ? 'person' : 'people'}</b></li>)}</ul>
      ) : <p className="bs-muted">None yet. A search counts here when it clearly points to one of your products.</p>}
      <Insight>{searchInsight(searches, ownCats)}</Insight>
    </Card>
  );
}
