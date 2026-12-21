import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { isPrivateSitePath } from '../seo/siteSeo';
import { choice, setChoice, settingsEvent, track } from '../lib/analytics';
import './analytics.css';

export default function GoogleAnalytics() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Avoid serializing a visitor's consent UI into public snapshots.
    if (location.hostname === 'balochdev.com' && !choice()) setVisible(true);
    function show() { setVisible(true); }
    function onClick(event) {
      const url = event.target.closest?.('a[href]')?.href;
      if (url && new URL(url).hostname === 'wa.me') track('whatsapp_click');
    }
    window.addEventListener(settingsEvent, show);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener(settingsEvent, show);
      document.removeEventListener('click', onClick);
    };
  }, []);

  if (!visible || isPrivateSitePath(pathname)) return null;
  function decide(allowed) {
    setChoice(allowed);
    setVisible(false);
  }

  return createPortal(
    <aside className="bd-analytics" aria-label="Analytics preferences">
      <strong>Allow analytics cookies?</strong>
      <p>Help us measure page visits and inquiries with Google Analytics. You can change your choice in the footer. <a href="/privacy/">Privacy</a></p>
      <div>
        <button type="button" onClick={() => decide(false)}>Decline</button>
        <button type="button" onClick={() => decide(true)}>Allow analytics</button>
      </div>
    </aside>, document.body,
  );
}
