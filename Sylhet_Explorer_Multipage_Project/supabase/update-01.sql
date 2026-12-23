-- Sylhet Explorer update 01. Run once in the Supabase SQL Editor, after schema.sql.
-- Safe to run more than once. It does not delete anything.

-- 1. Give a profile to anyone who registered before schema.sql was run.
--    Without a profile row they cannot save trips or favourites.
insert into public.profiles(id, email, full_name)
select id, email, coalesce(raw_user_meta_data->>'full_name', '') from auth.users
on conflict (id) do nothing;

-- 2. Keep profiles in step when a user changes their name or email. Never touches "role".
create or replace function public.handle_user_updated()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.profiles
  set email = new.email, full_name = coalesce(new.raw_user_meta_data->>'full_name', full_name)
  where id = new.id;
  return new;
end;
$$;
drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated after update of email, raw_user_meta_data on auth.users
for each row execute procedure public.handle_user_updated();

-- 3. Replace two broken picture links and the unrelated Jaflong picture from the first seed.
update public.destinations set image_url = 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1200&q=85'
where image_url like '%photo-1563911892437-1f?%';
update public.foods set image_url = 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=85'
where image_url like '%photo-1544787219-7f5c?%';
update public.destinations set image_url = 'https://images.unsplash.com/photo-1643001607577-0a0332e79aab?auto=format&fit=crop&w=1200&q=85'
where name = 'Jaflong' and image_url like '%photo-1470770841072-f978cf4d019e%';
