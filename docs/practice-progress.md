# Practice progress and mobile fixes

Applied `supabase/migrations/20261020170616_cat_practice_progress.sql` to the Svest Supabase project `bgahnmgrxpdrxjvdyykj` on 20 October 2026 after the user connected it. Both live tables, owner-only RLS policies, grants, primary keys and auth-user foreign keys were verified. Frontend deployment and live signed-in browser verification remain pending.

The migration adds two tables:

- `cat_practice_attempts`: one immutable record per user/session, containing section, completion date and the complete result snapshot (topics, answers, answer key, per-question correctness, score, accuracy and elapsed time).
- `cat_practice_bookmarks`: one private user/question bookmark.

Both tables reference `auth.users` with cascading deletion. Authenticated users can insert, select and delete only their own rows through RLS; anonymous access and updates are denied. Composite keys prevent duplicates and index ownership filters. Scores are client-reported personal analytics, not trusted leaderboard data.

The frontend waits for successful cloud submission before opening results. Failed saves leave answers on screen for retry. History, results and review load by the authenticated account and exact session ID. Guests use a separate browser-only key. Legacy global browser keys are left untouched and are not assigned to an arbitrary account. This change stores completed sessions and bookmarks; it does not implement cloud resume of unfinished sessions.

## Rollout

1. Connect the Svest Supabase project and verify its project URL matches the frontend `VITE_SUPABASE_URL`.
2. The practice migration is already applied to Svest. Reconcile migration history before future CLI pushes; do not rerun the CREATE TABLE statements. Do not replay unrelated historical migrations blindly: the repository contains older eight-digit migration versions.
3. With two test accounts, confirm practice submission, refresh, archive/results/review, bookmarks and history deletion. Each account must see only its own rows.
4. Deploy the frontend after the migration succeeds. No service-role key belongs in the browser.

## Mobile behavior

The home navigation collapses into an accessible menu below 640px. The CAT PYQ page uses normal document scrolling on phones, a collapsible question/section panel, stacked passage/question panels and two-column action buttons. Desktop retains its split-pane layout.

## Validation performed

- Production Vite build passes. Existing large-chunk/dynamic-import warnings remain.
- Playwright checks at 320, 390, 768 and 1440px pass for homepage and CAT PYQ: no horizontal overflow, mobile menu toggles/Escape, collapsed question palette and section switching, no runtime errors. Public image assets were not restored in the local test fixture.
- Browser tests with mocked Supabase responses pass for failed submission/retry, correct scoring, bookmark save, fresh-browser results/archive loading, account separation and history deletion.
- The migration ran in PGlite/PostgreSQL with two authenticated identities: own read/insert/delete, cross-user read/insert/delete denial, anonymous denial, immutable attempts and duplicate-safe submission all pass. This does not replace verification against the live Svest project.
- Full TypeScript checking has pre-existing errors; comparison against the original source shows no new diagnostics from this change.
