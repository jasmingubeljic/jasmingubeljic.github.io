create table users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table sessions (
  id text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index sessions_user_id_idx on sessions (user_id);

create table pages (
  key text primary key check (key in ('about', 'portfolio')),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table site_settings (
  id boolean primary key default true check (id),
  resume_url text,
  updated_at timestamptz not null default now()
);

create table articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null check (title <> ''),
  content jsonb not null,
  tags text[] not null default '{}' check (cardinality(tags) <= 10),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index articles_tags_idx on articles using gin (tags);

create function touch_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger pages_touch before update on pages for each row execute function touch_updated_at();
create trigger site_settings_touch before update on site_settings for each row execute function touch_updated_at();
create trigger articles_touch before update on articles for each row execute function touch_updated_at();

insert into pages (key) values ('about'), ('portfolio');
insert into site_settings default values;
