import { useState } from 'react';
import { useRoutines } from './useRoutines.js';
import { isMedicineProduct } from '../../health/medicineProduct.js';
import { Plate } from '../ui/ay/index.js';
import { resolveCatalogProductImage } from '../ProductTileImage.jsx';
import { slotFor, SLOTS, howLine } from '../../health/plan.js';
import './routine-timeline.css';
import './routine-dec16.css';

/**
 * Her routine as a day timeline (founder Oct 26 21:45: "a day timeline, not a
 * carousel of small cards"). The Start-here steps of every active routine,
 * grouped by when they happen ("When cramps start", "During your period",
 * "Every night"). Each step: its name (tap to open), one line of how (founder, Oct 28: no photos, they only took space; was one big square photo, the old product-card
 * look), its name and one line of why; a tap opens How, When and how long.
 * The section that applies right now (her cycle day, the time of day) is the
 * pink "Now" block. Same data as RoutineSummary (useRoutines); medicines are
 * information only and never listed here.
 */
const cap = (x) => (x ? `${x.charAt(0).toUpperCase()}${x.slice(1)}` : '');

// Is this "when" happening now? From her cycle day and the clock only.
function isNow(when, cycle, hour) {
  const w = String(when || '').toLowerCase();
  const onPeriod = cycle?.cycleDay && cycle.cycleDay <= (cycle.periodLength || 5);
  if (/period|cramp|bleed/.test(w)) return Boolean(onPeriod);
  if (/night|bed|evening/.test(w)) return hour >= 17 || hour < 4;
  if (/morning/.test(w)) return hour >= 4 && hour < 12;
  return false;
}

function Step({ it, onOpenProduct }) {
  const [open, setOpen] = useState(false);
  const id = `ay-rtl-${it.key}`;
  const product = it.kind === 'product';
  const photo = product
    ? <Plate src={resolveCatalogProductImage(it.product) || ''} alt="" fallback={it.product?.brand || it.title} className="ay-rtl__plate" />
    // A step with no product (a habit): a solid monogram, never a placeholder icon (review, Oct 26).
    : <span className="ay-rtl__mono" aria-hidden="true">{String(it.title || '?').trim().replace(/^(a|an|the|your)\s+/i, '').charAt(0).toUpperCase()}</span>;
  const head = <>
    <span className="ay-rtl__photo">{photo}</span>
    <span className="ay-rtl__text">
      <span className="ay-rtl__name">{it.title}</span>
      {it.why && <span className="ay-rtl__why">{it.why}</span>}
      {product && it.how && <span className="ay-rtl__how">{it.how}</span>}
    </span>
  </>;
  return (
    <li className={`ay-rtl__step${open ? ' is-open' : ''}`}>
      {/* The row opens the product (one tap target); "How and when" opens in place. */}
      {product && onOpenProduct
        ? <button type="button" className="ay-rtl__row" onClick={() => onOpenProduct(it.product)} aria-label={`${it.title}. Open product.`}>{head}</button>
        : <div className="ay-rtl__row">{head}</div>}
      <button type="button" className="ay-rtl__more" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        {open ? 'Less' : 'How and when'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <dl id={id} className="ay-rtl__detail" hidden={!open}>
        {it.when && <div><dt>When</dt><dd>{cap(it.when)}</dd></div>}
        {it.how && <div><dt>How</dt><dd>{it.how}</dd></div>}
        {it.horizon && <div><dt>Try it for</dt><dd>{it.horizon.label}</dd></div>}
        {it.know && <div><dt>How you will know</dt><dd>{it.know}</dd></div>}
      </dl>
    </li>
  );
}

/* Compact row (founder inspo, Oct 28: "Tonight's routine"): a small icon or
   product thumb, what kind of step it is, the name, one line. The row opens
   the product; "How" opens the steps in place. */
const KIND = { product: 'Product', habit: 'Try', track: 'Track' };
function HabitIcon({ title }) {
  const t = String(title || '').toLowerCase();
  if (/sleep|night|bed|wind/.test(t)) return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>;
  if (/heat|warm/.test(t)) return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4c-1.5 2 1.5 3 0 5M12 4c-1.5 2 1.5 3 0 5M16 4c-1.5 2 1.5 3 0 5M4 13h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" /></svg>;
}
function Row({ it, onOpenProduct, onRemove = null }) {
  const [open, setOpen] = useState(false);
  const id = `ay-rt2-${it.key}`;
  const product = it.kind === 'product';
  const sub = product ? (it.how || it.why) : it.why;
  const [broken, setBroken] = useState(false);
  const img = product && !broken ? resolveCatalogProductImage(it.product) : null;
  const body = <>
    <span className={`ay-rt2__ic${product && img ? ' is-thumb' : ''}`} aria-hidden="true">{product && img ? <img src={img} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} /> : <HabitIcon title={it.title} />}</span>
    <span className="ay-rt2__txt">
      <small>{KIND[it.kind] || 'Try'}</small>
      <b>{it.title}</b>
      {sub && <span>{sub}</span>}
    </span>
  </>;
  const hasDetail = Boolean(it.when || it.how || it.horizon || it.know);
  return (
    <li className={`ay-rt2__row${open ? ' is-open' : ''}`}>
      {product && onOpenProduct
        ? <button type="button" className="ay-rt2__main" onClick={() => onOpenProduct(it.product)} aria-label={`${it.title}. Open product.`}>{body}</button>
        : <button type="button" className="ay-rt2__main" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={id}>{body}</button>}
      {onRemove && <button type="button" className="ay-rt2__remove" onClick={() => onRemove(it.product)} aria-label={`Remove ${it.title} from your routine`}>Remove</button>}
      {!onRemove && product && hasDetail && <button type="button" className="ay-rt2__how" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>How<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>}
      {hasDetail && <dl id={id} className="ay-rt2__detail" hidden={!open}>
        {it.when && <div><dt>When</dt><dd>{cap(it.when)}</dd></div>}
        {it.how && <div><dt>How</dt><dd>{it.how}</dd></div>}
        {it.horizon && <div><dt>Try it for</dt><dd>{it.horizon.label}</dd></div>}
        {it.know && <div><dt>How you will know</dt><dd>{it.know}</dd></div>}
      </dl>}
    </li>
  );
}

// Her ecosystem products that no routine step covers yet, as timeline steps
// placed by when they're used (founder, Oct 28: "integrate products into the
// routine more"). Medicines stay out (information only).
const SLOT_TITLE = Object.fromEntries(SLOTS.map((x) => [x.id, x.title]));
function ecosystemSteps(products, covered) {
  const list = Array.isArray(products) ? products : Object.values(products || {});
  return list
    .filter((p) => p?.id && !covered.has(String(p.id)) && !isMedicineProduct(p) && p.userAdded !== true)
    .map((p) => {
      const how = howLine(p);
      return { key: `eco:${p.id}`, kind: 'product', product: p, title: p.name, why: 'In your ecosystem', how: how?.text || null, when: SLOT_TITLE[slotFor(p)] || 'When you need it' };
    });
}

const STARTER = [
  { when: 'Morning', title: 'A 30-minute walk', why: 'Walking can boost your mood and your health.', src: { label: 'NIMH', url: 'https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health' } },
  { when: 'Through the day', title: 'Water and balanced meals', why: 'Helps with tiredness.', src: { label: 'MedlinePlus', url: 'https://medlineplus.gov/ency/article/003088.htm' } },
  { when: 'Evening', title: 'Same bedtime, phone away', why: 'A regular sleep schedule helps you sleep.', src: { label: 'NHLBI', url: 'https://www.nhlbi.nih.gov/health/insomnia/treatment' } },
];

export default function RoutineTimeline({ compact = true, cycle = null, onOpenRoutine, onOpenProduct, onCheckIn, onShop = null, emptyAction = null, max = 3, ecoMax = 4, suggested = [], onRemove = null, ...source }) {
  const { routines } = useRoutines(source);
  // Nov 16 (founder: "is there a way to edit your routine?"): Edit turns the timeline into cards with Remove on her products.
  const [editing, setEditing] = useState(false);
  const mine = new Set((source.products || []).map((p) => String(p?.id)));
  const list = routines.slice(0, max);
  const covered = new Set(list.flatMap((r) => r.start.filter((it) => it.kind === 'product').map((it) => String(it.product?.id))));
  const extras = ecosystemSteps(source.products, covered).slice(0, ecoMax);
  if (!list.length && !extras.length) {
    // Founder, Nov 11 ("Routine needs to be severely updated"): never an empty tab. A starter day
    // of habits with a .gov source each, then her own matches to try (they open the product page).
    const picks = (Array.isArray(suggested) ? suggested : []).filter((p) => p?.id && !isMedicineProduct(p)).slice(0, 3);
    return (
      <div className="ay-rt2 is-starter" data-tour="routine">
        <p className="ay-rt2__intro"><b>Start with a simple day.</b> Add products from your matches and ayna places them here by when you use them.</p>
        <ol className="ay-rt2__list">
          {STARTER.map((g) => (
            <li key={g.when} className={`ay-rt2__group${isNow(g.when, cycle, new Date().getHours()) ? ' is-now' : ''}`}>
              <p className="ay-rt2__when">{g.when}{isNow(g.when, cycle, new Date().getHours()) && <em>Now</em>}</p>
              <ul><li className="ay-rt2__row"><div className="ay-rt2__main is-static">
                <span className="ay-rt2__ic" aria-hidden="true"><HabitIcon title={g.title} /></span>
                <span className="ay-rt2__txt"><small>Try</small><b>{g.title}</b><span>{g.why} <a href={g.src.url} target="_blank" rel="noopener noreferrer">{g.src.label}</a></span></span>
              </div></li></ul>
            </li>
          ))}
          {picks.length > 0 && (
            <li className="ay-rt2__group">
              <p className="ay-rt2__when">From your matches</p>
              <ul>{picks.map((p) => <Row key={p.id} it={{ key: `pick:${p.id}`, kind: 'product', product: p, title: p.name, why: 'A match for you', how: howLine(p)?.text || null }} onOpenProduct={onOpenProduct} />)}</ul>
            </li>
          )}
        </ol>
        {emptyAction && <div className="ay-rt2__foot">{emptyAction}</div>}
      </div>
    );
  }
  const hour = new Date().getHours();
  // One timeline across her routines: steps grouped by when they happen, in the order they first appear.
  const groups = [];
  const seen = new Set();
  const place = (it) => {
    if (it.kind === 'product' && isMedicineProduct(it.product)) return;
    if (seen.has(it.key)) return;
    seen.add(it.key);
    const when = cap(it.when || 'Any time');
    let g = groups.find((x) => x.when.toLowerCase() === when.toLowerCase());
    if (!g) { g = { when, steps: [], now: isNow(when, cycle, hour) }; groups.push(g); }
    g.steps.push(it);
  };
  for (const r of list) r.start.forEach(place);
  extras.forEach(place);
  // What applies now comes first.
  groups.sort((a, b) => Number(b.now) - Number(a.now));
  const tracks = list.map((r) => r.track).filter(Boolean);
  if (compact) {
    const productCount = groups.reduce((n, g) => n + g.steps.filter((it) => it.kind === 'product').length, 0);
    return (
      <div className={`ay-rt2${editing ? ' is-editing' : ''}`} data-tour="routine">
        <ol className="ay-rt2__list">
          {groups.map((g) => (
            <li key={g.when} className={`ay-rt2__group${g.now ? ' is-now' : ''}`}>
              <p className="ay-rt2__when">{g.when}{g.now && <em>Now</em>}</p>
              <ul>{g.steps.map((it) => <Row key={it.key} it={it} onOpenProduct={editing ? null : onOpenProduct} onRemove={editing && it.kind === 'product' && mine.has(String(it.product?.id)) ? onRemove : null} />)}</ul>
            </li>
          ))}
          {tracks.length > 0 && (
            <li className="ay-rt2__group">
              <p className="ay-rt2__when">Your check-in</p>
              <ul><li className="ay-rt2__row"><button type="button" className="ay-rt2__main" onClick={onCheckIn} disabled={!onCheckIn}>
                <span className="ay-rt2__ic is-track" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <span className="ay-rt2__txt"><small>Track</small><b>{tracks.map((t, i) => (i ? `${t.title.charAt(0).toLowerCase()}${t.title.slice(1)}` : t.title)).join(' and ')}</b><span>About 30 seconds</span></span>
              </button></li></ul>
            </li>
          )}
        </ol>
        {/* Nov 16 (founder): Edit routine sits centred under the timeline. */}
        {onRemove && productCount > 0 && <div className="ay-rt2__bar"><button type="button" className="ay-rt2__edit" aria-pressed={editing} onClick={() => setEditing((v) => !v)}>{editing ? 'Done' : 'Edit routine'}</button></div>}
        {(onShop && productCount > 0) || onOpenRoutine ? <div className="ay-rt2__foot">
          {onShop && productCount > 0 && <button type="button" className="ay-rt2__shop" onClick={onShop}>Shop {productCount} product{productCount === 1 ? '' : 's'}</button>}
          {/* Nov 16 (founder: "Edit routine is on there twice"): only when the inline Edit isn't shown. */}
          {onOpenRoutine && !(onRemove && productCount > 0) && <button type="button" className="ay-rt2__all" onClick={onOpenRoutine}>Edit routine</button>}
        </div> : null}
      </div>
    );
  }
  return (
    <div className={`ay-rtl${compact ? ' is-compact' : ''}`} data-tour="routine">
      <ol className="ay-rtl__line">
        {groups.map((g) => (
          <li key={g.when} className={`ay-rtl__sec is-${g.now ? 'now' : 'surface'}`}>
            <h3 className="ay-rtl__when">{g.now && <em>Now</em>}{g.when}</h3>
            <ul>{g.steps.map((it) => <Step key={it.key} it={it} onOpenProduct={onOpenProduct} />)}</ul>
          </li>
        ))}
        {tracks.length > 0 && (
          <li className="ay-rtl__sec is-track">
            <h3 className="ay-rtl__when">Your check-in</h3>
            <button type="button" className="ay-rtl__check" onClick={onCheckIn} disabled={!onCheckIn}>
              <span className="ay-rtl__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
              <span><b>{tracks.map((t, i) => (i ? `${t.title.charAt(0).toLowerCase()}${t.title.slice(1)}` : t.title)).join(' and ')}</b><small>About 30 seconds{onCheckIn ? '. Check in' : ''}</small></span>
            </button>
          </li>
        )}
      </ol>
      {onOpenRoutine && <button type="button" className="ay-rtl__all" onClick={onOpenRoutine}>Edit routine</button>}
    </div>
  );
}
