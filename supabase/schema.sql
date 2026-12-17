-- Esquema sugerido para cuando se conecte Supabase (no se usa en la demo).
-- Reemplaza: src/data/psychologists.ts  y  src/lib/store.ts

create table psychologists (
  id text primary key,                     -- slug, p. ej. 'mariana-solis-quesada'
  user_id uuid references auth.users,      -- cuenta del profesional
  name text not null,
  title text,
  gender text check (gender in ('F','M')),
  province text not null,
  canton text,
  address text,
  lat double precision,
  lng double precision,
  specialties text[] default '{}',
  approaches text[] default '{}',
  populations text[] default '{}',
  languages text[] default '{Español}',
  presencial boolean default true,
  virtual boolean default true,
  price integer not null,                  -- colones
  session_minutes integer default 50,
  first_session_discount boolean default false,
  accepts_insurance boolean default false,
  years integer,
  license text,                            -- código de colegiado/a
  verified boolean default false,
  bio text,
  quote text,
  created_at timestamptz default now()
);

create table availability (
  id bigserial primary key,
  psychologist_id text references psychologists on delete cascade,
  weekday smallint check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null
);

create table appointments (
  id uuid primary key default gen_random_uuid(),
  psychologist_id text references psychologists on delete cascade,
  patient_id uuid references auth.users,
  starts_at timestamptz not null,
  modality text check (modality in ('presencial','virtual')),
  reason text,
  payment text check (payment in ('sinpe','tarjeta','consultorio')),
  price integer,
  status text default 'confirmada' check (status in ('confirmada','cancelada','completada')),
  created_at timestamptz default now(),
  unique (psychologist_id, starts_at)
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  psychologist_id text references psychologists on delete cascade,
  appointment_id uuid references appointments,
  author_display text,
  rating smallint check (rating between 1 and 5),
  text text,
  created_at timestamptz default now()
);

create table favorites (
  user_id uuid references auth.users,
  psychologist_id text references psychologists on delete cascade,
  primary key (user_id, psychologist_id)
);

-- Seguridad a nivel de fila
alter table psychologists enable row level security;
alter table appointments enable row level security;
alter table reviews enable row level security;
alter table favorites enable row level security;
alter table availability enable row level security;

create policy "perfiles públicos" on psychologists for select using (true);
create policy "el profesional edita su perfil" on psychologists for update using (auth.uid() = user_id);
create policy "disponibilidad pública" on availability for select using (true);
create policy "opiniones públicas" on reviews for select using (true);
create policy "paciente ve sus citas" on appointments for select using (auth.uid() = patient_id);
create policy "profesional ve sus citas" on appointments for select using (
  exists (select 1 from psychologists p where p.id = psychologist_id and p.user_id = auth.uid())
);
create policy "paciente crea citas" on appointments for insert with check (auth.uid() = patient_id);
create policy "favoritos propios" on favorites for all using (auth.uid() = user_id);
