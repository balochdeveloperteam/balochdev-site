/**
 * Dynamic sitemap.xml — Cloudflare Pages Function.
 *
 * Static marketing/tech/service URLs come from dist/sitemap-routes.json (build artifact).
 * Published blog posts are fetched live from Supabase so new posts appear without redeploying.
 */

import { createClient } from '@supabase/supabase-js';

import { absoluteCanonicalUrl, normalizeCanonicalPath } from '../src/nerd/seo/canonicalUrl.js';
import { SITE_URL } from '../src/nerd/seo/siteSeo.js';
import { localRoutes, regionalServices } from '../src/nerd/data/regionalServices.mjs';

const SITEMAP_NS = 'http://www.sitemaps.org/schemas/sitemap/0.9';

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatSitemapLastMod(value) {
  if (value === null || value === undefined || value === '') return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function resolveBlogLastmodRow(row) {
  const candidates = [row?.updated_at, row?.published_at, row?.created_at];
  for (const v of candidates) {
    const lm = formatSitemapLastMod(v);
    if (lm) return lm;
  }
  return null;
}

function isIndividualBlogPostPath(pathname) {
  const p = normalizeCanonicalPath(pathname);
  return /^\/blog\/[^/]+\/$/.test(p);
}

function buildSitemapXml(entries) {
  const locations = new Set(entries.map(entry => entry.loc));
  const alternates = new Map();
  for (const service of [null, ...Object.keys(regionalServices)]) {
    const routes = localRoutes(service);
    const versions = Object.entries(routes).map(([lang, path]) => [lang, absoluteCanonicalUrl(path)]);
    if (!versions.every(([, url]) => locations.has(url))) continue;
    for (const [, url] of versions) alternates.set(url, [...versions, ['x-default', absoluteCanonicalUrl(routes.en)]]);
  }
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<urlset xmlns="${escapeXml(SITEMAP_NS)}" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
  ];

  for (const entry of entries) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }
    for (const [lang, href] of alternates.get(entry.loc) || []) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}" />`);
    }
    lines.push('  </url>');
  }

  lines.push('</urlset>');
  lines.push('');
  return lines.join('\n');
}

async function fetchStaticRouteUrls(env, request) {
  const resp = await env.ASSETS.fetch(new URL('/sitemap-routes.json', request.url));
  if (!resp.ok) {
    throw new Error(`Static sitemap routes unavailable (${resp.status})`);
  }

  const data = await resp.json();
  if (!Array.isArray(data?.urls) || !data.urls.length) throw new Error('Empty sitemap routes');
  return data.urls.filter((url) =>
    typeof url === 'string' && url.startsWith(`${SITE_URL}/`) &&
    !isIndividualBlogPostPath(new URL(url).pathname));
}

async function fetchPublishedBlogRows(env) {
  const supaUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const supaAnon = env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY;
  if (!supaUrl || !supaAnon) {
    throw new Error('Missing Supabase configuration');
  }

  const supabase = createClient(supaUrl, supaAnon, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug, published_at, created_at, updated_at')
    .eq('published', true)
    .order('published_at', { ascending: false });

  if (error) {
    throw new Error(`Blog sitemap query failed: ${error.message}`);
  }

  return Array.isArray(data) ? data : [];
}

export async function onRequestHead(context) {
  const response = await onRequestGet(context);
  return new Response(null, {status: response.status, headers: response.headers});
}

export async function onRequestGet({ request, env }) {
  let staticUrls;
  let blogRows;
  try {
    [staticUrls, blogRows] = await Promise.all([
      fetchStaticRouteUrls(env, request),
      fetchPublishedBlogRows(env),
    ]);
  } catch (error) {
    console.error('[sitemap]', error.message);
    return new Response('Sitemap temporarily unavailable', {
      status: 503,
      headers: { 'cache-control': 'no-store', 'retry-after': '300' },
    });
  }

  /** @type {Map<string, { loc: string, lastmod?: string }>} */
  const byLoc = new Map();

  for (const abs of staticUrls) {
    byLoc.set(abs, { loc: abs });
  }

  for (const row of blogRows) {
    const slug = typeof row?.slug === 'string' ? row.slug.trim() : '';
    if (!slug) continue;
    const loc = absoluteCanonicalUrl(`/blog/${slug}`);
    const lastmod = resolveBlogLastmodRow(row);
    byLoc.set(loc, lastmod ? { loc, lastmod } : { loc });
  }

  const entries = [...byLoc.values()].sort((a, b) => a.loc.localeCompare(b.loc));
  const xml = buildSitemapXml(entries);

  return new Response(xml, {
    status: 200,
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
