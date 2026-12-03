/* Your products: the listing editor (reviewed by the ayna team) and the live FDA recall check. */
import React, { useState } from 'react';
import { PageHead, Segmented } from './ui.jsx';
import { EditInfo } from '../editView.jsx';
import { Recalls } from '../recallsView.jsx';

export function ProductsPage({ data, b, focus, fetcher, tab: initial = 'edit' }) {
  const [tab, setTab] = useState(initial);
  return (
    <div className="bs-page">
      <PageHead title="Your products" sub="Exactly what ayna shows for each product. Change anything that is out of date; the ayna team reviews every edit before it goes live." />
      <Segmented label="Section" value={tab} onChange={setTab} options={[{ id: 'edit', label: 'Listings and edits' }, { id: 'recalls', label: 'Safety and recalls' }]} />
      <div className="bs-legacy">{tab === 'edit' ? <EditInfo data={data} b={b} focus={focus} fetcher={fetcher} /> : <Recalls b={b} fetcher={fetcher} />}</div>
    </div>
  );
}
