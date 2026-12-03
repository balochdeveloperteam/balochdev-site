/** Configure only an event from the public team calendar. */
const publicEvent = String(import.meta.env.VITE_PUBLIC_CAL_EVENT || '').trim();
export const CAL_LINK = /^[a-z0-9-]+(?:\/[a-z0-9-]+){1,2}$/i.test(publicEvent) ? publicEvent : '';
export const CAL_NAMESPACE = '30min';
export const CAL_URL = CAL_LINK ? `https://cal.com/${CAL_LINK}` : '';
export const REQUEST_CALL_URL = '/contact/#contact-form';

export function openCalInNewTab() {
  if (typeof window === 'undefined') return;
  window.open(CAL_URL || REQUEST_CALL_URL, '_blank', 'noopener,noreferrer');
}
