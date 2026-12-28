import { regionalServices, localRoutes } from '../src/nerd/data/regionalServices.mjs';
import {studioIntro,servicesIntro} from '../src/nerd/data/studioIntro.mjs';
/**
 * Generate sitemap-routes.json, robots.txt, and llms.txt into dist/ after `vite build`.
 * Public sitemap.xml is served dynamically by functions/sitemap.xml.js (live blog URLs).
 *
 * Sitemap lastmod policy (non-negotiable for non-blog URLs):
 * - Blog posts only: emit <lastmod> from real DB timestamps (via dynamic sitemap function).
 * - All other URLs: NEVER emit <lastmod>.
 */

import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { absoluteCanonicalUrl, normalizeCanonicalPath } from '../src/nerd/seo/canonicalUrl.js';
import { RESOURCE_PAGES } from '../src/nerd/data/resourcePages.js';
import {
  isPrivateSitePath,
  isSitemapExcludedPath,
  PRIVATE_ROUTES,
  ROBOTS_DISALLOW_PATHS,
  SITE_URL,
} from '../src/nerd/seo/siteSeo.js';

import { tryCreateSupabaseBuildClient } from './lib/supabaseBuildClient.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_ROOT = path.join(__dirname, '..');
const DIST = path.join(CLIENT_ROOT, 'dist');
const ROUTES_JSON = path.join(CLIENT_ROOT, '.routes', 'all-routes.json');
const PUBLIC_REDIRECTS = path.join(CLIENT_ROOT, 'public', '_redirects');

/** Optional: mirror prerender scripts so CI / local `.env` VITE_* are visible without export. */
function hydrateProcessEnvFromClientDotEnv() {
  try {
    const fp = path.join(CLIENT_ROOT, '.env');
    if (!fs.existsSync(fp)) return;
    const raw = fs.readFileSync(fp, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith('#')) continue;
      const m = /^([\w.-]+)=(.*)$/.exec(line);
      if (!m) continue;
      const k = m[1];
      if (!k.startsWith('VITE_')) continue;
      if (process.env[k] !== undefined && String(process.env[k]).length > 0) continue;
      let v = m[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
        v = v.slice(1, -1);
      }
      process.env[k] = v;
    }
  } catch {
    /* optional */
  }
}

function pathnameFromAbsoluteUrl(abs) {
  try {
    return normalizeCanonicalPath(new URL(abs).pathname || '/');
  } catch {
    return '/';
  }
}

function blogSlugFromPathname(p) {
  const bare = String(p || '').replace(/\/+$/, '') || '/';
  const m = /^\/blog\/([^/?#]+)$/.exec(bare);
  return m ? decodeURIComponent(m[1]) : null;
}

async function fetchPublishedBlogSlugs() {
  const client = tryCreateSupabaseBuildClient(() => {});
  if (!client) return [];

  try {
    const { data, error } = await client.from('blog_posts').select('slug').eq('published', true);
    if (error) {
      console.warn(`[seo:files] blog_posts slug query failed (${error.message})`);
      return [];
    }
    return (Array.isArray(data) ? data : [])
      .map((row) => (typeof row?.slug === 'string' ? row.slug.trim() : ''))
      .filter(Boolean);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.warn(`[seo:files] blog_posts slug query threw (${msg})`);
    return [];
  }
}

/**
 * Server-side 301s so Google sees one canonical URL (trailing slash) instead of client redirects.
 * @param {string[]} publicUrls absolute canonical URLs
 * @param {string[]} blogSlugs
 */
function buildTrailingSlashRedirectLines(publicUrls, blogSlugs) {
  /** @type {string[]} */
  const lines = ['', '# Auto-generated trailing-slash 301s (GSC "Page with redirect" cleanup)'];
  const seen = new Set();

  const addRule = (from, to) => {
    const key = `${from}\t${to}`;
    if (seen.has(key) || from === to) return;
    seen.add(key);
    lines.push(`${from}  ${to}  301`);
  };

  for (const abs of publicUrls) {
    const canonical = pathnameFromAbsoluteUrl(abs);
    if (canonical === '/') continue;
    const bare = canonical.replace(/\/+$/, '');
    if (!bare) continue;
    addRule(bare, canonical);
  }

  addRule('/blog', '/blog/');

  for (const slug of blogSlugs) {
    addRule(`/blog/${slug}`, `/blog/${slug}/`);
  }

  return lines;
}

async function writeMergedRedirects(publicUrls, blogSlugs) {
  let base = '';
  try {
    base = await fsPromises.readFile(PUBLIC_REDIRECTS, 'utf8');
  } catch {
    console.warn('[seo:files] public/_redirects missing — writing generated rules only.');
  }

  const generated = buildTrailingSlashRedirectLines(publicUrls, blogSlugs);
  const merged = `${base.trimEnd()}\n${generated.join('\n')}\n`;
  await fsPromises.writeFile(path.join(DIST, '_redirects'), merged, 'utf8');
  console.info(`[seo:files] merged _redirects (+${generated.length - 1} trailing-slash rules).`);
}

/**
 * Fetch published blog posts for llms.txt enumeration so AI crawlers
 * (ChatGPT, Perplexity, ClaudeBot, etc.) can discover every published article.
 * Returns posts ordered by published_at desc; empty array if Supabase unavailable.
 */
async function fetchPublishedBlogPostsForLlms() {
  /** @type {Array<{ slug: string, title: string, summary: string }>} */
  const posts = [];

  const client = tryCreateSupabaseBuildClient(() => {});
  if (!client) return posts;

  try {
    const { data, error } = await client
      .from('blog_posts')
      .select('slug, title, summary, excerpt, meta_description, published_at')
      .eq('published', true)
      .order('published_at', { ascending: false });

    if (error) {
      console.warn(`[seo:files] blog_posts llms query failed (${error.message}) — llms.txt blog list omitted.`);
      return posts;
    }

    for (const row of Array.isArray(data) ? data : []) {
      const slug = typeof row?.slug === 'string' ? row.slug.trim() : '';
      const title = typeof row?.title === 'string' ? row.title.trim() : '';
      if (!slug || !title) continue;
      const rawSummary = row?.summary || row?.excerpt || row?.meta_description || '';
      const summary = String(rawSummary).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
      posts.push({ slug, title, summary });
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.warn(`[seo:files] blog_posts llms query threw (${msg}) — llms.txt blog list omitted.`);
  }

  return posts;
}

function assertNoPrivateInPublicUrls(publicAbsUrls, publicPathnames) {
  for (let i = 0; i < publicAbsUrls.length; i += 1) {
    const u = publicAbsUrls[i];
    const pListed = publicPathnames[i];
    const pParsed = pathnameFromAbsoluteUrl(u);
    if (isPrivateSitePath(pListed) || isPrivateSitePath(pParsed)) {
      throw new Error(`[seo:files] Assertion failed — private route leaked into SEO output: ${u}`);
    }
  }
}

function buildRobotsTxt() {
  const disallowRoots = [
    ...[PRIVATE_ROUTES.ADMIN_ROOT, PRIVATE_ROUTES.TEAM_ROOT].map((root) =>
      root.startsWith('/') ? root : `/${root}`,
    ),
    ...ROBOTS_DISALLOW_PATHS.map((p) => (p.startsWith('/') ? p : `/${p}`)),
  ];
  const uniqueDisallow = [...new Set(disallowRoots)];

  const lines = [
    'User-agent: *',
    'Allow: /',
    '# Private areas. Public forms can be crawled to read their noindex tag.',
    ...uniqueDisallow.map((d) => `Disallow: ${d}`),
    '# Cloudflare email-protection / cdn-cgi artifacts (404 in GSC if crawled)',
    'Disallow: /cdn-cgi/',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ];

  return lines.join('\n');
}

function buildLlmsTxt(blogPosts = []) {
  const guides = Object.entries(RESOURCE_PAGES).map(([slug, guide]) => {
    const url = absoluteCanonicalUrl(`/resources/${slug}`);
    return `- [${guide.title}](${url}) — ${guide.description}`;
  });
  const translations = ['ar', 'fa'].map(lang =>
    Object.entries(regionalServices).map(([slug, entry]) =>
      '- ['+entry[lang][0]+']('+absoluteCanonicalUrl(localRoutes(slug)[lang])+')'
    ).join('\n')
  ).join('\n\n');
  const header = `# BalochDev

${studioIntro} ${servicesIntro}

The studio also develops Balochi-language products, including Bezan AI for multilingual AI tools and Suroz AI for music creation.

## Key URLs

- [Home](${SITE_URL}/) — Studio overview, services, and recent work.
- [Services](${absoluteCanonicalUrl('/services')}) — Websites, mobile and desktop apps, business systems, SaaS and automation.
- [Pricing](${absoluteCanonicalUrl('/pricing')}) — Starting prices in USD and enquiry options.
- [Result day in Hoshab](${absoluteCanonicalUrl('/portfolio/gbhsh')}) — School exam results case study.
- [العربية](${absoluteCanonicalUrl('/ar')}) — الخدمات والأسعار وطلب عرض سعر.
- [فارسی](${absoluteCanonicalUrl('/fa')}) — خدمات، قیمت و درخواست مشاوره.
- [Technologies](${absoluteCanonicalUrl('/technologies')}) — Stack we work with (React, Next.js, Node, Supabase, AI tooling).
- [Portfolio](${absoluteCanonicalUrl('/portfolio')}) — Selected client and partner projects.
- [Apps](${absoluteCanonicalUrl('/apps')}) — BalochDev-built apps and tools.
- [About](${absoluteCanonicalUrl('/about')}) — Who we are.
- [FAQ](${absoluteCanonicalUrl('/faq')}) — Common questions about services, pricing, and process.
- [Blog](${absoluteCanonicalUrl('/blog')}) — Articles, notes, and updates.
- [Advertise](${absoluteCanonicalUrl('/advertise')}) — Reach the BalochDev audience.
- [Estimate](${absoluteCanonicalUrl('/estimate')}) — AI-assisted project estimate.
- [Contact](${absoluteCanonicalUrl('/contact')}) — Get in touch.
- [Brand guidelines](${absoluteCanonicalUrl('/brand')}) — Official logos, colours, typography, and attribution.

## Arabic and Persian service pages

${translations}

## Engineering guides

${guides.join('\n')}
`;

  if (!blogPosts.length) return header;

  const lines = [header, '## Articles', ''];
  for (const post of blogPosts) {
    const url = absoluteCanonicalUrl(`/blog/${post.slug}`);
    const summary = post.summary ? ` — ${post.summary}` : '';
    lines.push(`- [${post.title}](${url})${summary}`);
  }
  lines.push('');
  return lines.join('\n');
}

async function main() {
  hydrateProcessEnvFromClientDotEnv();

  await fsPromises.access(DIST).catch(() => {
    console.error('[seo:files] dist/ missing — run `npm run build` first.');
    process.exit(1);
  });

  let raw;
  try {
    raw = await fsPromises.readFile(ROUTES_JSON, 'utf8');
  } catch {
    console.error('[seo:files] Missing .routes/all-routes.json — run `npm run routes:enumerate` first.');
    process.exit(1);
  }

  /** @type {{ urls?: unknown }} */
  const data = JSON.parse(raw);
  const manifestUrls = Array.isArray(data.urls) ? data.urls.map((u) => String(u).trim()) : [];

  /** @type {string[]} */
  const publicUrls = [];
  /** @type {string[]} */
  const publicPaths = [];

  manifestUrls.push(absoluteCanonicalUrl('/portfolio/gbhsh/'));
  manifestUrls.push(absoluteCanonicalUrl('/portfolio/gbhsh/checklist/'));
  for (const abs of manifestUrls) {
    const pathname = pathnameFromAbsoluteUrl(abs);
    const barePrivate = pathname.replace(/\/+$/, '') || '/';
    if (pathname === '/404' || pathname === '/404/') continue;
    if (isPrivateSitePath(barePrivate)) continue;
    const canonicalAbs = absoluteCanonicalUrl(pathname);
    publicUrls.push(canonicalAbs);
    publicPaths.push(pathname);
  }

  assertNoPrivateInPublicUrls(publicUrls, publicPaths);

  /** Static routes only — blog posts are merged at request time by functions/sitemap.xml.js */
  const staticSitemapUrls = publicUrls.filter((absUrl) => {
    const pathname = pathnameFromAbsoluteUrl(absUrl);
    if (blogSlugFromPathname(pathname)) return false;
    if (isSitemapExcludedPath(pathname)) return false;
    return true;
  });

  const blogSlugs = await fetchPublishedBlogSlugs();
  await writeMergedRedirects(publicUrls, blogSlugs);

  const sitemapRoutesPayload = {
    siteUrl: SITE_URL,
    generatedAt: new Date().toISOString(),
    urls: staticSitemapUrls,
    urlCount: staticSitemapUrls.length,
  };
  await fsPromises.writeFile(
    path.join(DIST, 'sitemap-routes.json'),
    `${JSON.stringify(sitemapRoutesPayload, null, 2)}\n`,
    'utf8',
  );

  // Remove stale static sitemap so /sitemap.xml is handled by functions/sitemap.xml.js.
  await fsPromises.unlink(path.join(DIST, 'sitemap.xml')).catch(() => {});

  await fsPromises.writeFile(path.join(DIST, 'robots.txt'), buildRobotsTxt(), 'utf8');

  const blogPostsForLlms = await fetchPublishedBlogPostsForLlms();
  await fsPromises.writeFile(path.join(DIST, 'llms.txt'), buildLlmsTxt(blogPostsForLlms), 'utf8');

  const blogCountInManifest = publicUrls.filter((u) =>
    /\/blog\/[^/]+$/.test(pathnameFromAbsoluteUrl(u)),
  ).length;
  console.info(
    `[seo:files] wrote sitemap-routes.json (${staticSitemapUrls.length} static URLs; ${blogCountInManifest} blog URLs in build manifest are served dynamically), robots.txt, llms.txt (${blogPostsForLlms.length} articles).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
