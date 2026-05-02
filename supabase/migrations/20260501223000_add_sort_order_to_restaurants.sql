-- Adiciona coluna sort_order na tabela restaurants
-- Valor menor = exibido primeiro na listagem da home
-- Padrão 0 para não quebrar registros existentes

alter table public.restaurants
  add column sort_order int not null default 0;

comment on column public.restaurants.sort_order is 'Ordem de exibição na listagem da home (crescente)';

create index restaurants_sort_order_idx on public.restaurants(sort_order);
