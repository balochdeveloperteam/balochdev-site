import { absoluteCanonicalUrl } from '../seo/canonicalUrl.js';
import { DEFAULT_OG_IMAGE, ORGANIZATION_GRAPH_ID, SITE_URL } from '../seo/siteSeo.js';
import { blogImageUrl } from './blogImages.js';

export function articleLanguage(post) {
  return post.slug === 'connecter-flutterflow-xano-reservation' ? 'fr' : 'en';
}

function normalizedIso(value) {
  if (!value) return undefined;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : undefined;
}

export function blogArticleDates(post) {
  const published = normalizedIso(post.published_at) || normalizedIso(post.created_at);
  const updated = normalizedIso(post.updated_at);
  const modified = published && updated && updated > published ? updated : published;
  return { published, modified };
}

function absImage(url) {
  if (!url) return DEFAULT_OG_IMAGE;
  if (url.startsWith('http://') || url.startsWith('https://')) return blogImageUrl(url);
  return `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`;
}

function plainDescription(post) {
  const raw = post.meta_description || post.excerpt || '';
  return String(raw).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
}

export function buildBlogArticleJsonLd(post, comments = []) {
  const pageUrl = absoluteCanonicalUrl(`/blog/${post.slug}`);
  const headline = (post.meta_title || post.title || '').trim();
  const description = plainDescription(post);
  const image = absImage(post.og_image_url || post.cover_image_url);
  const { published, modified } = blogArticleDates(post);

  /** @type {object} */
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${pageUrl}#article`,
    headline,
    description,
    image: [image],
    datePublished: published,
    dateModified: modified,
    author: !post.author_name || post.author_name.trim().toLowerCase() === 'balochdev'
      ? { '@type': 'Organization', '@id': ORGANIZATION_GRAPH_ID, name: 'BalochDev', url: SITE_URL }
      : { '@type': 'Person', name: post.author_name },
    publisher: { '@id': ORGANIZATION_GRAPH_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    url: pageUrl,
    inLanguage: articleLanguage(post),
    wordCount: undefined,
    interactionStatistic: [
      {
        '@type': 'InteractionCounter',
        interactionType: { '@type': 'LikeAction' },
        userInteractionCount: post.like_count || 0,
      },
      {
        '@type': 'InteractionCounter',
        interactionType: { '@type': 'CommentAction' },
        userInteractionCount: post.comment_count || comments.length || 0,
      },
    ],
  };

  if (comments.length) {
    article.comment = comments.slice(0, 20).map((c) => ({
      '@type': 'Comment',
      text: c.content,
      author: { '@type': 'Person', name: c.author_name },
      dateCreated: c.created_at,
    }));
  }

  return article;
}

export function buildBlogBreadcrumbJsonLd(post) {
  const pageUrl = absoluteCanonicalUrl(`/blog/${post.slug}`);
  /** @type {object[]} */
  const itemListElement = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteCanonicalUrl('/blog') },
  ];

  const category = String(post.category || '').trim();
  if (category) {
    // Category filters are non-canonical; point crumb at /blog/ (query stripped from SEO).
    itemListElement.push({
      '@type': 'ListItem',
      position: 3,
      name: category,
      item: absoluteCanonicalUrl('/blog'),
    });
    itemListElement.push({
      '@type': 'ListItem',
      position: 4,
      name: post.title,
      item: pageUrl,
    });
  } else {
    itemListElement.push({
      '@type': 'ListItem',
      position: 3,
      name: post.title,
      item: pageUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

export function blogSeoTitle(post) {
  const t = (post.meta_title || post.title || 'Blog').trim();
  return /\bBaloch\s*Dev\b/i.test(t) ? t : `${t} — BalochDev`;
}

export function blogSeoDescription(post) {
  const d = plainDescription(post);
  if (d) return d;
  return `Read ${post.title} on the BalochDev blog — AI, development, and Balochi language tech.`;
}

export function formatBlogDate(iso) {
  const date = normalizedIso(iso);
  return date ? new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }) : '';
}

export function authorInitials(name) {
  const parts = String(name || 'B').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return (parts[0]?.[0] || 'B').toUpperCase();
}

function escapeHtmlAttr(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * `</` inside an inline <script> can prematurely close it; escape just enough
 * to keep the JSON parseable while preventing tag termination.
 */
function escapeJsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/**
 * Server-side head-tag builder for /blog/:slug. Mirrors the tags `<Seo />`
 * renders client-side (title, description, canonical, OG, Twitter, robots,
 * Article + Breadcrumb JSON-LD) so SSR HTML matches the SPA hydration.
 * Returns a single string of head tags ready to inject before `</head>`.
 *
 * @param {object} post
 * @returns {string}
 */
export function buildBlogHeadHtml(post) {
  const title = blogSeoTitle(post);
  const description = blogSeoDescription(post);
  const canonical = absoluteCanonicalUrl(`/blog/${post.slug}`);
  const ogImage = absImage(post.og_image_url || post.cover_image_url);
  const articleLd = buildBlogArticleJsonLd(post, []);
  const breadcrumbLd = buildBlogBreadcrumbJsonLd(post);
  const { published, modified } = blogArticleDates(post);

  return [
    `<title>${escapeHtmlAttr(title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />`,
    ...(published ? [`<meta property="article:published_time" content="${published}" />`] : []),
    ...(modified ? [`<meta property="article:modified_time" content="${modified}" />`] : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />`,
    `<meta name="robots" content="index,follow" />`,
    `<script type="application/ld+json">${escapeJsonForScript([articleLd, breadcrumbLd])}</script>`,
  ].join('\n');
}
