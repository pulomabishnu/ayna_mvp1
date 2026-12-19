// Prerenders /for-brands (dist/for-brands.html): the page's HTML is there before JavaScript runs,
// so the headline paints at once and search engines read the whole page. main.jsx then hydrates it.
// Same approach as prerender-home.mjs (Vite's SSR loader), much simpler: the page needs no browser
// globals to render (its effects only run in the browser).
import fs from 'node:fs';
import { createServer } from 'vite';

const file = new URL('../dist/for-brands.html', import.meta.url);
if (!fs.existsSync(file)) { console.log('prerender-for-brands: dist/for-brands.html not found, skipped'); process.exit(0); }
let html = '';
const vite = await createServer({ root: new URL('..', import.meta.url).pathname, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false, watch: null } });
try {
  const React = (await import('react')).default;
  const { renderToString } = await import('react-dom/server');
  const ForBrands = (await vite.ssrLoadModule('/src/forBrands/ForBrands.jsx')).default;
  html = renderToString(React.createElement(ForBrands));
} catch (e) {
  console.log(`prerender-for-brands: skipped (${e.message})`);
} finally {
  await vite.close();
}
if (html) {
  const page = fs.readFileSync(file, 'utf8');
  if (!page.includes('<div id="root"></div>')) { console.log('prerender-for-brands: no empty #root, skipped'); process.exit(0); }
  fs.writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
  console.log(`prerender-for-brands: ${Math.round(html.length / 1024)} KB of HTML`);
}
