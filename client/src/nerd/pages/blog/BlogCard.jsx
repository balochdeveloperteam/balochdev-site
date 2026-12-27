import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TbArrowUpRight, TbBook, TbHeart, TbMessageCircle } from 'react-icons/tb';
import { formatBlogDate } from '../../lib/blogSeo';
import { blogImageUrl } from '../../lib/blogImages.js';
import MistMark from '../../components/MistMark';

export default function BlogCard({ post, priority = false, featured = false }) {
  const [failed, setFailed] = useState('');
  const cover = blogImageUrl(post.cover_image_url, featured ? 1200 : 640);
  const excerpt = post.excerpt_plain || (post.excerpt || '').replace(/<[^>]*>/g,' ').trim();
  return <Link to={'/blog/'+post.slug+'/'} className={'ndx-blog-card'+(featured?' journal-lead':'')}>
    <div className="journal-art">
      {cover && cover!==failed ?
        <img src={cover} alt={post.cover_image_alt || ''} width="640" height="360"
          loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} onError={()=>setFailed(cover)}/> :
        <MistMark Icon={TbBook}/>}
    </div>
    <div className="journal-copy">
      <div className="journal-meta">
        {featured&&<strong>Latest article</strong>}
        {post.category&&<span>{post.category}</span>}
        {post.published_at&&<time dateTime={post.published_at}>{formatBlogDate(post.published_at)}</time>}
      </div>
      <h2 dir="auto">{post.title}</h2>
      {excerpt&&<p dir="auto">{excerpt}</p>}
      <div className="journal-credit">
        {post.author_name&&<span>{post.author_name}</span>}
        {post.reading_time_minutes>0&&<span>{post.reading_time_minutes} min read</span>}
        {post.like_count>0&&<span><TbHeart aria-label="Likes"/>{post.like_count}</span>}
        {post.comment_count>0&&<span><TbMessageCircle aria-label="Comments"/>{post.comment_count}</span>}
        {!featured&&<TbArrowUpRight aria-hidden/>}
      </div>
      {featured&&<span className="journal-read">Read article <TbArrowUpRight aria-hidden/></span>}
    </div>
  </Link>;
}
