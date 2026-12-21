// Compare the published list with the HTML snapshot. This step runs before npm ci.
import { readFile, appendFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function compareFeed(html, rows) {
  const match = html.match(/<script[^>]+id="bd-feed"[^>]*>([\s\S]*?)<\/script>/);
  if (!match || !rows.length) throw new Error('Missing published feed or snapshot. Check the CMS and deployment.');
  const saved = JSON.parse(match[1]);
  const anchors = new Set([...html.matchAll(/<a\b[^>]*\shref="\/blog\/([^"/?#]+)\/"/g)].map(m => m[1]));
  const key = r => [r.slug, Date.parse(r.published_at), Date.parse(r.updated_at)];
  return rows.some(r => !anchors.has(r.slug)) ||
    JSON.stringify(saved.map(key).sort()) !== JSON.stringify(rows.map(key).sort());
}

async function live(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000), redirect: 'error' });
  if (!res.ok) throw new Error('Feed check failed with HTTP ' + res.status);
  return res;
}

async function run() {
  const env = process.env;
  const local = process.argv.includes('--build');
  const html = local ? await readFile('dist/blog/index.html', 'utf8') :
    await (await live('https://balochdev.com/blog/', {'User-Agent':'BalochDev-FeedCheck/1.0 (+https://balochdev.com/)'})).text();
  const url = new URL('/rest/v1/blog_posts?select=slug,published_at,updated_at&published=eq.true', env.VITE_SUPABASE_URL);
  const rows = await (await live(url, { apikey: env.VITE_SUPABASE_ANON_KEY })).json();
  const changed = compareFeed(html, rows);
  console.log('Published articles:', rows.length, 'Snapshot out of date:', changed);
  if (local && changed) throw new Error('Blog changed during build or links are missing. Rebuild before publishing.');
  if (!local && env.GITHUB_OUTPUT) await appendFile(env.GITHUB_OUTPUT, 'changed=' + changed + '\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await run();
