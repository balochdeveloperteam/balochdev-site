import { useLayoutEffect } from 'react';
import { regionalSlug, localRoutes } from '../data/regionalServices.mjs';
import { Helmet } from 'react-helmet-async';
import { absoluteCanonicalUrl } from './canonicalUrl';
import { DEFAULT_OG_IMAGE, SITE_URL } from './siteSeo';

// The client uses createRoot on prerendered pages. React 19 hoists its own
// metadata without adopting the static head nodes already in the document.
const initialSeoNodes = typeof document === 'undefined' ? [] : Array.from(document.head.querySelectorAll([
  'title',
  'link[rel="canonical"]',
  'link[rel="alternate"][hreflang]',
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[name^="twitter:"]',
  'meta[property^="og:"]',
  'meta[property^="article:"]',
  'script[type="application/ld+json"]',
].join(',')));

/**
 * Canonical and og:url always use apex SITE_URL + trailing-slash path
 * (Cloudflare Pages serves `about/index.html` as `/about/`).
 * OG/Twitter images: absolute DEFAULT_OG_IMAGE unless ogImage overrides.
 */
function resolveOgImage(img) {
  if (!img) return DEFAULT_OG_IMAGE;
  if (img.startsWith('https://') || img.startsWith('http://')) return img;
  return `${SITE_URL}${img.startsWith('/') ? img : `/${img}`}`;
}

/**
 * Per-route SEO head tags via react-helmet-async (title, canonical, OG, Twitter, robots, optional JSON-LD).
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} props.canonicalPath — path only, e.g. `/` or `/blog/my-slug` (slash normalized)
 * @param {string} [props.ogImage]
 * @param {string} [props.type='website'] — forwarded to og:type
 * @param {{published?: string, modified?: string}} [props.articleDates]
 * @param {boolean} [props.noindex=false]
 * @param {object | object[]} [props.jsonLd] — serialized into one application/ld+json script
 */
export default function Seo({
  title,
  description,
  canonicalPath,
  ogImage,
  type = 'website',
  articleDates,
  noindex = false,
  jsonLd,
}) {
  const canonical = absoluteCanonicalUrl(canonicalPath || '/');
  const service = regionalSlug(canonicalPath || '/');
  const translations=service?localRoutes(service):null;
  const imageAbsolute = resolveOgImage(ogImage);
  const ldPayload =
    jsonLd !== undefined && jsonLd !== null ? jsonLd : null;

  useLayoutEffect(() => {
    // Keep the prerendered metadata available until the first route's Helmet commits.
    initialSeoNodes.splice(0).forEach((node) => node.remove());
  }, []);

  return (
    <Helmet>
      <title>{title}</title>
      {translations && [...Object.entries(translations),['x-default',translations.en]].map(([lang,path])=>
        <link key={lang} rel="alternate" hrefLang={lang} href={absoluteCanonicalUrl(path)}/>)}
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageAbsolute} />
      {articleDates?.published && <meta property="article:published_time" content={articleDates.published} />}
      {articleDates?.modified && <meta property="article:modified_time" content={articleDates.modified} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageAbsolute} />

      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />

      {ldPayload !== null ? (
        <script type="application/ld+json">{JSON.stringify(ldPayload)}</script>
      ) : null}
    </Helmet>
  );
}
