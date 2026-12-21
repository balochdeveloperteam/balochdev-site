// The Cloudflare Google tag gateway supplies the tag and tracks browser history.
const tagId = 'G-PB4XH55BPP';
const key = 'bd-analytics-v1';
export const settingsEvent = 'bd:analytics-settings';

export function choice() {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function tag(...args) {
  try {
    window.gtag?.(...args);
  } catch {
    // A blocked analytics script must never cause a successful form to fail.
  }
}

export function setChoice(allowed) {
  const alreadyEnabled = choice() === 'yes';
  try {
    window.localStorage.setItem(key, allowed ? 'yes' : 'no');
  } catch {
    // If preferences cannot be saved, keep optional tracking off.
    allowed = false;
  }
  window['ga-disable-' + tagId] = !allowed;
  tag('consent', 'update', { analytics_storage: allowed ? 'granted' : 'denied' });
  if (allowed && !alreadyEnabled) {
    // This first page was loaded with GA disabled. Subsequent views use the gateway.
    track('page_view');
  }
  if (!allowed) {
    for (const name of ['_ga', '_ga_PB4XH55BPP']) {
      document.cookie = name + '=; Path=/; Max-Age=0; SameSite=Lax';
      document.cookie = name + '=; Path=/; Domain=balochdev.com; Max-Age=0; SameSite=Lax';
    }
  }
}

export function track(event, method) {
  if (choice() !== 'yes' || window['ga-disable-' + tagId]) return;
  if (/^\/(login|team|admin)(\/|$)/i.test(location.pathname)) return;
  tag('event', event, {
    send_to: tagId,
    page_location: location.origin + location.pathname,
    ...(method ? { method } : {}),
  });
}
