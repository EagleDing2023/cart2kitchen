-- Cart2Kitchen Stage 2: paste into Supabase → SQL Editor → Run.

create table if not exists public.profiles_pantry (
  user_id uuid primary key references auth.users on delete cascade,
  items text[] not null default '{}',
  updated_at timestamptz default now()
);

create table if not exists public.liked_recipes (
  id bigserial primary key,
  user_id uuid references auth.users on delete cascade not null,
  recipe jsonb not null,
  created_at timestamptz default now()
);

-- One like per recipe name per user. (An expression can't go in a table
-- constraint, so this is a unique index.)
create unique index if not exists liked_recipes_user_name_key
  on public.liked_recipes (user_id, (recipe->>'name'));

alter table public.profiles_pantry enable row level security;
alter table public.liked_recipes enable row level security;

-- A user can only see and change their own rows.
create policy "pantry_select_own" on public.profiles_pantry for select to authenticated using ((select auth.uid()) = user_id);
create policy "pantry_insert_own" on public.profiles_pantry for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "pantry_update_own" on public.profiles_pantry for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "pantry_delete_own" on public.profiles_pantry for delete to authenticated using ((select auth.uid()) = user_id);

create policy "likes_select_own" on public.liked_recipes for select to authenticated using ((select auth.uid()) = user_id);
create policy "likes_insert_own" on public.liked_recipes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "likes_update_own" on public.liked_recipes for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "likes_delete_own" on public.liked_recipes for delete to authenticated using ((select auth.uid()) = user_id);
