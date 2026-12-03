/* Sales & billing: the plan, how commission would work, and what ayna can and
   can't measure yet. No invented sales: until attribution is connected, the
   page shows clicks to retailer as the leading signal and says so. */
import React from 'react';
import { Kpi } from './ui.jsx';
import { Panel, Method } from './charts.jsx';
import { rangeOf } from './engine/filters.js';
import { brandSnapshot } from './engine/market.js';
import { activityHidden, minPeople } from './engine/privacy.js';

const STEPS = [
  { t: 'Affiliate or tracked links on every product', d: 'Each product links out through a tracked link (an affiliate network, Shopify collabs or a brand code) so a sale can be credited to ayna.', state: 'Partly in place' },
  { t: 'Order confirmations sent back', d: 'The network or the brand reports confirmed orders and refunds. Clicks alone are never billed.', state: 'Not connected' },
  { t: 'Monthly statement', d: 'Verified orders, refunds and the commission due, with a downloadable statement and invoice.', state: 'Not built' },
];

const PLAN = [
  ['Your products', 'See exactly what ayna shows and send changes. The ayna team checks each one.'],
  ['Shopper activity', 'Product views and clicks to retailer, by month and by product.'],
  ['Competitors', 'Side-by-side comparisons, where similar products sell, and open categories.'],
  ['Recommendations', 'How ayna’s matching treats your products, and what to fix first.'],
  ['FDA recall check', 'Your products checked against FDA recall records.'],
  ['Reports and Ask ayna', 'A one-page brief to download, and answers from your own numbers.'],
];

export function Billing({ data, b, team = false }) {
  const name = b.displayName || b.brand || b.name;
  const s = brandSnapshot(data.catalog, b.brand || b.name);
  return (
    <>
      {team ? <p className="ps-context">Team view · pricing and commission are proposed and not in effect · nothing here charges anyone</p> : null}
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="tag" label="Partner Studio" value="$39/month" den={team ? 'or $390 a year, proposed; no checkout yet' : 'your plan · billing not started yet'} info="The subscription for Partner Studio. It is separate from any commission on sales." /></div>
        <div className="b-4"><Kpi tone="pink" icon="share" label="Clicks to retailer" value={activityHidden(data) ? 'Private' : String(s.tot.buy)} den={activityHidden(data) ? `shown once ${minPeople(data)} people are behind it` : `${rangeOf(data)}, the signal before a sale`} info="Different people who pressed a buy or retailer button on one of your products. A click is not a purchase and is never billed." /></div>
        <div className="b-4"><Kpi tone="butter" icon="doc" label="Verified sales" value="Not connected" den="shown once orders are confirmed" /></div>
        {/* Billing research (SaaSFrame, saasui): show what the plan includes and what you pay next before anything else. */}
        <Panel className="b-12" id="bl-plan" analyze={false} title="What your plan includes">
          <ul className="ps-why-list ps-plan-list">
            {PLAN.map(([t, d]) => <li key={t}><span><b className="ps-plan-t">{t}</b><small>{d}</small></span></li>)}
          </ul>
          <p className="ps-plan-next"><b>Next payment: not scheduled.</b> Billing starts once your agreement is signed. You’ll see the date and amount here first.</p>
        </Panel>
        <Panel className={team ? 'b-6' : 'b-12'} id="bl-terms" analyze={false} title="Commission on verified sales attributed to ayna" info={team ? 'Proposed terms. Not in effect until both sides sign.' : 'Not active yet. The rate and terms are set in your agreement before any commission applies.'}>
          <ul className="ps-why-list">
            <li><span>Commission rate<small>On verified sales attributed to ayna</small></span><b>{team ? '10% proposed' : 'Not active yet'}</b></li>
            <li><span>What counts<small>Confirmed orders only; refunds and cancellations are taken back out</small></span><b>Verified orders</b></li>
            <li><span>Existing affiliate deals<small>Honored as signed; a sale is never charged twice</small></span><b>No double charges</b></li>
            <li><span>Rankings<small>Paying for Partner Studio or commission never changes recommendations</small></span><b>Never affected</b></li>
          </ul>
        </Panel>
        {team ? (
        <Panel className="b-6" id="bl-steps" analyze={false} title="What it takes to report sales" info="The pieces needed before this page can show real sales and commission.">
            <ol className="ps-why-moves">
              {STEPS.map((st, k) => <li key={st.t}><span className="ps-steps-n">{k + 1}</span><span><b>{st.t}</b><small>{st.d}</small><small><b>{st.state}</b></small></span></li>)}
            </ol>
          </Panel>
        ) : null}
        <Panel className="b-12" id="bl-invoices" analyze={false} title="Statements and invoices">
          <p className="ps-small">No statements yet. When sales reporting is connected, {name}’s monthly statements and invoices appear here with verified orders, refunds and commission.</p>
        </Panel>
      </div>
      <Method updated={rangeOf(data)} scope={team ? 'proposed terms' : 'your plan'} items={[
        'Clicks to retailer come from the ayna app and website. They show interest, not purchases, and are never billed.',
        'Verified sales need confirmation from an affiliate network or the brand. Until then ayna shows no sales figures.',
        ...(team ? ['Pricing ($39 a month, $390 a year) and the 10% commission are the founders’ proposal for the pilot, not live terms.'] : ['The $39 subscription and any commission are separate. Commission only applies to verified orders, after refunds, once your agreement says so.']),
      ]} />
    </>
  );
}
