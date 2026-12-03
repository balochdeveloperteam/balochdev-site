-- Keep public article dates stable when engagement counters change.
create or replace function public.blog_posts_sync_legacy()
returns trigger
language plpgsql
as $$
begin
  new.published := (new.status = 'published'::public.blog_post_status);

  if new.content_html is not null and new.content_html <> '' then
    new.body_html := new.content_html;
  elsif (new.content_html is null or new.content_html = '') and new.body_html is not null then
    new.content_html := new.body_html;
  end if;

  if new.published and new.published_at is null then
    new.published_at := now();
  end if;

  if new.og_image_url is null or new.og_image_url = '' then
    new.og_image_url := new.cover_image_url;
  end if;

  if tg_op = 'INSERT' then
    new.updated_at := now();
  elsif row(new.title, new.slug, new.excerpt, new.summary, new.content_html,
            new.cover_image_url, new.cover_image_alt, new.meta_title, new.meta_description,
            new.og_image_url, new.published_at, new.status, new.post_type,
            new.author_name, new.author_member_id, new.tags, new.category, new.related_slugs)
    is distinct from
        row(old.title, old.slug, old.excerpt, old.summary, old.content_html,
            old.cover_image_url, old.cover_image_alt, old.meta_title, old.meta_description,
            old.og_image_url, old.published_at, old.status, old.post_type,
            old.author_name, old.author_member_id, old.tags, old.category, old.related_slugs) then
    new.updated_at := now();
  else
    new.updated_at := old.updated_at;
  end if;

  return new;
end;
$$;
