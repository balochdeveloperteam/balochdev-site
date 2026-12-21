import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import { fetchPublishedPosts } from '../../lib/blogData';
import { BLOG_CATEGORIES, blogCategoryUrl } from '../lib/blogCategories';
import { useBlogAds } from '../lib/useBlogAds';
import Seo from '../seo/Seo';
import BlogAdSlot from './blog/BlogAdSlot';
import BlogCard from './blog/BlogCard';
import './blog/blog.css';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'liked', label: 'Most liked' },
  { value: 'commented', label: 'Most commented' },
];

function sortPosts(posts, sort) {
  const list = [...posts];
  switch (sort) {
    case 'oldest':
      return list.sort((a, b) => new Date(a.published_at || 0) - new Date(b.published_at || 0));
    case 'liked':
      return list.sort((a, b) => (b.like_count || 0) - (a.like_count || 0));
    case 'commented':
      return list.sort((a, b) => (b.comment_count || 0) - (a.comment_count || 0));
    default:
      return list.sort((a, b) => new Date(b.published_at || 0) - new Date(a.published_at || 0));
  }
}

function snapshot() {
  try {
    const rows = JSON.parse(document.getElementById('bd-feed')?.textContent || '[]');
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

export default function NBlog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState(snapshot);
  const [loading, setLoading] = useState(posts.length === 0);
  const [unavailable, setUnavailable] = useState(false);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [tag, setTag] = useState('');

  const category = searchParams.get('category') || '';
  const hasFilters = Boolean(category || tag || search.trim());
  const ads = useBlogAds();

  useEffect(() => {
    let active = true;
    fetchPublishedPosts()
      .then((items) => { if (active) setPosts(items || []); })
      .catch(() => { if (active) setUnavailable(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const tags = useMemo(() => {
    const set = new Set();
    for (const p of posts) {
      for (const t of p.tags || []) set.add(t);
    }
    return [...set].sort();
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matched = posts.filter((p) => {
      if (category && p.category !== category) return false;
      if (tag && !(p.tags || []).includes(tag)) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.excerpt_plain || p.excerpt || ''}`.toLowerCase();
      return hay.includes(q);
    });
    return sortPosts(matched, sort);
  }, [posts, search, category, tag, sort]);

  const setCategoryFilter = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat) next.set('category', cat);
    else next.delete('category');
    setSearchParams(next, { replace: true });
    setTag('');
  };

  const visibleCategories = useMemo(() => {
    const fromPosts = new Set(posts.map((p) => p.category).filter(Boolean));
    return BLOG_CATEGORIES.filter((c) => fromPosts.has(c) || category === c);
  }, [posts, category]);

  return (
    <section className="ndx-section ndx-blog-feed">
      <Seo
        title={category ? `${category} — Blog — BalochDev` : 'Blog — BalochDev'}
        description="Read BalochDev’s articles on software development, AI integration, mobile apps, and Balochi language technology."
        canonicalPath="/blog/"
        noindex={hasFilters}
        type="website"
      />
      <div className="ndx-container">
        <header className="ndx-blog-feed__header">
          <h1 className="ndx-h1">BalochDev blog</h1>
          <p className="ndx-lead">
            Practical notes on building software, using AI, and making technology work in more languages.
          </p>
        </header>

        <div className="ndx-blog-feed__main">
          {ads?.blog_hero?.image_url ? (
            <BlogAdSlot ad={ads.blog_hero} variant="hero" />
          ) : (
            <Link className="ndx-blog-house" to="/portfolio/">Explore BalochDev projects</Link>
          )}

          <div className="ndx-blog-feed__toolbar">
            <input
              type="search"
              className="ndx-blog-feed__search"
              placeholder="Search titles and excerpts…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search blog posts"
            />
            <select
              className="ndx-blog-feed__sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort posts"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="ndx-blog-feed__filters">
            <button
              type="button"
              className={`ndx-blog-feed__chip${!category && !tag ? ' is-active' : ''}`}
              aria-pressed={!category && !tag}
              onClick={() => { setCategoryFilter(''); setTag(''); }}
            >
              All
            </button>
            {visibleCategories.map((c) => (
              <Link
                key={c}
                to={blogCategoryUrl(c)}
                className={`ndx-blog-feed__chip${category === c ? ' is-active' : ''}`}
                aria-current={category === c ? 'true' : undefined}
                onClick={() => setTag('')}
              >
                {c}
              </Link>
            ))}
            {tags.slice(0, 8).map((t) => (
              <button
                key={t}
                type="button"
                className={`ndx-blog-feed__chip${tag === t ? ' is-active' : ''}`}
                aria-pressed={tag === t}
                onClick={() => { setTag(t); setCategoryFilter(''); }}
              >
                #{t}
              </button>
            ))}
          </div>

          {category ? (
            <p className="ndx-blog-feed__active-filter">
              Showing posts in <strong>{category}</strong>
              {' · '}
              <Link to="/blog/">Clear filter</Link>
            </p>
          ) : null}

          {loading ? (
            <p className="ndx-lead">Loading posts…</p>
          ) : !filtered.length ? (
            <p className="ndx-blog-empty">{unavailable ? 'Articles are temporarily unavailable. Please try again.' : 'No posts match your filters.'}</p>
          ) : (
            <div className="ndx-blog-grid">
              {filtered.map((post, index) => <BlogCard key={post.slug} priority={index === 0} post={post} />)}
            </div>
          )}
          <BlogAdSlot ad={ads?.post_sidebar_a} variant="sidebar" />
        </div>
      </div>
    </section>
  );
}
