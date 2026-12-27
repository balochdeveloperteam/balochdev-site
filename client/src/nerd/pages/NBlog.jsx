import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import { fetchPublishedPosts } from '../../lib/blogData';
import { TbSearch, TbChevronDown } from 'react-icons/tb';
import { SITE_URL, ORGANIZATION_GRAPH_ID } from '../seo/siteSeo';
import { BLOG_CATEGORIES } from '../lib/blogCategories';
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
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sort = SORT_OPTIONS.find(option => option.value === searchParams.get('sort'))?.value || 'newest';
  const tag = searchParams.get('tag') || '';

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
      const hay = [p.title, p.excerpt_plain || p.excerpt, p.author_name, p.category, ...(p.tags || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });
    return sortPosts(matched, sort);
  }, [posts, search, category, tag, sort]);

  function update(filters) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(filters)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setSearchParams(next, {replace:true});
  }
  function reset(){
    setSearch('');
    update({category:'', tag:'', sort:''});
  }
  const categories = [...new Set([...BLOG_CATEGORIES, ...posts.map(p => p.category)])]
    .filter(c => c && posts.some(p=>p.category===c));
  const lead = !hasFilters && sort==='newest' ? filtered[0] : null;
  const results = lead ? filtered.slice(1) : filtered;
  const title = 'BalochDev Blog | Software, design and Balochi technology';
  const description = 'Read practical guides and project stories from BalochDev on building websites, mobile apps, business software and AI tools for Balochi speakers.';
  const schema = {
    '@context':'https://schema.org', '@type':'Blog', name:'BalochDev Blog',
    url:SITE_URL+'/blog/', description, publisher:{'@id':ORGANIZATION_GRAPH_ID,'@type':'Organization',name:'BalochDev'},
    blogPost:filtered.map(p=>({'@type':'BlogPosting',headline:p.title,url:SITE_URL+'/blog/'+p.slug+'/',
      datePublished:p.published_at || undefined, dateModified:p.updated_at || undefined,
      image:p.cover_image_url || undefined, articleSection:p.category || undefined})),
  };
  return <section className="ndx-blog-feed journal">
    <Seo title={category ? category+' | BalochDev Blog' : title} description={description}
      canonicalPath="/blog/" noindex={hasFilters||sort!=='newest'} jsonLd={schema}/>
    <div className="v-paper">
      <header className="v-wrap v15 journal-head">
        <div>
          <small>From the studio</small>
          <h1>BalochDev <em>blog</em><span>.</span></h1>
          <p>Practical guides and stories about software, design and Balochi language technology.</p>
        </div>
        <div className="journal-tools">
          <div className="v-thread" aria-hidden="true"/>
          <label className="journal-search"><TbSearch aria-hidden/>
            <input type="search" value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Search articles or authors" aria-label="Search blog posts"/>
          </label>
        </div>
      </header>
    </div>
    <div className="v-wrap">
      <button className="journal-toggle" type="button" onClick={()=>setFiltersOpen(value=>!value)}
        aria-controls="journal-filters" aria-expanded={filtersOpen}>
        Topics &amp; filters <TbChevronDown aria-hidden/>
      </button>
      <div id="journal-filters" className="journal-filters" data-open={filtersOpen}>
        <nav aria-label="Filter by category">
          {['',...categories].map(c=><button type="button" key={c}
            aria-pressed={category===c && !tag}
            onClick={()=>update({category:c,tag:''})}>{c||'All topics'}</button>)}
        </nav>
        <div className="journal-selects">
          <label><select value={tag} onChange={e=>update({tag:e.target.value,category:''})} aria-label="Filter by tag">
            <option value="">All tags</option>
            {tags.map(t=><option key={t} value={t}>#{t}</option>)}
          </select><TbChevronDown aria-hidden/></label>
          <label><select value={sort} onChange={e=>update({sort:e.target.value==='newest'?'':e.target.value})} aria-label="Sort posts">
            {SORT_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
          </select><TbChevronDown aria-hidden/></label>
        </div>
      </div>
      {(hasFilters||sort!=='newest')&&<div className="journal-count">
        <span role="status">{filtered.length} {filtered.length===1?'article':'articles'}{tag?' tagged #'+tag:category?' in '+category:''}</span>
        <button type="button" onClick={reset}>Clear filters ×</button>
      </div>}
      {loading?<p role="status" className="ndx-blog-empty">Loading articles…</p>:
        !filtered.length?<p className="ndx-blog-empty">{unavailable?'Articles are temporarily unavailable. Please try again.':'No matches. Try another topic or a shorter search.'}</p>:
        <>
          {lead&&<BlogCard post={lead} featured priority/>}
          <BlogAdSlot ad={ads?.blog_hero} variant="hero"/>
          {lead&&results.length>0&&<h2 className="journal-more">More articles</h2>}
          <div className="ndx-blog-grid">
            {results.map((post,i)=><BlogCard key={post.slug} priority={!lead&&i===0} post={post}/>)}
          </div>
        </>}
      <BlogAdSlot ad={ads?.post_sidebar_a} variant="sidebar"/>
      <nav className="journal-end" aria-label="Explore the studio">
        <Link to="/portfolio/">Explore our projects ↗</Link><Link to="/about/">Meet the team ↗</Link>
      </nav>
    </div>
  </section>;
}
