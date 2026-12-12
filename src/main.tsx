import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './improvements.css';
import './readability.css';
import './curriculum.css';
import './beginner-playground.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
