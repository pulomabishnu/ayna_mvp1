/**
 * The rundown's poster fonts (public/fonts/rundown-*.woff2), registered when the rundown loads. Each loads on its
 * own; if one is missing or slow, the CSS fallback shows and nothing breaks. See LICENSES.txt.
 */
const FACES = [
  ['ayna Poster', '/fonts/rundown-anton.woff2', {}],
  ['ayna Serif', '/fonts/rundown-serif.woff2', {}],
  ['ayna Serif', '/fonts/rundown-serif-italic.woff2', { style: 'italic' }],
  ['ayna Marker', '/fonts/rundown-marker.woff2', {}],
];
let started = false;
export function loadRundownFonts() {
  if (started || typeof document === 'undefined' || typeof FontFace === 'undefined' || !document.fonts) return;
  started = true;
  for (const [family, url, desc] of FACES) {
    new FontFace(family, `url(${url}) format('woff2')`, { display: 'swap', ...desc }).load()
      .then((face) => document.fonts.add(face))
      .catch(() => { /* the fallback font stays */ });
  }
}
