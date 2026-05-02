-- ============================================================
-- Tenda App — initial schema
-- ============================================================

-- ─── Extensions ───────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ─── Roles helper ─────────────────────────────────────────────────────────────
-- Admin é identificado por um claim JWT customizado: app_metadata.app_role = 'admin'
-- Owner de restaurante: app_metadata.app_role = 'owner'
-- Usuário comum: sem claim ou app_role = 'user'

create or replace function public.get_app_role()
returns text
language sql
stable
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'app_role'),
    'user'
  );
$$;

-- ─── 1. categories ────────────────────────────────────────────────────────────
create table public.categories (
  id         uuid        primary key default gen_random_uuid(),
  name       text        not null,
  icon_url   text,
  created_at timestamptz not null default now()
);

comment on table public.categories is 'Categorias de restaurante (Pizza, Hambúrguer, etc.)';

alter table public.categories enable row level security;

-- Leitura pública
create policy "categories: leitura pública"
  on public.categories for select
  using (true);

-- Escrita apenas para admin
create policy "categories: escrita apenas admin"
  on public.categories for all
  using (public.get_app_role() = 'admin')
  with check (public.get_app_role() = 'admin');

-- ─── 2. restaurants ───────────────────────────────────────────────────────────
create table public.restaurants (
  id                uuid           primary key default gen_random_uuid(),
  name              text           not null,
  logo_url          text,
  category_id       uuid           references public.categories(id) on delete set null,
  rating            numeric(2,1)   check (rating >= 0 and rating <= 5),
  delivery_time_min int            check (delivery_time_min >= 0),
  delivery_time_max int            check (delivery_time_max >= 0),
  delivery_fee      numeric(10,2)  check (delivery_fee >= 0),  -- null = grátis
  discount_label    text,
  status            text           not null default 'pending'
                      check (status in ('pending', 'approved', 'rejected')),
  owner_id          uuid           references auth.users(id) on delete set null,
  created_at        timestamptz    not null default now()
);

comment on table  public.restaurants              is 'Restaurantes cadastrados no app';
comment on column public.restaurants.delivery_fee is 'NULL = entrega grátis';
comment on column public.restaurants.status       is 'pending | approved | rejected';
comment on column public.restaurants.owner_id     is 'Usuário dono do restaurante';

alter table public.restaurants enable row level security;

-- Leitura pública apenas restaurantes aprovados (owner vê o seu, admin vê todos)
create policy "restaurants: leitura pública (aprovados)"
  on public.restaurants for select
  using (
    status = 'approved'
    or owner_id = auth.uid()
    or public.get_app_role() = 'admin'
  );

-- Dono pode criar o próprio restaurante
create policy "restaurants: owner pode inserir"
  on public.restaurants for insert
  with check (
    owner_id = auth.uid()
    or public.get_app_role() = 'admin'
  );

-- Dono edita apenas o seu; admin edita todos
create policy "restaurants: owner/admin podem atualizar"
  on public.restaurants for update
  using (
    owner_id = auth.uid()
    or public.get_app_role() = 'admin'
  )
  with check (
    owner_id = auth.uid()
    or public.get_app_role() = 'admin'
  );

-- Apenas admin pode deletar
create policy "restaurants: admin pode deletar"
  on public.restaurants for delete
  using (public.get_app_role() = 'admin');

-- ─── 3. banners ───────────────────────────────────────────────────────────────
create table public.banners (
  id         uuid        primary key default gen_random_uuid(),
  title      text        not null,
  subtitle   text,
  image_url  text,
  active     boolean     not null default true,
  "order"    int         not null default 0,
  created_at timestamptz not null default now()
);

comment on table  public.banners         is 'Banners do carrossel da home';
comment on column public.banners."order" is 'Ordem de exibição no carrossel (crescente)';

alter table public.banners enable row level security;

-- Leitura pública apenas banners ativos
create policy "banners: leitura pública (ativos)"
  on public.banners for select
  using (active = true or public.get_app_role() = 'admin');

-- Escrita apenas para admin
create policy "banners: escrita apenas admin"
  on public.banners for all
  using (public.get_app_role() = 'admin')
  with check (public.get_app_role() = 'admin');

-- ─── 4. featured_items ────────────────────────────────────────────────────────
create table public.featured_items (
  id             uuid          primary key default gen_random_uuid(),
  name           text          not null,
  image_url      text,
  price          numeric(10,2) not null check (price >= 0),
  original_price numeric(10,2) check (original_price >= 0),
  discount_label text,
  rating         numeric(2,1)  check (rating >= 0 and rating <= 5),
  delivery_fee   numeric(10,2) check (delivery_fee >= 0),  -- null = grátis
  restaurant_id  uuid          references public.restaurants(id) on delete cascade,
  active         boolean       not null default true,
  created_at     timestamptz   not null default now()
);

comment on table  public.featured_items              is 'Itens em destaque exibidos na home';
comment on column public.featured_items.delivery_fee is 'NULL = entrega grátis';

alter table public.featured_items enable row level security;

-- Leitura pública apenas itens ativos
create policy "featured_items: leitura pública (ativos)"
  on public.featured_items for select
  using (active = true or public.get_app_role() = 'admin');

-- Escrita apenas para admin
create policy "featured_items: escrita apenas admin"
  on public.featured_items for all
  using (public.get_app_role() = 'admin')
  with check (public.get_app_role() = 'admin');

-- ─── Índices ──────────────────────────────────────────────────────────────────
create index restaurants_status_idx         on public.restaurants(status);
create index restaurants_owner_id_idx       on public.restaurants(owner_id);
create index restaurants_category_id_idx    on public.restaurants(category_id);
create index featured_items_restaurant_idx  on public.featured_items(restaurant_id);
create index featured_items_active_idx      on public.featured_items(active);
create index banners_order_active_idx       on public.banners("order", active);

-- ─── Seed inicial de categorias ───────────────────────────────────────────────
insert into public.categories (name) values
  ('Pizza'),
  ('Hambúrguer'),
  ('Japonesa'),
  ('Brasileira'),
  ('Árabe'),
  ('Saudável');
