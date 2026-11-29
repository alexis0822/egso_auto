-- Public reviews. Anyone can read and insert. No update or delete from the site.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text,
  body text not null,
  created_at timestamptz not null default now(),
  constraint reviews_name_length check (name is null or char_length(name) <= 80),
  constraint reviews_body_length check (char_length(body) between 2 and 500)
);

alter table public.reviews enable row level security;

grant select, insert on public.reviews to anon, authenticated;

drop policy if exists "public read reviews" on public.reviews;
create policy "public read reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (true);

drop policy if exists "public insert reviews" on public.reviews;
create policy "public insert reviews"
  on public.reviews
  for insert
  to anon, authenticated
  with check (
    char_length(body) between 2 and 500
    and (name is null or char_length(name) <= 80)
  );
