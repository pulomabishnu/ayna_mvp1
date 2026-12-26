import React from 'react';
import ReactDOM from 'react-dom/client';
import '../styles/fonts.css';
import './for-brands.css';
import ForBrands from './ForBrands.jsx';

const root = document.getElementById('root');
const app = <React.StrictMode><ForBrands /></React.StrictMode>;
// The build prerenders the page (scripts/prerender-for-brands.mjs); hydrate it when it is there.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
