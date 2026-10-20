-- Personal practice history. Scores are client-reported, not leaderboard records.
begin;

create table public.cat_practice_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id text not null check (length(session_id) between 1 and 200),
  section text not null check (section in ('VARC', 'DILR', 'QA')),
  completed_at timestamptz not null,
  -- Preserve the exact answer key, answers and question/topic details used for scoring.
  result jsonb not null check (
    jsonb_typeof(result) = 'object'
    and result ?& array['sessionId','section','topics','mode','date','totalQuestions',
                        'score','accuracy','timeTakenSeconds','userAnswers','correctAnswers','questionDetails']
    and result->>'sessionId' = session_id
    and result->>'section' = section
    and result->>'mode' in ('instant', 'test')
    and jsonb_typeof(result->'topics') = 'array'
    and jsonb_typeof(result->'questionDetails') = 'array'
    and jsonb_typeof(result->'userAnswers') = 'object'
    and jsonb_typeof(result->'correctAnswers') = 'object'
    and (result->>'totalQuestions')::integer >= 0
    and (result->>'accuracy')::numeric between 0 and 100
    and (result->>'timeTakenSeconds')::integer >= 0
  ),
  primary key (user_id, session_id)
);
create index cat_practice_attempts_user_completed_idx
  on public.cat_practice_attempts (user_id, completed_at desc);

create table public.cat_practice_bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null check (length(question_id) between 1 and 200),
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.cat_practice_attempts enable row level security;
alter table public.cat_practice_bookmarks enable row level security;

-- Explicit privileges also cover projects with older permissive default grants.
revoke all on public.cat_practice_attempts, public.cat_practice_bookmarks from anon, authenticated;
grant select, insert, delete on public.cat_practice_attempts, public.cat_practice_bookmarks to authenticated;

create policy "Read own practice attempts" on public.cat_practice_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own practice attempts" on public.cat_practice_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Delete own practice attempts" on public.cat_practice_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Read own practice bookmarks" on public.cat_practice_bookmarks
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own practice bookmarks" on public.cat_practice_bookmarks
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Delete own practice bookmarks" on public.cat_practice_bookmarks
  for delete to authenticated using ((select auth.uid()) = user_id);

comment on table public.cat_practice_attempts is 'Completed personal practice sessions with answer snapshots; client-reported scores. Immutable except owner deletion.';
comment on table public.cat_practice_bookmarks is 'Private bookmarks for static practice-bank question IDs.';
commit;
