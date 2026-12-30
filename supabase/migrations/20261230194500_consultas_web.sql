-- Public website inquiries for the shared Propi demo schema.
-- Apply this in the propi-demo SQL editor (or supabase db push) before
-- enabling inquiry persistence. Does not modify existing property rows.

create table if not exists public.consultas (
  id uuid primary key default gen_random_uuid(),
  inmobiliaria_id uuid not null references public.inmobiliarias (id) on delete cascade,
  propiedad_id uuid references public.propiedades (id) on delete set null,
  nombre text not null,
  email text,
  telefono text not null,
  mensaje text not null,
  origen text not null default 'web',
  estado text not null default 'nueva',
  creada timestamptz not null default now(),
  constraint consultas_nombre_len check (char_length(btrim(nombre)) between 1 and 160),
  constraint consultas_telefono_len check (char_length(btrim(telefono)) between 6 and 40),
  constraint consultas_mensaje_len check (char_length(btrim(mensaje)) between 1 and 4000),
  constraint consultas_email_len check (email is null or char_length(email) <= 160),
  constraint consultas_estado_check check (estado in ('nueva', 'en_curso', 'cerrada')),
  constraint consultas_origen_check check (origen in ('web', 'whatsapp', 'tasacion', 'visita'))
);

create index if not exists consultas_inmobiliaria_creada_idx
  on public.consultas (inmobiliaria_id, creada desc);

create index if not exists consultas_propiedad_id_idx
  on public.consultas (propiedad_id);

alter table public.consultas enable row level security;

drop policy if exists consultas_owner_select on public.consultas;
create policy consultas_owner_select
  on public.consultas
  for select
  to authenticated
  using (
    inmobiliaria_id in (
      select i.id
      from public.inmobiliarias i
      where i.owner_id = (select auth.uid())
    )
  );

drop policy if exists consultas_owner_update on public.consultas;
create policy consultas_owner_update
  on public.consultas
  for update
  to authenticated
  using (
    inmobiliaria_id in (
      select i.id
      from public.inmobiliarias i
      where i.owner_id = (select auth.uid())
    )
  )
  with check (
    inmobiliaria_id in (
      select i.id
      from public.inmobiliarias i
      where i.owner_id = (select auth.uid())
    )
  );

-- The public site inserts with the service role from the Next.js server.
-- Anonymous visitors must not read or write leads directly.
revoke all on table public.consultas from anon, authenticated;
grant select, update on table public.consultas to authenticated;
grant all on table public.consultas to service_role;
