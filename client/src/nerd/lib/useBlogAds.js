import { useEffect, useState } from 'react';

import { apiUrl } from '../../lib/api';

/**
 * Client-only fetch of live ads (not included in prerender HTML).
 * @returns {Record<string, object|null>|null} null while loading; then placement map.
 */
export function useBlogAds() {
  const [ads, setAds] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(apiUrl('/api/ads'))
      .then((r) => (r.ok ? r.json() : { ads: {} }))
      .then((data) => {
        // Retire the baked-in "AI Music soon" banner. Future artwork in this slot stays enabled.
        const ads = { ...data.ads };
        if (ads.post_sidebar_b?.image_url?.includes('/balochdev/ads/qhnua1wznvh1oddkfbeu.')) {
          delete ads.post_sidebar_b;
        }
        if (!cancelled) setAds(ads);
      })
      .catch(() => {
        if (!cancelled) setAds({});
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return ads;
}
