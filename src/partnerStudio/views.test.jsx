/**
 * Every Partner Studio screen renders for every tenant, including a brand with
 * nothing in Phase 1 scope. Uses fictional seed data; a real run is checked the
 * same way locally with PARTNER_STUDIO_REAL=1 after npm run partner:benchmark.
 */
import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import placeholder from '../../api/_partnerStudio/snapshot.js';
import { fixtureSnapshot } from './engine/fixture.js';

// eslint-disable-next-line no-undef
const snapshot = placeholder.run && process.env.PARTNER_STUDIO_REAL === '1' ? placeholder : fixtureSnapshot();
import { Evidence, Claims, Share, Losses, Competitors, Feed, Reports, OutOfScope } from './views.jsx';
import { Overview } from './overviewView.jsx';
import { Actions } from './actionsBoard.jsx';
import { Products } from './productsView.jsx';
import { Discovery } from './discoveryView.jsx';
import { Readiness } from './readinessView.jsx';
import { Brief } from './briefView.jsx';
import { Billing } from './billingView.jsx';
import { InfoGaps } from './infoGapView.jsx';
import { Retail } from './retailView.jsx';
import { Advantage } from './advantageView.jsx';
import { Needs } from './needsView.jsx';
import { EditInfo } from './editView.jsx';
import { TrafficStrip } from './trafficView.jsx';
import { inScope } from './format.js';
import { rollupCsv } from './csv.js';

const noop = () => {};
describe('Partner Studio screens', () => {
  for (const [name, raw] of Object.entries(snapshot.brands)) {
    it(`renders every screen for ${name}`, () => {
      const b = { name, ...raw };
      const data = { run: snapshot.run, categories: snapshot.categories, brands: [], brand: b, outOfScope: snapshot.outOfScope };
      if (raw.empty || !inScope(b)) {
        expect(renderToStaticMarkup(<OutOfScope b={b} outOfScope={snapshot.outOfScope} />)).toMatch(/Phase 1/);
        return;
      }
      const cat = b.categories[0]?.id;
      const screens = [
        <Overview key="o" data={data} b={b} go={noop} actionState={{}} />,
        <Actions key="a" b={b} actionState={{}} setAction={noop} />,
        <Evidence key="e" data={data} b={b} openSource={noop} />,
        <Claims key="c" data={data} b={b} />,
        <Share key="s" data={data} b={b} cat={cat} setCat={noop} />,
        <Losses key="l" data={data} b={b} cat={cat} setCat={noop} />,
        <Competitors key="p" b={b} />,
        <Feed key="f" b={b} ack={{}} setAck={noop} />,
        <Reports key="r" data={data} b={b} onExport={noop} />,
        <Products key="pp" data={data} b={b} go={noop} />,
        <Discovery key="dv" data={data} b={b} go={noop} />,
        <Readiness key="rd" data={data} b={b} go={noop} />,
        <Brief key="br" data={data} b={b} actionState={{}} />,
        <Billing key="bl" data={data} b={b} />,
        <Actions key="as" b={b} actionState={{}} setAction={noop} features={{ submissions: true }} />,
        <InfoGaps key="ig" data={data} b={b} go={noop} />,
        <Retail key="rt" data={data} b={b} />,
        <Advantage key="ad" data={data} b={b} go={noop} />,
        <Needs key="nd" data={data} b={b} go={noop} />,
        <EditInfo key="ed" data={{ ...data, catalog: [{ id: 'z1', name: 'Z Balm', brand: b.brand || name, category: 'pad', facts: { price: 9, stores: [] } }] }} b={b} />,
        <TrafficStrip key="tr" traffic={{ from: '2026-08-29', to: '2026-11-27', people: 10, web: 9, openers: 2, pageviews: 20, months: [{ month: '2026-09', people: 4, pageviews: 8 }, { month: '2026-10', people: 6, pageviews: 12 }] }} />,
        <Overview key="ob" data={{ ...data, catalog: [{ id: 'z1', name: 'Z', brand: b.brand || name, category: 'pad' }], privacy: { view: 'brand', activityHidden: true, min: 100 } }} b={b} go={noop} actionState={{}} />,
      ];
      for (const s of screens) expect(renderToStaticMarkup(s).length).toBeGreaterThan(50);
      expect(renderToStaticMarkup(screens[4])).toMatch(/Simulated, not real shoppers/);
      // Real catalog brand names, never anonymized labels (founder, Nov 25).
      expect(renderToStaticMarkup(screens[4])).not.toMatch(/Peer \d/);
      if (name === 'Demo Brand') expect(renderToStaticMarkup(screens[4])).toMatch(/Other Labs/);
      // Brand view under the 100-people rule shows the privacy notice, not activity numbers.
      const hiddenOv = renderToStaticMarkup(screens[21]);
      expect(renderToStaticMarkup(screens[19])).toMatch(/Send changes for review|Email changes to ayna/);
      expect(renderToStaticMarkup(screens[20])).toMatch(/people visited ayna/);
      expect(hiddenOv).toMatch(/Activity numbers are private for now/);
      expect(hiddenOv).not.toMatch(/Product card opens/);
      const billing = renderToStaticMarkup(screens[13]);
      expect(billing).toMatch(/Not active yet/);
      expect(billing).not.toMatch(/founders/);
      expect(renderToStaticMarkup(<Billing data={data} b={b} team />)).toMatch(/not in effect/);
      expect(billing).toMatch(/Not connected/);
      expect(rollupCsv(data).split('\n')[0]).toMatch(/^brand,run_id/);
    });
  }
});
