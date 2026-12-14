import './tokens.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { i18n } from './i18n/config';
// Self-hosted fonts (no request to Google): the same weights the stylesheets use.
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
// Only the italic accent in the overview heading; Latin covers German and English.
import '@fontsource/gelasio/latin-400-italic.css';
import './styles.css';
import './beginner-playground.css';

function syncDocument() {
  document.documentElement.lang = i18n.resolvedLanguage ?? i18n.language;
  document.title = i18n.t('app.meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('app.meta.description'));
}
syncDocument();
i18n.on('languageChanged', syncDocument);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
