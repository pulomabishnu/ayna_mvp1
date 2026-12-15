import React from 'react';

/* Dec 15 summary restart (founder's inspo: an orbit of planets for "top genres", a skincare diary in scalloped sky
   bands, a product on a comic starburst, a numbered top 5 on pink waves, sun rays and sparkles). Pure decoration:
   every piece is aria-hidden, drawn in brand colours (espresso, butter, pink), and its motion stops under
   prefers-reduced-motion (wrapped-v2.css). */

export function Rays({ className = '' }) {
  return <span className={`sa-rays ${className}`.trim()} aria-hidden="true" />;
}

export function Sparkles({ n = 7, className = '' }) {
  const spots = [[8, 14], [84, 10], [72, 30], [16, 46], [90, 58], [10, 78], [62, 86], [40, 8], [50, 64]].slice(0, n);
  return (
    <span className={`sa-sparkles ${className}`.trim()} aria-hidden="true">
      {spots.map(([x, y], i) => (
        <svg key={i} viewBox="0 0 24 24" style={{ left: `${x}%`, top: `${y}%`, '--i': i }}><path d="M12 1c.8 6 4.2 9.4 11 11-6.8 1.6-10.2 5-11 11-.8-6-4.2-9.4-11-11 6.8-1.6 10.2-5 11-11z" /></svg>
      ))}
    </span>
  );
}

// A comic starburst with an espresso offset shadow; children sit in the middle (her #1 product).
export function Burst({ children, className = '' }) {
  const pts = [];
  for (let i = 0; i < 28; i += 1) { const a = (Math.PI * i) / 14; const r = i % 2 ? 37 : 49; pts.push(`${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`); }
  return (
    <span className={`sa-burst ${className}`.trim()}>
      <svg className="sa-burst__shape" viewBox="0 0 100 100" aria-hidden="true">
        <polygon className="sa-burst__shadow" points={pts.join(' ')} transform="translate(3 3)" />
        <polygon className="sa-burst__fill" points={pts.join(' ')} />
      </svg>
      <span className="sa-burst__inner">{children}</span>
    </span>
  );
}

// A heart sticker, tilted, that pops on (Simply Pop inspo): "92% match".
export function HeartSticker({ children }) {
  return (
    <span className="sa-heart" aria-hidden="true">
      <svg viewBox="0 0 100 92"><path d="M50 90S4 62 4 30C4 14 16 3 30 3c9 0 16 5 20 12C54 8 61 3 70 3c14 0 26 11 26 27 0 32-46 60-46 60z" /></svg>
      <span>{children}</span>
    </span>
  );
}

// Her needs as planets on an orbit around a butter sun (the "My top genres" inspo).
export function Orbit({ items = [] }) {
  const shown = items.slice(0, 5);
  const shapes = ['ring', 'spiky', 'flower', 'ring', 'spiky'];
  return (
    <div className="sa-orbit">
      <span className="sa-orbit__sun" aria-hidden="true" />
      <svg className="sa-orbit__path" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path d="M2 0 C 70 40, 70 160, 2 200" /></svg>
      <ol className="sa-orbit__list">
        {shown.map((it, i) => (
          <li key={it.label} style={{ '--i': i, '--x': `${[18, 30, 36, 30, 18][i] ?? 24}%` }}>
            {it.art ? <span className={`sa-planet is-photo is-c${i % 3}`} aria-hidden="true">{it.art}</span> : <span className={`sa-planet is-${shapes[i]} is-c${i % 3}`} aria-hidden="true"><i /></span>}
            <span className="sa-orbit__label"><b>{i + 1}</b> {it.label}{it.count != null && <small>{it.count} {it.count === 1 ? 'match' : 'matches'}</small>}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Wavy pink bands top and bottom that drift sideways (the "Top 5 favourite products" inspo).
export function Waves() {
  return (
    <span className="sa-waves" aria-hidden="true">
      <svg className="is-top" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 0h400v30c-40 20-80 20-120 0s-80-20-120 0-80 20-120 0-40-20-40-20z" /></svg>
      <svg className="is-bottom" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 60h400V30c-40-20-80-20-120 0s-80 20-120 0-80-20-120 0-40 20-40 20z" /></svg>
    </span>
  );
}

// Her words as the graphic (Wrapped 2024: the typeface "looping and transforming across the canvas"): two tilted
// bands of big type that slide in opposite directions, one filled, one outlined.
export function TypeBands({ words = [] }) {
  const text = (words.length ? words : ['ayna']).join('  ·  ');
  const row = `${text}  ·  ${text}  ·  ${text}  ·  `;
  return (
    <span className="sa-bands" aria-hidden="true">
      <span className="sa-bands__row is-a"><span>{row}</span><span>{row}</span></span>
      <span className="sa-bands__row is-b"><span>{row}</span><span>{row}</span></span>
    </span>
  );
}
