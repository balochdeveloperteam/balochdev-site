import { SITE_URL } from '../seo/siteSeo.js';

const legacyDestinations = new Map([
  ['balochdevblogs', '/blog/'],
  ['why-ai-can-t-see-your-website-and-how-to-fix-it-in-5-minutes', '/blog/'],
  ["why original data is the content ai can't copy from you", '/blog/why-original-data-is-the-content-ai-cant-copy-from-you/'],
  ['how-to-get-your-business-found-by-ai-search', '/blog/how-to-get-cited-by-chatgpt-search-a-practical-guide-2026/'],
]);

export function legacyBlogDestination(slug) {
  try {
    return legacyDestinations.get(decodeURIComponent(slug).toLowerCase());
  } catch {
    return undefined;
  }
}

/** Point article links at their live destinations without rewriting stored content. */
export function canonicalizeLegacyBlogLinks(html) {
  return html.replace(/(<a\b[^>]*?\shref\s*=\s*)(["'])([^"']+)\2/gi, (match, prefix, quote, href) => {
    if (!URL.canParse(href, SITE_URL)) return match;
    const url = new URL(href, SITE_URL);
    if (url.origin !== SITE_URL) return match;
    const slug = url.pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
    const destination = url.pathname === '/contact' ? '/contact/' : slug && legacyBlogDestination(slug);
    return destination ? `${prefix}${quote}${destination}${url.search}${url.hash}${quote}` : match;
  });
}
