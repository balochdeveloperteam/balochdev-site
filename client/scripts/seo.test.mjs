import {test} from 'node:test';
import {readFileSync, statSync} from 'node:fs';
import assert from 'node:assert/strict';
import {compareFeed} from './check-feed.mjs';
import {articleLanguage, buildBlogArticleJsonLd} from '../src/nerd/lib/blogSeo.js';
import {articleNextStep} from '../src/nerd/lib/articleNextStep.js';
import {canonicalizeLegacyBlogLinks} from '../src/nerd/lib/blogLinks.js';

const row = {slug:'test-post',published_at:'2026-03-15',updated_at:'2026-03-18'};
test('Hoshab story and printable checklist keep their public routes and resources', () => {
  const root = new URL('../public/portfolio/gbhsh/', import.meta.url);
  const story = readFileSync(new URL('index.html', root), 'utf8');
  const checklist = readFileSync(new URL('checklist/index.html', root), 'utf8');
  for (const [html, suffix] of [[story, ''], [checklist, 'checklist/']]) {
    assert.ok(html.includes('rel="canonical" href="https://balochdev.com/portfolio/gbhsh/' + suffix + '"'));
    assert.ok(html.includes('href="/services/school/"'));
  }
  assert.ok(story.includes('href="/portfolio/gbhsh/checklist/"'));
  assert.ok(story.includes('href="https://www.gbhsh.edu.pk/"'));
  assert.ok(checklist.includes('href="/portfolio/gbhsh/"'));
  for (const file of ['hoshab.pdf', 'overview.pdf', 'story.js', 'story.css', 'cover.png']) {
    assert.ok(story.includes(file));
    assert.ok(statSync(new URL(file, root)).size > 0);
  }
});
const snapshot = '<script id="bd-feed" type="application/json">' + JSON.stringify([row]) + '</script>';
const html = snapshot + '<a href="/blog/test-post/">Read</a>';

test('refresh on new, edited, removed or unlinked articles only', () => {
  assert.equal(compareFeed(html,[row]),false);
  assert.equal(compareFeed(html,[row,{...row,slug:'new'}]),true);
  assert.equal(compareFeed(html,[{...row,updated_at:'2026-03-22'}]),true);
  assert.equal(compareFeed(snapshot,[row]),true);
  assert.equal(compareFeed(html.replace('[{','[{"slug":"removed"},{'),[row]),true);
  assert.throws(()=>compareFeed('',[row]));
  assert.throws(()=>compareFeed(html,[]));
});

test('article language and bylines agree with the publication', () => {
  const post={...row,slug:'connecter-flutterflow-xano-reservation',title:'Réservations'};
  assert.equal(articleLanguage(post),'fr');
  const getArticle = p => [buildBlogArticleJsonLd(p)].flat().find(x=>x['@type']==='BlogPosting');
  assert.equal(getArticle(post).inLanguage,'fr');
  assert.equal(getArticle(post).author['@type'],'Organization');
  assert.equal(getArticle({...post,author_name:'Example Writer'}).author['@type'],'Person');
  assert.equal(articleLanguage(row),'en');
  assert.equal(articleNextStep(post.slug).href,'/technologies/backend/xano/');
  assert.equal(articleNextStep('laptop-buying'),undefined);
});

test('normalize contact hrefs on this site only', () => {
  const input='<a href="/contact?src=blog#form">Contact</a><a href="https://example.com/contact">External</a>';
  assert.equal(canonicalizeLegacyBlogLinks(input),input.replace('/contact?', '/contact/?'));
});
