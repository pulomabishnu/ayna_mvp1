/* What a brand sees when its activity numbers are below the minimum-people rule. */
import React from 'react';
import { Panel } from './charts.jsx';
import { minPeople } from './engine/privacy.js';

export function CohortNotice({ data, name, className = 'b-12', go, compact = false }) {
  const min = minPeople(data);
  const body = (
    <>
      <p className="ps-small">ayna shows a shopper activity number only when at least {min} different people are behind it. {name ? `${name}’s` : 'Your'} products haven’t reached that yet, so views, opens and clicks stay private for now. This protects the shoppers behind small numbers and keeps the numbers you see reliable.</p>
      {compact ? null : (
        <ul className="ps-why-list">
          <li><span>Still available now<small>Product readiness, product comparison, the product match simulation and your action plan</small></span><b>Open</b></li>
          <li><span>Shown at {min} people<small>Card opens, clicks to retailer, how shoppers find you and your share of each category</small></span><b>Private</b></li>
        </ul>
      )}
      {go && !compact ? (
        <div className="ps-ab-row">
          <button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => go('readiness')}>Check product readiness</button>
          <button type="button" className="ps-btn ps-btn--sm" onClick={() => go('competitors')}>Compare products</button>
        </div>
      ) : null}
    </>
  );
  return <Panel className={className} id="ps-cohort" title="Activity numbers are private for now" info={`A number is shown only when at least ${min} different people are behind it. The rule is the same for every brand.`}>{body}</Panel>;
}
