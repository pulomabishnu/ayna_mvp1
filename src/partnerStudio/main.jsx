import '../polyfills.js';
import React from 'react';
import ReactDOM from 'react-dom/client';
import '../styles/fonts.css';
import '../styles/ay-tokens.css';
import './partner-studio.css';
import './bento.css';
import './polish.css';
import './disclosure.css';
import './reports.css';
import './clean.css';
import './brand.css';
import './v2.css';
import PartnerStudio from './PartnerStudio.jsx';
import { authFetch } from './auth.js';
import { ApplyPage } from './v2/apply.jsx';

// /brand-studio/apply is the public application form; everything else is Brand Studio.
const applying = /\/apply\/?$/.test(window.location.pathname) || new URLSearchParams(window.location.search).get('view') === 'apply';

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode>{applying ? <ApplyPage /> : <PartnerStudio fetcher={authFetch} />}</React.StrictMode>);
