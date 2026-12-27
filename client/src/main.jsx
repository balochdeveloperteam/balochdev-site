import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './tailwind.css';
import './nerd/theme.css';

// A tab opened before a deployment may ask for an expired route chunk.
// Retry a public navigation once. Never reload private editors or a draft form.
window.addEventListener('vite:preloadError', (event) => {
  if (!navigator.onLine || /^\/(admin|team|login)(\/|$)/.test(location.pathname)) return;
  if (Array.from(document.querySelectorAll('textarea,input:not([type=hidden])')).some(n => n.value !== n.defaultValue)) return;
  try {
    const key = 'bd:route-retry';
    if (Date.now() - Number(sessionStorage.getItem(key)) < 60000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch { return; }
  event.preventDefault();
  location.reload();
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);
