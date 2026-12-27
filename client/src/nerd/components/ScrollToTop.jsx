import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * SPA default: land at top when the pathname changes (avoids staying scrolled near footer).
 * Uses Lenis when SmoothScroll installed it on window.ndxLenis.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      let id = hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* use the literal fragment */ }
      const target = document.getElementById(id);
      if (target) {
        const frame = requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
        return () => cancelAnimationFrame(frame);
      }
      const observer = new MutationObserver(() => {
        const node = document.getElementById(id);
        if (node) { observer.disconnect(); node.scrollIntoView({block:"start"}); }
      });
      observer.observe(document.body,{childList:true,subtree:true});
      const stop=window.setTimeout(()=>observer.disconnect(),6000);
      return ()=>{observer.disconnect();window.clearTimeout(stop)};
    }

    const lenis = typeof window !== "undefined" ? window.ndxLenis : null;
    if (lenis && typeof lenis.scrollTo === "function") {
      try {
        lenis.scrollTo(0, { immediate: true });
      } catch {
        window.scrollTo(0, 0);
      }
    } else if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    if (typeof document !== "undefined") {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname, hash]);

  return null;
}
