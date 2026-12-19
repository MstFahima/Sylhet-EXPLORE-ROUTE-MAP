-- Sylhet Explorer PostgreSQL schema for Supabase
-- Run in Supabase SQL Editor. Safe to run on a fresh project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  category text not null default 'Nature',
  region text not null default 'Sylhet',
  best_time text,
  nearby text,
  latitude double precision,
  longitude double precision,
  estimated_cost integer not null default 800 check (estimated_cost >= 0),
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.foods (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  tag text default 'LOCAL FOOD',
  image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  start_date date,
  travellers integer not null default 1 check (travellers > 0),
  days integer not null default 1 check (days > 0),
  travel_style text not null default 'comfort',
  place_ids text[] not null default '{}',
  estimated_total integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  destination_id uuid not null references public.destinations(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, destination_id)
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'new' check (status in ('new','reviewed')),
  created_at timestamptz not null default now()
);

-- Create a profile automatically whenever someone registers.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Admin helper uses SECURITY DEFINER to avoid recursive profile RLS.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.destinations enable row level security;
alter table public.foods enable row level security;
alter table public.trips enable row level security;
alter table public.favourites enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles for select using (auth.uid() = id or public.is_admin());
-- Profile role changes are intentionally not allowed from the browser. Assign admin roles
-- from the trusted Supabase SQL Editor/dashboard only.

drop policy if exists "destinations public read" on public.destinations;
create policy "destinations public read" on public.destinations for select using (true);
drop policy if exists "destinations admin manage" on public.destinations;
create policy "destinations admin manage" on public.destinations for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "foods public read" on public.foods;
create policy "foods public read" on public.foods for select using (true);
drop policy if exists "foods admin manage" on public.foods;
create policy "foods admin manage" on public.foods for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "users manage own trips" on public.trips;
create policy "users manage own trips" on public.trips for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "users manage own favourites" on public.favourites;
create policy "users manage own favourites" on public.favourites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Anyone may submit a contact form; only admins can read/update/delete messages.
drop policy if exists "public submit contact messages" on public.contact_messages;
create policy "public submit contact messages" on public.contact_messages for insert with check (
  length(trim(name)) > 0 and length(trim(email)) > 3 and length(trim(message)) > 0
);
drop policy if exists "admin read contact messages" on public.contact_messages;
create policy "admin read contact messages" on public.contact_messages for select using (public.is_admin());
drop policy if exists "admin update contact messages" on public.contact_messages;
create policy "admin update contact messages" on public.contact_messages for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete contact messages" on public.contact_messages;
create policy "admin delete contact messages" on public.contact_messages for delete using (public.is_admin());

-- Seed initial destinations and food guide content.
insert into public.destinations(name,description,category,region,best_time,nearby,latitude,longitude,estimated_cost,image_url)
select * from (values
('Ratargul Swamp Forest','Glide through a rare freshwater swamp forest surrounded by lush green trees.','Nature','Gowainghat','June to September for flooded forest experience','Gowainghat',25.005,91.981,900,'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80'),
('Jaflong','A scenic landscape of hills, river stones and the flowing Dawki River.','Nature','Gowainghat','October to April','Dawki border area',25.166,92.018,1200,'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80'),
('Bisanakandi','Where mountain streams meet clear water and layers of stone create a natural wonder.','Water','Gowainghat','Monsoon season; check local conditions','Gowainghat countryside',25.184,91.876,1400,'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80'),
('Lalakhal','Take a boat ride across striking blue-green water framed by green hills.','Water','Jaintiapur','November to March','Jaintiapur',25.122,92.126,1100,'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80'),
('Malnicherra Tea Estate','Wander through rolling tea gardens at one of the region’s historic estates.','Nature','Sylhet Sadar','Throughout the year; confirm visitor access','Sylhet city',24.899,91.878,500,'https://images.unsplash.com/photo-1563911892437-1f?auto=format&fit=crop&w=900&q=80'),
('Hazrat Shahjalal Dargah','Visit the actual Hazrat Shahjalal Dargah complex in Sylhet, with its historic shrine buildings and courtyard.','Culture','Sylhet City','Throughout the year','Sylhet city centre',24.894,91.868,300,'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Hajrat_Shahjalal_Dargah%2C_Sylhet%2C_Bangladesh.jpg/960px-Hajrat_Shahjalal_Dargah%2C_Sylhet%2C_Bangladesh.jpg'),
('Tanguar Haor','Experience vast wetlands, migratory birds and peaceful boat journeys.','Water','Sunamganj','Monsoon for water journeys; winter for birds','Sunamganj',25.117,91.064,2200,'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80'),
('Sreemangal Tea Country','Explore green tea slopes, forest trails and the quiet beauty of the countryside.','Nature','Moulvibazar','October to March','Lawachara National Park',24.306,91.729,1800,'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=900&q=80')
) as v(name,description,category,region,best_time,nearby,latitude,longitude,estimated_cost,image_url)
where not exists(select 1 from public.destinations d where d.name=v.name);

insert into public.foods(name,description,tag,image_url)
select * from (values
('Seven-layer tea','A colourful local tea experience, with distinct layers poured into one glass.','A SYLHET ORIGINAL','https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'),
('Shatkora beef','A fragrant Sylheti curry with the distinctive citrusy flavour of shatkora.','LOCAL CLASSIC','https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=600&q=80'),
('Akni','A comforting aromatic rice dish, often cooked with meat and warming spices.','COMFORT FOOD','https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80'),
('Pitha','Traditional homemade rice cakes enjoyed in different shapes and flavours.','TRADITIONAL','https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80'),
('Local citrus','Taste the region’s distinctive citrus fruits, including the famous shatkora.','FRESH & LOCAL','https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80'),
('Tea garden snacks','Take a slow break with fresh tea and simple local snacks among the gardens.','SLOW MOMENTS','https://images.unsplash.com/photo-1544787219-7f5c?auto=format&fit=crop&w=600&q=80')
) as v(name,description,tag,image_url)
where not exists(select 1 from public.foods f where f.name=v.name);

-- After registering your own account, promote it to admin:
-- update public.profiles set role='admin' where email='YOUR_EMAIL@example.com';
