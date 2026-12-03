/* Formatting helpers shared by Partner Studio screens. */
export const SYNTHETIC = 'Synthetic benchmark: not real consumer demand or sales';

export function fmtPct(v, digits = 0) {
  if (v == null || Number.isNaN(v)) return '–';
  if (v > 0 && v < 1 && digits === 0) return '<1%';
  const n = Math.round(v * 10 ** digits) / 10 ** digits;
  return `${n}%`;
}
export function ratePct(r) {
  if (!r || r.value == null) return '–';
  return fmtPct(r.value * 100);
}
export function money(v) {
  if (v == null) return '–';
  return `$${v >= 100 ? Math.round(v) : Number(v).toFixed(2)}`;
}
export function inScope(b) { return (b?.skus || []).some((s) => s.inScope); }

/** Compare a value with a peer median: direction plus plain-language text. */
export function vsPeers(mine, median, unit = 'pts') {
  if (mine == null || median == null) return null;
  const d = Math.round((mine - median) * 10) / 10;
  if (d === 0) return { dir: 'flat', text: `Level with the median placed peer (${median}%)` };
  return { dir: d > 0 ? 'up' : 'down', text: `${Math.abs(d)} ${unit} ${d > 0 ? 'above' : 'below'} the median placed peer (${median}%)` };
}
