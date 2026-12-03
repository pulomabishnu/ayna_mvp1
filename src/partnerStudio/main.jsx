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

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><PartnerStudio /></React.StrictMode>);
