/* Shopper need ownership: for each shopper need in your categories, who the
   matching engine selects most in the simulation, and your share. Simulation only. */
import React, { useState } from 'react';
import { Kpi, Empty, SyntheticBadge } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { SimExplainer } from './howItWorks.jsx';
import { Panel, Method, SortTable, ViewSwitch } from './charts.jsx';
import { needOwnership } from './engine/competitive.js';
import { pct } from './engine/market.js';

export function Needs({ data, b, go }) {
  const [mode, setMode] = useState('chart');
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const rows = needOwnership(data.categories, brand);
  if (!rows.length) return <Empty title="Selections by shopper need covers simulated categories">It shows which brands ayna’s matching selects most for each shopper need. {name}’s products aren’t in a simulated category yet.</Empty>;
  const owned = rows.filter((r) => r.leader?.brand === brand);
  const zero = rows.filter((r) => !r.mine);
  const best = [...rows].filter((r) => r.mine).sort((x, y) => (y.share || 0) - (x.share || 0))[0];
  const findings = [
    owned.length ? `You lead ${owned.length} of ${rows.length} shopper needs in the simulation.` : `You don’t lead any of the ${rows.length} shopper needs in the simulation yet.`,
    best ? `Strongest need: ${best.need.toLowerCase()}, ${pct(best.share)} of selections (${best.mine} of ${best.slots}).` : null,
    zero.length ? `No selections yet for ${zero.length} ${zero.length === 1 ? 'need' : 'needs'}: ${zero.slice(0, 3).map((r) => r.need.toLowerCase()).join(', ')}${zero.length > 3 ? ` and ${zero.length - 3} more` : ''}.` : null,
  ];
  const actions = [
    ...(zero.length ? [{ text: 'Made for one of these needs? Add it to your listing', note: 'Listings that name the need get matched to it.', go: 'edit' }] : []),
    { text: 'See why products weren’t selected', note: 'Every miss, by reason.', go: 'losses' },
  ];
  return (
    <>
      <div className="ps-filters">
        <SyntheticBadge text="Simulated, not real shoppers" />
      </div>
      <SimExplainer scenarios={(b.categories || []).reduce((n, c) => n + (c.scenarios || 0), 0)} />
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="crown" label="Needs you lead" value={`${owned.length} of ${rows.length}`} den="most selections in the simulation" /></div>
        <div className="b-4"><Kpi tone="pink" icon="target" label="Strongest need" calc={best ? { num: best.mine, den: best.slots, unit: 'filled top-3 spots', source: 'ayna matching, test shoppers' } : undefined} value={best ? `${pct(best.share)}` : 'None yet'} den={best ? `of top-3 spots in ${best.need.toLowerCase()}` : 'no selections yet'} /></div>
        <div className="b-4"><Kpi tone="butter" icon="alert" label="Needs with no selections" value={String(zero.length)} den={`of ${rows.length} needs in your categories`} /></div>
        <Panel className="b-8" id="nd-own" title="Who is selected for each need" info="For each shopper need, the share of top-3 selections each brand gets across the test shoppers with that need." right={<ViewSwitch label="Show as" views={[['chart', 'Chart'], ['table', 'Table']]} value={mode} onChange={setMode} />}>
          {mode === 'chart' ? (<>
            <ul className="ps-need-list">
              {rows.map((r) => (
                <li key={`${r.category}-${r.need}`}>
                  <div className="ps-need-head"><b>{r.need}</b><span className="ps-small ps-muted">{r.categoryLabel} · {r.slots} of {r.possible} spots filled</span></div>
                  <div className="ps-need-bar" role="img" aria-label={`${r.need}: you ${pct(r.share)}, leader ${r.leader?.brand || 'none'} ${pct(r.leader?.share)}`}>
                    {r.top.map((t) => <span key={t.brand} className={t.brand === brand ? 'is-you' : ''} style={{ width: `${t.share}%` }} title={`${t.brand}: ${t.n} (${t.share}%)`}>{t.share >= 12 ? t.brand : ''}</span>)}
                    {!r.top.some((t) => t.brand === brand) && r.mine ? <span className="is-you" style={{ width: `${r.share}%` }}>{r.share >= 12 ? brand : ''}</span> : null}
                  </div>
                  <span className="ps-small">{!r.slots ? 'No product met the rules for this need.' : r.mine ? `You: ${r.mine} selections, ${pct(r.share)}${r.rank ? `, #${r.rank} of ${r.brands} brands` : ''}` : 'You: no selections yet'}{r.leader && r.leader.brand !== brand ? ` · Leader: ${r.leader.brand} ${pct(r.leader.share)}` : ''}</span>
                </li>
              ))}
            </ul>
            <p className="ps-small ps-muted">Each bar is 100% of the need’s filled top-3 spots. Hover a segment for smaller brands.</p>
          </>) : (
            <SortTable rows={rows.map((r) => ({ ...r, key: `${r.category}-${r.need}`, leaderName: r.leader?.brand || 'None', leaderShare: r.leader?.share ?? null }))} initial={{ key: 'share', dir: 'desc' }} columns={[
              { key: 'need', label: 'Shopper need' },
              { key: 'categoryLabel', label: 'Category' },
              { key: 'mine', label: 'Your selections', num: true },
              { key: 'share', label: 'Your share', num: true, render: (r) => pct(r.share) },
              { key: 'leaderName', label: 'Leader' },
              { key: 'leaderShare', label: 'Leader share', num: true, render: (r) => pct(r.leaderShare) },
            ]} />
          )}
        </Panel>
        <div className="b-4 ps-stack-col ps-col12">
          <Insights items={findings} />
          <NextSteps actions={actions} onGo={go} />
        </div>
      </div>
      <Method updated={data?.run?.createdAt ? new Date(data.run.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'with the latest data'} scope={`${rows.length} shopper needs`} items={[
        'Each shopper need has the same number of test shoppers (budgets, formats and other answers varied evenly). Share = a brand’s top-3 selections ÷ all filled top-3 spots for that need.',
        'Every brand in ayna’s catalog for the category is in the simulation, partner or not. Partner status never changes a selection.',
        'This describes how ayna’s matching reads product information. It is not real demand, sales or a clinical assessment.',
      ]} />
    </>
  );
}
