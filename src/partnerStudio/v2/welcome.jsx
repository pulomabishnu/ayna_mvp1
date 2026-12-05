/* First visit for a brand: "Welcome, {brand}" with a short burst of confetti in ayna's colors, then
   the setup steps (or skip). Confetti is a canvas that stops by itself and never runs for people who
   prefer reduced motion. */
import React, { useEffect, useRef } from 'react';

const COLORS = ['#f7badd', '#769ebe', '#ffedac', '#3e2723', '#f4a6cd'];

function Confetti() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = c.getContext?.('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = c.clientWidth; const H = c.clientHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr);
    const bits = Array.from({ length: 140 }, (_, i) => ({
      x: W / 2 + (Math.random() - 0.5) * 80, y: H * 0.42,
      vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 5,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, color: COLORS[i % COLORS.length],
    }));
    let frame; const start = performance.now();
    const tick = (t) => {
      ctx.clearRect(0, 0, W, H);
      for (const b of bits) {
        b.vy += 0.32; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.color; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r * 2))); ctx.restore();
      }
      if (t - start < 3200) frame = requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="bs-confetti" aria-hidden="true" />;
}

export function Welcome({ brand, name, products, onStart, onSkip }) {
  const btn = useRef(null);
  useEffect(() => {
    btn.current?.focus();
    const key = (e) => { if (e.key === 'Escape') onSkip(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [onSkip]);
  const first = String(name || '').split(' ')[0];
  return (
    <div className="bs-welcome" role="dialog" aria-modal="true" aria-labelledby="bs-welcome-t">
      <Confetti />
      <div className="bs-welcome-card">
        <p className="bs-welcome-k">ayna Brand Studio</p>
        <h1 id="bs-welcome-t">Welcome, {brand}</h1>
        <p>{first ? `Hi ${first}. ` : ''}Your {products === 1 ? 'product is' : `${products} products are`} ready to look at: who {products === 1 ? 'it' : 'they'} can be recommended to, how you compare, and what to fix first.</p>
        <div className="bs-welcome-actions">
          <button type="button" ref={btn} className="bs-btn is-ink" onClick={onStart}>Show me around</button>
          <button type="button" className="bs-btn" onClick={onSkip}>Skip</button>
        </div>
        <p className="bs-welcome-note">We keep track of which pages your team uses, by company, to make Brand Studio better. More in Account.</p>
      </div>
    </div>
  );
}
