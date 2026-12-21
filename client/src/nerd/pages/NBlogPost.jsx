import { articleNextStep } from '../lib/articleNextStep.js';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { apiUrl } from '../../lib/api';
import { fetchPublishedPostBySlug, normalizePost } from '../../lib/blogData';
import { blogCategoryUrl } from '../lib/blogCategories';
import { blogImageUrl } from '../lib/blogImages.js';
import {
  articleLanguage,
  blogArticleDates,
  blogSeoDescription,
  blogSeoTitle,
  buildBlogArticleJsonLd,
  buildBlogBreadcrumbJsonLd,
  formatBlogDate,
} from '../lib/blogSeo';
import { getVisitorKey } from '../lib/visitorKey';
import Seo from '../seo/Seo';
import BlogAvatar from './blog/BlogAvatar';
import BlogBreadcrumb from './blog/BlogBreadcrumb';
import BlogCard from './blog/BlogCard';
import BlogComments from './blog/BlogComments';
import BlogLikeButton from './blog/BlogLikeButton';
import BlogArticleBody from './blog/BlogArticleBody';
import BlogAdSlot from './blog/BlogAdSlot';
import BlogShareRow from './blog/BlogShareRow';
import SocialLinksRow from '../components/SocialLinksRow';
import { useBlogAds } from '../lib/useBlogAds';
import './blog/blog.css';

const BOOTSTRAP_ID = 'balochdev-blog-bootstrap';

function readBlogBootstrap(slug) {
  const el = document.getElementById(BOOTSTRAP_ID);
  if (!el?.textContent?.trim()) return null;
  try {
    const parsed = JSON.parse(el.textContent);
    if (!parsed || parsed.slug !== slug) return null;
    const post = normalizePost(parsed.post);
    if (!post) return null;
    return {
      post,
      comments: Array.isArray(parsed.comments) ? parsed.comments : [],
      postLiked: !!parsed.post_liked,
    };
  } catch {
    return null;
  }
}

export default function NBlogPost() {
  const { slug } = useParams();
  const bootstrap = slug ? readBlogBootstrap(slug) : null;
  const ads = useBlogAds();

  const [post, setPost] = useState(bootstrap?.post ?? null);
  const [comments, setComments] = useState(bootstrap?.comments ?? []);
  const [postLiked, setPostLiked] = useState(bootstrap?.postLiked ?? false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!slug) return undefined;
    let cancelled = false;

    const boot = readBlogBootstrap(slug);
    if (!boot?.post) {
      fetchPublishedPostBySlug(slug)
        .then((incoming) => {
          if (cancelled) return;
          if (!incoming) {
            setMissing(true);
            return;
          }
          setPost((prev) => ({ ...prev, ...incoming }));
          setMissing(false);
        })
        .catch(() => {});
    }

    const vk = getVisitorKey();
    fetch(apiUrl(`/api/blog/${slug}/comments?visitor_key=${encodeURIComponent(vk)}`))
      .then(async (res) => {
        if (cancelled || !res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.comments)) setComments(data.comments);
        if (typeof data.post_liked === 'boolean') setPostLiked(data.post_liked);
        if (typeof data.like_count === 'number') {
          setPost((prev) => (prev ? { ...prev, like_count: data.like_count } : prev));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const jsonLd = useMemo(() => {
    if (!post) return null;
    return [buildBlogArticleJsonLd(post, comments), buildBlogBreadcrumbJsonLd(post)];
  }, [post, comments]);

  const breadcrumbItems = useMemo(() => {
    if (!post) return [];
    const items = [
      { label: 'Home', to: '/' },
      { label: 'Blog', to: '/blog/' },
    ];
    if (post.category) {
      items.push({ label: post.category, to: blogCategoryUrl(post.category) });
    }
    items.push({ label: post.title });
    return items;
  }, [post]);

  if (missing) {
    return (
      <section className="ndx-section ndx-blog-article">
        <div className="ndx-container ndx-blog-article__wrap">
          <h1 className="ndx-h1">Post not found</h1>
          <Link to="/blog/" className="ndx-btn">← All posts</Link>
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="ndx-section ndx-blog-article">
        <div className="ndx-container ndx-blog-article__wrap">
          <p className="ndx-eyebrow">Blog</p>
          <p className="ndx-lead">Loading…</p>
        </div>
      </section>
    );
  }

  const ogImage = blogImageUrl(post.og_image_url || post.cover_image_url) || undefined;
  const next = articleNextStep(post.slug);
  const articleDates = blogArticleDates(post);
  const publishedLabel = formatBlogDate(articleDates.published);
  const modifiedLabel = formatBlogDate(articleDates.modified);
  const isImageCaption = post.post_type === 'image_caption';

  return (
    <article lang={articleLanguage(post)} className="ndx-section ndx-blog-article ndx-blog-article--reading">
      <Seo
        title={blogSeoTitle(post)}
        description={blogSeoDescription(post)}
        canonicalPath={`/blog/${slug}`}
        ogImage={ogImage}
        type="article"
        articleDates={articleDates}
        jsonLd={jsonLd}
      />
      <div className="ndx-container ndx-blog-article__wrap">
        <BlogBreadcrumb items={breadcrumbItems} />

        <div className="ndx-blog-article__layout">
          <div className="ndx-blog-article__main">
            <header className="ndx-blog-article__header">
              <p className="ndx-eyebrow">
                {post.category ? (
                  <Link to={blogCategoryUrl(post.category)} className="ndx-blog-article__cat-link">
                    {post.category}
                  </Link>
                ) : null}
                {post.category ? ' · ' : ''}
                Blog
              </p>
              <h1 className="ndx-h1 ndx-blog-article__title">{post.title}</h1>
              <div className="ndx-blog-article__byline">
                <BlogAvatar name={post.author_name} url={post.author_avatar_url} />
                <span>{post.author_name}</span>
                {publishedLabel ? (
                  <>
                    <span aria-hidden>·</span>
                    <span>Published <time dateTime={articleDates.published}>{publishedLabel}</time></span>
                  </>
                ) : null}
                {modifiedLabel && modifiedLabel !== publishedLabel ? (
                  <>
                    <span aria-hidden>·</span>
                    <span>Updated <time dateTime={articleDates.modified}>{modifiedLabel}</time></span>
                  </>
                ) : null}
                {post.reading_time_minutes ? (
                  <>
                    <span aria-hidden>·</span>
                    <span>{post.reading_time_minutes} min read</span>
                  </>
                ) : null}
              </div>
            </header>

            {post.cover_image_url ? (
              <div className="ndx-blog-article__hero">
                <img
                  src={blogImageUrl(post.cover_image_url)}
                  alt={post.cover_image_alt || post.title}
                  width={1200}
                  height={630}
                  loading="eager"
                />
              </div>
            ) : null}

            {post.summary?.trim() && <p className="ndx-blog-article__summary">{post.summary.trim()}</p>}

            <BlogArticleBody
              html={post.body_html}
              inContentAd={ads?.post_sidebar_b}
              isImageCaption={isImageCaption}
            />

            {next && <p className="ndx-blog-next"><Link to={next.href}>{next.text} →</Link></p>}

            <div className="ndx-blog-article__actions">
              <BlogLikeButton
                targetType="post"
                targetId={post.id}
                initialCount={post.like_count || 0}
                initialLiked={postLiked}
              />
              <BlogShareRow slug={slug} title={post.title} />
            </div>

            <SocialLinksRow className="ndx-social-links--article" label="We're also on:" />

            <BlogComments
              slug={slug}
              initialComments={comments}
              commentCount={post.comment_count ?? comments.length}
            />
          </div>

        </div>

        <BlogAdSlot ad={ads?.post_sidebar_a} variant="sidebar" />

        {post.related_posts?.length ? (
          <section className="ndx-blog-related" aria-labelledby="related-heading">
            <h2 id="related-heading" className="ndx-blog-related__title">Related articles</h2>
            <div className="ndx-blog-grid">
              {post.related_posts.map((r) => (
                <BlogCard key={r.id} post={r} />
              ))}
            </div>
          </section>
        ) : null}

        <nav className="ndx-blog-nav" aria-label="Post navigation">
          {post.prev_slug ? (
            <Link to={`/blog/${post.prev_slug}/`}>← Previous</Link>
          ) : (
            <span />
          )}
          <Link to="/blog/">All posts</Link>
          {post.next_slug ? (
            <Link to={`/blog/${post.next_slug}/`} style={{ textAlign: 'right' }}>
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
