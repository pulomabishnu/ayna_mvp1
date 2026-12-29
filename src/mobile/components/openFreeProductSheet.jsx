import React from 'react';
import { createRoot } from 'react-dom/client';
import FreeProductSheet from './FreeProductSheet.jsx';

/**
 * Update #2: opens the free product flow on its own, for the "Your free product is ready" push
 * (api/_rewardPush.js). Mounted over the app, removed when she closes it. One at a time.
 */
let open = null;
export function openFreeProductSheet(stage = 'progress') {
  if (typeof document === 'undefined' || open) return;
  const host = document.createElement('div');
  (document.querySelector('.ayna-mobile') || document.body).appendChild(host);
  const root = createRoot(host);
  const close = () => { root.unmount(); host.remove(); open = null; };
  open = close;
  root.render(<FreeProductSheet stage={stage === 'reward' ? 'reward' : 'progress'} onClose={close} />);
}
