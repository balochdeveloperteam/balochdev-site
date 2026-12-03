/**
 * On-demand SSR for /blog/:slug — Cloudflare Pages Function.
 *
 * Runs when no static prerendered HTML exists at dist/blog/<slug>/index.html
 * (Pages serves static assets first; Functions handle misses). Freshly published
 * posts get full SSR HTML: article body, canonical, OG/Twitter, Article +
 * Breadcrumb JSON-LD, and #balochdev-blog-bootstrap for SPA hydration.
 *
 * Shell: always use dist/spa-shell.html (bare Vite empty #root + hashed assets),
 * NEVER the prerendered homepage dist/index.html.
 *
 * Env: SUPABASE_URL + SUPABASE_ANON_KEY (or VITE_* equivalents).
 */

import { createClient } from '@supabase/supabase-js';
import { SITE_URL } from '../../src/nerd/seo/siteSeo.js';
import { blogArticleDates, buildBlogHeadHtml, formatBlogDate } from '../../src/nerd/lib/blogSeo.js';
import { blogImageUrl, optimizeBlogImages } from '../../src/nerd/lib/blogImages.js';
import { blogCategoryUrl } from '../../src/nerd/lib/blogCategories.js';
import { isFilePathname } from '../../src/nerd/seo/canonicalUrl.js';

// Pages Functions take precedence over _redirects on article routes.
const legacyDestinations = new Map([
  ['balochdevblogs', '/blog/'],
  ['why-ai-can-t-see-your-website-and-how-to-fix-it-in-5-minutes', '/blog/'],
  ["why original data is the content ai can't copy from you", '/blog/why-original-data-is-the-content-ai-cant-copy-from-you/'],
]);

function legacyBlogDestination(slug) {
  try {
    return legacyDestinations.get(decodeURIComponent(slug).toLowerCase());
  } catch {
    return undefined;
  }
}

const BLOG_POST_SELECT =
  'id, slug, title, body_html, content_html, excerpt, summary, post_type, ' +
  'cover_image_url, cover_image_alt, meta_title, meta_description, og_image_url, ' +
  'reading_time_minutes, author_name, author_member_id, published_at, updated_at, created_at, ' +
  'like_count, comment_count, tags, category, related_slugs';

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/**
 * Server-rendered article block — mirrors NBlogPost.jsx's primary DOM so bots
 * see the post body in raw HTML. React hydrates over this on the client.
 */
function buildArticleBodyHtml(post) {
  const title = escapeHtml(post.title);
  const author = escapeHtml(post.author_name || 'BalochDev');
  const { published, modified } = blogArticleDates(post);
  const dateLabel = formatBlogDate(published);
  const modifiedLabel = formatBlogDate(modified);
  const readingTime =
    Number(post.reading_time_minutes) > 0 ? `${post.reading_time_minutes} min read` : '';
  const category = post.category ? escapeHtml(post.category) : '';
  const categoryHref = post.category ? blogCategoryUrl(post.category) : '';

  const coverImg = post.cover_image_url
    ? `<div class="ndx-blog-article__hero"><img src="${escapeHtml(blogImageUrl(post.cover_image_url))}" alt="${escapeHtml(post.cover_image_alt || post.title)}" width="1200" height="630" loading="eager" /></div>`
    : '';

  // Body HTML is sanitized on save by the Worker (sanitize-html allowlist).
  const bodyHtml = optimizeBlogImages(post.content_html || post.body_html) || '<p></p>';

  const summary = post.summary?.trim();
  return `<article class="ndx-section ndx-blog-article ndx-blog-article--reading">
  <div class="ndx-container ndx-blog-article__wrap">
    <nav class="ndx-blog-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a></nav>
    <div class="ndx-blog-article__layout">
      <div class="ndx-blog-article__main">
        <header class="ndx-blog-article__header">
          <p class="ndx-eyebrow">${
            category
              ? `<a class="ndx-blog-article__cat-link" href="${escapeHtml(categoryHref)}">${category}</a> · `
              : ''
          }Blog</p>
          <h1 class="ndx-h1 ndx-blog-article__title">${title}</h1>
          <div class="ndx-blog-article__byline">
            <span>${author}</span>
            ${
              dateLabel
                ? `<span aria-hidden="true">·</span><span>Published <time datetime="${published}">${escapeHtml(dateLabel)}</time></span>`
                : ''
            }
            ${
              modifiedLabel && modifiedLabel !== dateLabel
                ? `<span aria-hidden="true">·</span><span>Updated <time datetime="${modified}">${escapeHtml(modifiedLabel)}</time></span>`
                : ''
            }
            ${
              readingTime
                ? `<span aria-hidden="true">·</span><span>${escapeHtml(readingTime)}</span>`
                : ''
            }
          </div>
        </header>
        ${coverImg}
        ${summary ? `<p class="ndx-blog-article__summary">${escapeHtml(summary)}</p>` : ''}
        <div class="ndx-blog-prose ndx-blog-prose--in-main">${bodyHtml}</div>
      </div>
    </div>
  </div>
</article>`;
}

function buildBootstrapScript(post) {
  return `<script id="balochdev-blog-bootstrap" type="application/json">${escapeJsonForScript(
    {
      slug: post.slug,
      post,
      comments: [],
      post_liked: false,
    },
  )}</script>`;
}

function notFoundHtml(slug) {
  return `<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Post not found — BalochDev</title><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="${SITE_URL}/blog/"></head><body><h1>Post not found</h1><p>The post <code>${escapeHtml(slug)}</code> doesn't exist or hasn't been published.</p><p><a href="/blog/">All posts</a></p></body></html>`;
}

/** Prefer bare Vite shell; never use prerendered homepage index.html as the template. */
async function fetchSpaShell(env, request) {
  const candidates = ['/spa-shell.html', '/spa-shell'];
  for (const path of candidates) {
    try {
      const resp = await env.ASSETS.fetch(new URL(path, request.url));
      if (resp?.ok) return resp;
    } catch (e) {
      console.error('[blog SSR] shell fetch failed', path, e?.message || e);
    }
  }
  return null;
}

/**
 * Strip conflicting SEO tags, inject exactly one blog head set, fill #root with
 * article HTML, and place #balochdev-blog-bootstrap after #root.
 */
function transformBlogHtml(shellResponse, { headHtml, articleHtml, bootstrapScript, status, headers }) {
  const removeEl = {
    element(element) {
      element.remove();
    },
  };

  return new HTMLRewriter()
    .on('title', removeEl)
    .on('link[rel="canonical"]', removeEl)
    .on('meta[name="description"]', removeEl)
    .on('meta[name="robots"]', removeEl)
    .on('meta[property^="og:"]', removeEl)
    .on('meta[property^="article:"]', removeEl)
    .on('meta[name^="twitter:"]', removeEl)
    .on('script[type="application/ld+json"]', removeEl)
    .on('script#balochdev-blog-bootstrap', removeEl)
    .on('head', {
      element(element) {
        element.append(headHtml, { html: true });
      },
    })
    .on('div#root', {
      element(element) {
        // Clears any prior children (homepage markup if wrong shell) and injects article.
        element.setInnerContent(articleHtml, { html: true });
        element.after(bootstrapScript, { html: true });
      },
    })
    .transform(
      new Response(shellResponse.body, {
        status,
        headers,
      }),
    );
}

export async function onRequestGet({ request, env, params }) {
  const requestUrl = new URL(request.url);
  const slug = String(params?.slug || '').trim();
  const legacyDestination = legacyBlogDestination(slug);
  const pathname = requestUrl.pathname;
  const canonicalPath = legacyDestination ||
    (pathname.endsWith('/') || isFilePathname(pathname) ? pathname : `${pathname}/`);
  const site = new URL(SITE_URL);
  const isProductionHost =
    requestUrl.hostname === site.hostname || requestUrl.hostname === `www.${site.hostname}`;
  const redirectUrl = new URL(isProductionHost ? SITE_URL : requestUrl.origin);
  redirectUrl.pathname = canonicalPath;
  redirectUrl.search = requestUrl.search;
  if (legacyDestination || requestUrl.origin !== redirectUrl.origin || pathname !== canonicalPath) {
    return Response.redirect(redirectUrl, 301);
  }

  async function temporarilyUnavailable() {
    const shellResp = await fetchSpaShell(env, request);
    return new Response(shellResp?.body ?? 'Service unavailable', {
      status: 503,
      headers: {
        'content-type': shellResp ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
        'retry-after': '300',
      },
    });
  }

  if (!slug) {
    return new Response(notFoundHtml(''), {
      status: 404,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
        'cache-control': 'no-store',
      },
    });
  }

  // Accept Pages secrets under either name (dashboard often only has VITE_* from GH).
  const supaUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const supaAnon = env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY;
  if (!supaUrl || !supaAnon) {
    console.error('[blog SSR] missing SUPABASE_URL/ANON (or VITE_*) — serving SPA shell');
    return temporarilyUnavailable();
  }

  const supabase = createClient(supaUrl, supaAnon, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from('blog_posts')
    .select(BLOG_POST_SELECT)
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();

  if (error) {
    console.error('[blog SSR] supabase error', error.message);
    return temporarilyUnavailable();
  }

  if (!data) {
    return new Response(notFoundHtml(slug), {
      status: 404,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
        'cache-control': 'public, max-age=30, s-maxage=60',
      },
    });
  }

  const post = {
    ...data,
    body_html: data.content_html || data.body_html || '',
    content_html: data.content_html || data.body_html || '',
    related_slugs: Array.isArray(data.related_slugs) ? data.related_slugs : [],
    tags: Array.isArray(data.tags) ? data.tags : [],
    prev_slug: null,
    next_slug: null,
    related_posts: [],
  };

  const shellResp = await fetchSpaShell(env, request);
  if (!shellResp) {
    console.error('[blog SSR] spa-shell.html not fetched');
    return temporarilyUnavailable();
  }

  const headHtml = buildBlogHeadHtml(post);
  const articleHtml = buildArticleBodyHtml(post);
  const bootstrapScript = buildBootstrapScript(post);

  return transformBlogHtml(shellResp, {
    headHtml,
    articleHtml,
    bootstrapScript,
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
      'x-robots-tag': 'index, follow',
    },
  });
}
