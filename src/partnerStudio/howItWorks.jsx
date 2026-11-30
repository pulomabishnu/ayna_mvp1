/* One short explainer for the simulation pages. Open on a brand's first visit,
   a one-line toggle after "Got it" (remembered in this browser). */
import React, { useState } from 'react';

const KEY = 'ps-how-sim-seen';
const seen = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };

export function SimExplainer({ scenarios, category }) {
  const [open, setOpen] = useState(() => !seen());
  const done = () => { try { localStorage.setItem(KEY, '1'); } catch { /* private mode */ } setOpen(false); };
  return (
    <details className="ps-how" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>How recommendations work</summary>
      <ol>
        <li><b>{scenarios ? `${scenarios} test shoppers` : 'Test shoppers'}</b>{category ? ` in ${category.toLowerCase()}` : ''}, each with a need, a budget, a product format and safety answers (like allergies or pregnancy). Each test shopper is a <b>scenario</b>.</li>
        <li><b>ayna’s matching engine picks a top 3</b> for each one. It’s the same engine the app uses, and partner status never changes the result.</li>
        <li><b>These pages count how often your products make the top 3</b>, and the reason when they don’t.</li>
      </ol>
      <p>Simulated. Not real shoppers, sales or medical advice.</p>
      <button type="button" className="ps-btn ps-btn--sm" onClick={done}>Got it</button>
    </details>
  );
}
