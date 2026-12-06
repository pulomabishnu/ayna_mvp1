/* Brand Studio v2 building blocks. Mirrors the Figma kit (file mzyNWKlmxlwA8tZR3F3tA6,
   page "Brand Studio v2"): Stat, Opportunity, Tag, segmented control, meter, stacked bar.
   Plain, accessible HTML; colors come from v2.css tokens. */
import React, { useEffect, useId, useState } from 'react';
import { useOpenProduct } from './context.js';
import { SEVERITY_LABEL } from '../engine/intel.js';

export function PageHead({ title, sub, right }) {
  return (
    <header className="bs-head">
      <div><h1>{title}</h1>{sub ? <p>{sub}</p> : null}</div>
      {right ? <div className="bs-head-r">{right}</div> : null}
    </header>
  );
}

export function Fresh({ children, tone = 'live' }) {
  return <span className={`bs-fresh is-${tone}`}><i aria-hidden="true" />{children}</span>;
}

export function Card({ title, sub, right, children, className = '', tone, as = 'section', id }) {
  const hid = useId();
  const As = as;
  return (
    <As className={`bs-card${tone ? ` is-${tone}` : ''} ${className}`} aria-labelledby={title ? hid : undefined} id={id}>
      {title || right ? <div className="bs-card-h">{title ? <h2 id={hid}>{title}</h2> : <span />}{right}</div> : null}
      {sub ? <p className="bs-card-sub">{sub}</p> : null}
      {children}
    </As>
  );
}

/** A headline number. With onClick it becomes a button that opens the page or detail behind it. */
/** The (i) next to a number: what it counts, out of what, and over which dates (team sync, Nov 29). */
export function InfoTip({ label, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (!children) return null;
  return (
    <span className="bs-tip">
      <button type="button" className="bs-tip-b" aria-expanded={open} aria-controls={id} aria-label={`What ${label || 'this'} means`} onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }} onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>i</button>
      {open ? <span className="bs-tip-p" id={id} role="note">{children}</span> : null}
    </span>
  );
}

/** A number that counts up from 0 the first time it shows ("37", "0 of 7", "$37", "6%").
    Lands on the exact value within a second; reduced-motion users get it straight away. */
export function CountUp({ value }) {
  const str = String(value ?? '');
  const m = /^(\D*?)(\d{1,3}(?:,\d{3})+|\d{1,6})(\D.*)?$/.exec(str);
  const target = m ? Number(m[2].replace(/,/g, '')) : 0;
  const fmt = (x) => (m && m[2].includes(',') ? x.toLocaleString('en-US') : String(x));
  const [n, setN] = useState(() => (m && target > 1 && !reducedMotion() ? 0 : target));
  useEffect(() => {
    const animate = Boolean(m) && target > 1 && !reducedMotion();
    let raf; const t0 = performance.now();
    const step = (t) => { const k = animate ? Math.min(1, (t - t0) / 700) : 1; setN(Math.round(target * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [str]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return str;
  return `${m[1]}${fmt(n)}${m[3] || ''}`;
}
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function Stat({ label, value, caption, tone, onClick, cta, def }) {
  const inner = (
    <>
      <span className="bs-stat-l">{label}</span>
      <b className="bs-stat-v"><CountUp value={value} /></b>
      {caption ? <span className="bs-stat-c">{caption}</span> : null}
      {onClick ? <span className="bs-stat-go">{cta || 'See details'} <span aria-hidden="true">→</span></span> : null}
    </>
  );
  const box = onClick
    ? <button type="button" className={`bs-stat is-link${tone ? ` is-${tone}` : ''}`} onClick={onClick}>{inner}</button>
    : <div className={`bs-stat${tone ? ` is-${tone}` : ''}`}>{inner}</div>;
  if (!def) return box;
  return <div className="bs-statwrap">{box}<InfoTip label={label}>{def}</InfoTip></div>;
}

/** Saw → opened → full page → store, as bars with the share that went on at each step (Amazon Search Catalog Performance). */
export function Journey({ steps, label = 'Shopper journey' }) {
  const max = Math.max(1, ...steps.map((s) => s.n));
  return (
    <ol className="bs-journey" aria-label={label}>
      {steps.map((s) => (
        <li key={s.key}>
          <span className="bs-journey-l">{s.label}{s.note ? <small> · {s.note}</small> : null}</span>
          <span className="bs-journey-bar" aria-hidden="true"><i style={{ width: `${Math.max((s.n / max) * 100, s.n ? 2 : 0)}%` }} /></span>
          <b className="bs-journey-n">{s.n}</b>
          <span className="bs-journey-r">{s.rate != null ? `${Math.round(s.rate)}% of “${s.from.toLowerCase()}”` : s.small ? 'Rate at 30+ people' : ''}</span>
        </li>
      ))}
    </ol>
  );
}

/** Shopify-style insight stream: a few plain signals, each one opening where it came from. */
export function InsightStrip({ items, onOpen }) {
  if (!items?.length) return null;
  return (
    <ul className="bs-istrip" aria-label="Insights">
      {items.map((it) => (
        <li key={it.id} className={`is-${it.tone}`}>
          <span>{it.text}</span>
          {it.action ? <button type="button" className="bs-link" onClick={() => onOpen?.(it)}>{it.action.label || 'See why'}</button> : null}
        </li>
      ))}
    </ul>
  );
}

/** A product name anyone can click to open its full view (matching, evidence, competitors, activity). */
export function ProductLink({ id, children }) {
  const open = useOpenProduct();
  if (!open || !id) return <>{children}</>;
  return <button type="button" className="bs-plink" onClick={() => open(id)}>{children}</button>;
}

/** One insight under a chart or table: what it shows, in a sentence. */
export function Insight({ children }) {
  if (!children) return null;
  return <p className="bs-insight"><b>Insight</b><span>{children}</span></p>;
}

/**
 * Whole-number axis ticks that always land on their gridline. Small counts get
 * every number (0, 1, 2, 3); bigger ones get a round step (0, 5, 10, 15). The
 * last tick is the top of the chart, so bars are drawn against it.
 */
export function axisTicks(highest) {
  const top = Math.max(1, Math.ceil(highest));
  if (top <= 5) return Array.from({ length: top + 1 }, (_, i) => i);
  const rough = top / 4;
  const mag = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((v) => v >= rough && Number.isInteger(v)) || Math.ceil(rough);
  const out = [];
  for (let v = 0; v < top + step; v += step) { out.push(v); if (v >= top) break; }
  return out;
}

/** Bars per period for up to three measures, drawn in SVG with a text alternative. */
export function TrendBars({ points, series, label, notes = [] }) {
  if (!points?.length || !points.some((p) => series.some((s) => p[s.key]))) return <div className="bs-nodata" role="status"><b>No data for these dates</b><span>Pick another period, or All time.</span></div>;
  const noted = new Map(notes.map((n, i) => [n.label, i + 1]));
  const ticks = axisTicks(Math.max(1, ...points.flatMap((p) => series.map((s) => p[s.key] || 0))));
  const max = ticks[ticks.length - 1];
  const W = 640; const H = 180; const pad = 28; const gw = (W - pad) / Math.max(points.length, 1); const bw = Math.min(26, (gw - 16) / series.length);
  return (
    <figure className="bs-trend">
      <svg className="bs-bars" viewBox={`0 0 ${W} ${H + 34}`} role="img" aria-label={`${label}: ${points.map((p) => `${p.label} ${series.map((s) => `${s.label} ${p[s.key] || 0}`).join(', ')}`).join('; ')}`}>
        {ticks.map((t) => { const y = H - (t / max) * (H - 10); return <g key={t}><line x1={pad} x2={W} y1={y} y2={y} className="bs-grid" /><text x={pad - 6} y={y + 4} className="bs-axis" textAnchor="end">{t}</text></g>; })}
        {points.map((p, i) => (
          <g key={p.label} transform={`translate(${pad + i * gw + (gw - bw * series.length - 4 * (series.length - 1)) / 2},0)`}>
            {series.map((s, j) => { const h = ((p[s.key] || 0) / max) * (H - 10); return <rect key={s.key} x={j * (bw + 4)} y={H - h} width={bw} height={Math.max(h, (p[s.key] || 0) ? 2 : 0)} rx="4" className={`bs-bar is-${s.tone}`}><title>{`${p.label}: ${s.label} ${p[s.key] || 0}`}</title></rect>; })}
            <text x={(bw * series.length + 4 * (series.length - 1)) / 2} y={H + 20} className="bs-axis" textAnchor="middle">{p.label}</text>
            {noted.has(p.label) ? <g className="bs-note"><circle cx={(bw * series.length + 4 * (series.length - 1)) / 2} cy={8} r={8} /><text x={(bw * series.length + 4 * (series.length - 1)) / 2} y={12} textAnchor="middle">{noted.get(p.label)}</text></g> : null}
          </g>
        ))}
      </svg>
      <figcaption className="bs-legend">{series.map((s) => <span key={s.key}><i className={`bs-key is-${s.tone}`} aria-hidden="true" />{s.label}</span>)}</figcaption>
      {notes.length ? <ol className="bs-notes" aria-label="What you changed">{notes.map((n, i) => <li key={n.label}><b>{i + 1}</b>{n.label}: {n.text}</li>)}</ol> : null}
    </figure>
  );
}

export function Tag({ tone = 'neutral', children }) {
  return <span className={`bs-tag is-${tone}`}>{children}</span>;
}

/** Segmented control (WAI-ARIA radio group): one choice, arrow keys move it. */
export function Segmented({ label, value, options, onChange }) {
  const move = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = options[(i + (e.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length];
    onChange(n.id);
    e.currentTarget.parentElement.querySelector(`[data-id="${n.id}"]`)?.focus();
  };
  return (
    <div className="bs-seg" role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button key={o.id} type="button" role="radio" data-id={o.id} aria-checked={value === o.id} tabIndex={value === o.id ? 0 : -1} className={value === o.id ? 'is-on' : ''} onClick={() => onChange(o.id)} onKeyDown={(e) => move(e, i)}>
          {o.label}{o.count != null ? <span className="bs-seg-n">{o.count}</span> : null}
        </button>
      ))}
    </div>
  );
}

const SEV_TONE = { fix: 'pink', high: 'pink', evidence: 'sky', look: 'neutral' };

/** One insight: what we found, why it matters, what to do, and what supports it. Collapsible. */
export function Opportunity({ o, open: openProp, onAction, onToggle, names }) {
  const [open, setOpen] = useState(Boolean(openProp));
  const id = useId();
  const toggle = () => { setOpen((v) => !v); onToggle?.(o, !open); };
  return (
    <article className={`bs-op is-${o.severity}${open ? ' is-open' : ''}`} aria-labelledby={`${id}-t`}>
      <button type="button" className="bs-op-head" aria-expanded={open} aria-controls={`${id}-b`} onClick={toggle}>
        <span className="bs-op-meta"><Tag tone={SEV_TONE[o.severity]}>{SEVERITY_LABEL[o.severity]}</Tag><span>{o.meta}</span></span>
        <span className="bs-op-t" id={`${id}-t`}>{o.title}</span>
        <svg className="bs-op-chev" viewBox="0 0 20 20" aria-hidden="true"><path d="m6 8 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="bs-op-body" id={`${id}-b`} hidden={!open}>
        <dl>
          <div><dt>What we found</dt><dd>{o.found}</dd></div>
          <div><dt>Why it matters</dt><dd>{o.why}</dd></div>
          <div><dt>What to do</dt><dd>{o.todo}</dd></div>
          {names && o.products?.length ? <div><dt>Products</dt><dd className="bs-plinks">{o.products.map((id) => <ProductLink key={id} id={id}>{names[id] || id}</ProductLink>)}</dd></div> : null}
        </dl>
        <div className="bs-op-foot">
          <span className="bs-op-src">{o.source}</span>
          {o.action ? <button type="button" className="bs-btn is-ink" onClick={() => onAction?.(o)}>{o.action.label}</button> : null}
        </div>
      </div>
    </article>
  );
}

/** Three-step documentation meter (None, Limited, Fair, Robust), EWG-style. */
export function Meter({ level, label }) {
  const n = { none: 0, limited: 1, fair: 2, robust: 3 }[level] ?? 0;
  return (
    <span className="bs-meter" role="img" aria-label={`Documentation: ${label}`}>
      {[0, 1, 2].map((i) => <i key={i} className={i < n ? 'is-on' : ''} />)}
      <b>{label}</b>
    </span>
  );
}

/** A 100% bar split into named parts (order fixed, colors fixed). Text alternative included. */
export function StackBar({ parts, label }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  return (
    <span className="bs-stack" role="img" aria-label={`${label}: ${parts.map((p) => `${p.label} ${p.value}`).join(', ')}`}>
      {total ? parts.filter((p) => p.value).map((p) => <i key={p.key} className={`is-${p.key}`} style={{ flexGrow: p.value }} title={`${p.label}: ${p.value}`} />) : <i className="is-empty" style={{ flexGrow: 1 }} />}
    </span>
  );
}

export function Note({ children }) {
  return <p className="bs-note">{children}</p>;
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="bs-empty" role="status">
      <b>{title}</b>
      {children ? <p>{children}</p> : null}
      {action}
    </div>
  );
}

export function Skeleton({ rows = 3 }) {
  return <div className="bs-skel" aria-busy="true" aria-label="Loading">{Array.from({ length: rows }, (_, i) => <i key={i} />)}</div>;
}

/** Native disclosure with consistent styling (progressive disclosure for methods and detail). */
export function More({ summary, children, open }) {
  return <details className="bs-more" open={open}><summary>{summary}</summary><div>{children}</div></details>;
}

/** Price ladder: every priced product in a category on one line, the median, yours marked.
    The scale covers the middle 90% of prices so one outlier cannot squash it; dots past it sit at the edge. */
export function PriceLadder({ ladder, focusId, name }) {
  const W = 1000; const pad = 24; const lane = 14;
  const prices = ladder.items.map((i) => i.price);
  const q = (f) => prices[Math.min(prices.length - 1, Math.max(0, Math.round(f * (prices.length - 1))))];
  const lo = Math.min(q(0.05), ...ladder.mine.map((m) => m.price)); const hi = Math.max(q(0.95), ...ladder.mine.map((m) => m.price));
  const x = (v) => pad + ((Math.min(Math.max(v, lo), hi) - lo) / Math.max(hi - lo, 1)) * (W - pad * 2);
  // Stack dots that would overlap into lanes above and below the line.
  const lanes = []; const placed = ladder.items.map((i) => {
    const cx = x(i.price); let k = 0;
    while (lanes[k] != null && cx - lanes[k] < 12) k += 1;
    lanes[k] = cx;
    return { ...i, cx, cy: 0 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * lane };
  });
  const span = Math.max(1, ...placed.map((d) => Math.abs(d.cy)));
  const mid = span + 26; const H = mid + span + 34;
  const money = (n) => `$${Number(n).toFixed(n % 1 ? 2 : 0)}`;
  return (
    <figure className="bs-ladder">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Prices in this category from ${money(ladder.min)} to ${money(ladder.max)}, median ${money(ladder.median)}. ${ladder.mine.map((m) => `${name(m)} ${money(m.price)}`).join(', ')}.`}>
        <line x1={pad} x2={W - pad} y1={mid} y2={mid} className="bs-grid" />
        <line x1={x(ladder.median)} x2={x(ladder.median)} y1={14} y2={H - 26} className="bs-ladder-med" />
        <text x={x(ladder.median)} y={10} textAnchor="middle" className="bs-axis">median {money(ladder.median)}</text>
        {placed.filter((i) => !i.you).map((i) => <circle key={i.id} cx={i.cx} cy={mid + i.cy} r={5} className="bs-ladder-dot"><title>{`${i.brand} · ${money(i.price)}`}</title></circle>)}
        {placed.filter((i) => i.you).map((i) => <circle key={i.id} cx={i.cx} cy={mid + i.cy} r={i.id === focusId ? 9 : 7} className={`bs-ladder-you${i.id === focusId ? ' is-focus' : ''}`}><title>{`${name(i)} · ${money(i.price)}`}</title></circle>)}
        <text x={pad} y={H - 4} className="bs-axis">{ladder.min < lo ? `${money(lo)} and under` : money(lo)}</text>
        <text x={W - pad} y={H - 4} textAnchor="end" className="bs-axis">{ladder.max > hi ? `${money(hi)} and over` : money(hi)}</text>
      </svg>
      <figcaption className="bs-legend"><span><i className="bs-key is-ink" aria-hidden="true" />Your products</span><span><i className="bs-key is-pink-7" aria-hidden="true" />The product you are comparing</span><span><i className="bs-key is-sky" aria-hidden="true" />Other products in the category</span></figcaption>
    </figure>
  );
}
