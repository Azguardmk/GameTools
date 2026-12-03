-- Earthlings Tools — Supabase schema
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

create extension if not exists "pgcrypto";

-- Team members shown as coloured badges on tasks and quests.
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  initials text not null,
  color text not null default '#d9a75e',
  email text,
  sort int not null default 0
);

-- Every pre-defined list (item categories, rarities, quest types, ...).
-- "list" is the list key, "extra" holds list-specific fields (e.g. prefix, default_stack, tier).
create table if not exists definitions (
  id uuid primary key default gen_random_uuid(),
  list text not null,
  name text not null,
  color text not null default '#c9c1b3',
  sort int not null default 0,
  extra jsonb not null default '{}'::jsonb
);
create index if not exists definitions_list_idx on definitions(list);

-- Task board
create table if not exists task_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  color text not null default '#d9a75e',
  sort int not null default 0,
  collapsed boolean not null default false
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references task_groups(id) on delete cascade,
  title text not null default '',
  notes text not null default '',
  assignees uuid[] not null default '{}',
  priority uuid references definitions(id) on delete set null,
  status uuid references definitions(id) on delete set null,
  done boolean not null default false,
  done_by uuid,
  done_at timestamptz,
  sort int not null default 0
);

-- Items
create table if not exists items (
  id uuid primary key default gen_random_uuid(),
  code text not null default '',
  name text not null default '',
  category uuid references definitions(id) on delete restrict,
  rarity uuid references definitions(id) on delete restrict,
  stack int not null default 1,
  value int not null default 0,
  weight numeric not null default 0,
  description text not null default '',
  icon_url text,
  -- [{ "type": <definition id>, "text": "Rust Rats (25%)" }]
  sources jsonb not null default '[]'::jsonb,
  -- { "station": <definition id>, "time": "8 s", "learned_from": "...", "ingredients": [{ "item": <item id>, "qty": 2 }] } or null
  recipe jsonb,
  -- for blueprints: the item id this blueprint teaches
  teaches uuid,
  sort int not null default 0
);
alter table items add column if not exists sort int not null default 0;

-- Quests
create table if not exists quest_chains (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  color text not null default '#d9a75e',
  sort int not null default 0
);

-- kind: start | end | quest | dialogue | condition | action | choice | external | note
-- data for a quest: code, name, description, level, giver, type, zone, status, assignee,
--   objectives [{type, text, count}], required_items [{item, qty}], rewards [{type, text, item, amount}]
create table if not exists quest_nodes (
  id uuid primary key default gen_random_uuid(),
  chain_id uuid references quest_chains(id) on delete cascade,
  kind text not null,
  x double precision not null default 0,
  y double precision not null default 0,
  data jsonb not null default '{}'::jsonb
);

-- kind: unlocks | condition | choice | external | response; source_handle is 'yes' / 'no' for condition outputs
create table if not exists quest_edges (
  id uuid primary key default gen_random_uuid(),
  chain_id uuid references quest_chains(id) on delete cascade,
  source uuid references quest_nodes(id) on delete cascade,
  target uuid references quest_nodes(id) on delete cascade,
  kind text not null default 'unlocks',
  label text not null default '',
  source_handle text
);
alter table quest_edges add column if not exists source_handle text;

alter table quest_chains add column if not exists type text;
alter table quest_chains add column if not exists chapter text;

-- Quest map: a flow chart of whole quest chains plus logic nodes.
-- kind: chain | start | end | and | or | split | back | note
-- data: { label?, text?, ref? (map node a "back" node returns to) }
create table if not exists map_nodes (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  chain_id uuid references quest_chains(id) on delete cascade,
  x double precision not null default 0,
  y double precision not null default 0,
  data jsonb not null default '{}'::jsonb
);

-- kind: main | side | unlock | fail
create table if not exists map_edges (
  id uuid primary key default gen_random_uuid(),
  source uuid references map_nodes(id) on delete cascade,
  target uuid references map_nodes(id) on delete cascade,
  kind text not null default 'main',
  label text not null default ''
);
create index if not exists map_nodes_chain_idx on map_nodes(chain_id);
create index if not exists map_edges_source_idx on map_edges(source);
create index if not exists map_edges_target_idx on map_edges(target);

create index if not exists tasks_group_idx on tasks(group_id);
create index if not exists items_category_idx on items(category);
create index if not exists items_rarity_idx on items(rarity);
create index if not exists tasks_priority_idx on tasks(priority);
create index if not exists tasks_status_idx on tasks(status);
create index if not exists quest_nodes_chain_idx on quest_nodes(chain_id);
create index if not exists quest_edges_chain_idx on quest_edges(chain_id);
create index if not exists quest_edges_source_idx on quest_edges(source);
create index if not exists quest_edges_target_idx on quest_edges(target);

-- Only signed-in team members can read or change anything.
do $$
declare t text;
begin
  foreach t in array array['members','definitions','task_groups','tasks','items','quest_chains','quest_nodes','quest_edges','map_nodes','map_edges'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "team access" on public.%I', t);
    execute format('create policy "team access" on public.%I for all to authenticated using (true) with check (true)', t);
    execute format('alter table public.%I replica identity full', t);
  end loop;
end $$;

-- Live updates for everyone looking at the tool.
do $$
declare t text;
begin
  foreach t in array array['members','definitions','task_groups','tasks','items','quest_chains','quest_nodes','quest_edges','map_nodes','map_edges'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- GDD Merge board: the three GDD versions compared topic by topic.
-- Every account that can sign in votes once per topic; a topic is agreed when
-- more than half of all accounts pick the same option.
create table if not exists gdd_topics (
  id uuid primary key default gen_random_uuid(),
  chapter text not null default '',
  title text not null default '',
  sort int not null default 0,
  kind text not null default 'conflict',          -- agree | conflict | single | gap
  summary text not null default '',
  excerpts jsonb not null default '{}'::jsonb,     -- { v1: {text, ref}, v2: {...}, v3: {...} }
  options jsonb not null default '[]'::jsonb,      -- [{ key, label, text }]
  notes text not null default ''
);
create table if not exists gdd_proposals (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references gdd_topics(id) on delete cascade,
  author uuid not null default auth.uid(),
  author_email text not null default '',
  label text not null default '',
  text text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists gdd_votes (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references gdd_topics(id) on delete cascade,
  voter uuid not null default auth.uid(),
  voter_email text not null default '',
  option text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (topic_id, voter)
);
create table if not exists gdd_comments (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references gdd_topics(id) on delete cascade,
  author uuid not null default auth.uid(),
  author_email text not null default '',
  body text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists gdd_votes_topic_idx on gdd_votes(topic_id);
create index if not exists gdd_comments_topic_idx on gdd_comments(topic_id);
create index if not exists gdd_proposals_topic_idx on gdd_proposals(topic_id);

create or replace function gdd_touch() returns trigger language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists gdd_votes_touch on gdd_votes;
create trigger gdd_votes_touch before update on gdd_votes for each row execute function gdd_touch();

alter table gdd_topics enable row level security;
drop policy if exists "team access" on gdd_topics;
create policy "team access" on gdd_topics for all to authenticated using (true) with check (true);

-- Votes, comments and proposals: everyone reads, you can only write your own.
do $$
declare t text; c text;
begin
  foreach t in array array['gdd_votes','gdd_comments','gdd_proposals'] loop
    c := case t when 'gdd_votes' then 'voter' else 'author' end;
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "team read" on public.%I', t);
    execute format('drop policy if exists "own insert" on public.%I', t);
    execute format('drop policy if exists "own update" on public.%I', t);
    execute format('drop policy if exists "own delete" on public.%I', t);
    execute format('create policy "team read" on public.%I for select to authenticated using (true)', t);
    execute format('create policy "own insert" on public.%I for insert to authenticated with check (%I = auth.uid())', t, c);
    execute format('create policy "own update" on public.%I for update to authenticated using (%I = auth.uid()) with check (%I = auth.uid())', t, c, c);
    execute format('create policy "own delete" on public.%I for delete to authenticated using (%I = auth.uid())', t, c);
  end loop;
  foreach t in array array['gdd_topics','gdd_votes','gdd_comments','gdd_proposals'] loop
    execute format('alter table public.%I replica identity full', t);
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;

-- Who can vote: every account that can sign in to the tool.
create or replace function gdd_voters() returns table(id uuid, email text)
language sql stable security definer set search_path = public, auth as $$
  select u.id, u.email::text from auth.users u
  where auth.uid() is not null and u.deleted_at is null
  order by u.created_at
$$;
revoke all on function gdd_voters() from public, anon;
grant execute on function gdd_voters() to authenticated;
