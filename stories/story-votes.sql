-- WonderNest Stories: live voting for teacher questions (run once in Supabase > SQL Editor)
create table if not exists public.story_votes (
  session text not null check (session ~ '^[A-Z0-9]{4,16}$'),
  ch int not null check (ch between 1 and 20),
  q int not null check (q between 0 and 50),
  voter text not null check (char_length(voter) between 8 and 40),
  choice int not null check (choice between 0 and 3),
  created_at timestamptz not null default now(),
  primary key (session, ch, q, voter)
);
alter table public.story_votes enable row level security;  -- no direct access; only the two functions below

create or replace function public.cast_story_vote(p_session text, p_ch int, p_q int, p_voter text, p_choice int)
returns void language sql security definer set search_path = public as $$
  insert into story_votes (session, ch, q, voter, choice) values (upper(p_session), p_ch, p_q, p_voter, p_choice)
  on conflict (session, ch, q, voter) do update set choice = excluded.choice, created_at = now();
$$;

create or replace function public.story_vote_counts(p_session text, p_ch int, p_q int)
returns table (choice int, n bigint) language sql stable security definer set search_path = public as $$
  select v.choice, count(*) from story_votes v
  where v.session = upper(p_session) and v.ch = p_ch and v.q = p_q group by v.choice;
$$;

grant execute on function public.cast_story_vote(text, int, int, text, int) to anon, authenticated;
grant execute on function public.story_vote_counts(text, int, int) to anon, authenticated;
