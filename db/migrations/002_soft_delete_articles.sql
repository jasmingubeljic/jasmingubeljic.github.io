begin;

alter table articles add column deleted_at timestamptz;

alter table articles drop constraint articles_slug_key;

create unique index articles_slug_key on articles (slug) where deleted_at is null;

commit;
