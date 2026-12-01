-- The first migration: notices, download categories and downloads
-- (spec section 8.2).

create table notices (
  id               bigint generated always as identity primary key,
  -- Leave the slug empty and it is made from the title (see the trigger below).
  slug             text not null default '' unique
                     constraint notices_slug_format
                     check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and slug <> 'page'),
  title            text not null,
  category         text not null default 'Notice',
  summary          text,
  body             text not null,                      -- Markdown
  attachment_url   text,
  attachment_label text,
  published_at     timestamptz not null default now(),
  is_published     boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  search           tsvector generated always as (
                     setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
                     setweight(to_tsvector('english', coalesce(summary, '')), 'B') ||
                     setweight(to_tsvector('english', coalesce(body, '')), 'C')
                   ) stored
);
create index notices_listing_idx on notices (published_at desc) where is_published;
create index notices_search_idx on notices using gin (search);

create table download_categories (
  id         bigint generated always as identity primary key,
  name       text not null unique,
  sort_order integer not null default 0
);

create table downloads (
  id           bigint generated always as identity primary key,
  category_id  bigint not null references download_categories (id),
  title        text not null,
  file_url     text not null,                          -- full URL, or a path such as /downloads/form.pdf
  file_type    text,                                   -- 'PDF', 'DOCX', 'XLSX'
  file_size_kb integer,
  sort_order   integer not null default 0,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index downloads_category_idx on downloads (category_id, sort_order, title);

-- Fills an empty slug from the title: lowercase, with hyphens, and with a
-- number on the end when that slug is taken. It never changes a slug that is
-- already set, so a published address never moves. The slug "page" is refused,
-- because /news/page/2 is the second page of the list.
create function notices_set_slug() returns trigger
language plpgsql as $$
declare
  base      text;
  candidate text;
  suffix    integer := 1;
begin
  -- An update that blanks the slug keeps the one the notice already has.
  if tg_op = 'UPDATE' and coalesce(btrim(new.slug), '') = '' then
    new.slug := old.slug;
    return new;
  end if;

  if coalesce(btrim(new.slug), '') <> '' then
    if new.slug = 'page' then
      raise exception 'The slug "page" is reserved. Choose another slug, or leave it empty.';
    end if;
    return new;
  end if;

  base := btrim(regexp_replace(lower(new.title), '[^a-z0-9]+', '-', 'g'), '-');
  base := btrim(left(base, 80), '-');
  if base = '' then
    base := 'notice';
  end if;

  candidate := base;
  while candidate = 'page'
     or exists (select 1 from notices where slug = candidate) loop
    suffix := suffix + 1;
    candidate := base || '-' || suffix;
  end loop;

  new.slug := candidate;
  return new;
end;
$$;

create trigger notices_slug
  before insert or update on notices
  for each row execute function notices_set_slug();

-- Stamps the time of every change.
create function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger notices_updated_at
  before update on notices
  for each row execute function set_updated_at();

create trigger downloads_updated_at
  before update on downloads
  for each row execute function set_updated_at();
