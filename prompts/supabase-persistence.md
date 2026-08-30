# Prompt: Supabase Database and Data Access Layer

## Goal
Implement Supabase database persistence and data access layer for `biasly`, including installing `@supabase/supabase-js`, creating the complete schema SQL DDL in `supabase/schema.sql`, defining TypeScript types in `lib/supabase/types.ts`, creating client factories in `lib/supabase/client.ts` and `lib/supabase/server.ts`, implementing data access helpers in `lib/supabase/db.ts`, and adding a `GET /api/sources` route to verify source loading.

## Skills Read
- `.agents/skills/supabase/SKILL.md`

## Existing Code Inspected
- `package.json`: Contains `@clerk/nextjs`, `next`, `react`, `react-dom`. Needs `@supabase/supabase-js`.
- `.env.local`: Contains `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- `AGENTS.md` (Section 7): Defines mandatory schema tables (`sources`, `articles`, `article_analyses`, `logs`, `oxylabs_schedules`, `oxylabs_schedule_runs`) and data requirements.

## Decisions & Assumptions
1. **Dependencies**: Install `@supabase/supabase-js`.
2. **Database Schema (`supabase/schema.sql`)**:
   - `sources`: `id` (uuid pk), `name` (text), `listing_url` (text), `parser_strategy` (text), `is_active` (boolean default true), `logo_url` (text), `created_at`, `updated_at`.
   - `articles`: `id` (uuid pk), `source_id` (uuid fk sources), `original_url` (text unique), `canonical_url` (text), `title` (text), `image_url` (text), `published_at` (timestamptz), `raw_text` (text), `scraped_at` (timestamptz), `analyzed_at` (timestamptz nullable), `created_at`, `updated_at`.
   - `article_analyses`: `id` (uuid pk), `article_id` (uuid fk articles unique), `summary` (text), `sentiment_score` (numeric), `sentiment_label` (text), `bias_score` (numeric), `bias_label` (text), `left_percentage` (numeric), `center_percentage` (numeric), `right_percentage` (numeric), `confidence` (numeric), `framing_notes` (text), `loaded_terms` (jsonb), `disclaimer` (text), `model` (text), `created_at`, `updated_at`. *(Note: embedding vector column reserved for vector section per section 7)*.
   - `logs`: `id` (uuid pk), `level` (text), `message` (text), `metadata` (jsonb), `created_at`.
   - `oxylabs_schedules`: `id` (uuid pk), `source_id` (uuid fk sources), `schedule_id` (text), `active` (boolean default true), `created_at`, `updated_at`.
   - `oxylabs_schedule_runs`: `id` (uuid pk), `schedule_id` (text), `job_id` (text), `status` (text), `error` (text), `created_at`.
   - **RLS**: Enabled on all public tables with `FOR SELECT TO anon, authenticated USING (true)`. Writes restricted to service role or authenticated backend calls.
   - **Seed Data**: Pre-populate `sources` with initial active news sources (BBC, NPR, Reuters, Fox News, The Guardian).
3. **TypeScript Types (`lib/supabase/types.ts`)**: Strongly typed interfaces for all 6 tables matching the Postgres schema.
4. **Client Factories**:
   - `lib/supabase/client.ts`: Client-side browser Supabase instance (`createClient` using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
   - `lib/supabase/server.ts`: Server-side service-role client (`createClient` using `SUPABASE_SERVICE_ROLE_KEY` for background pipeline operations and administrative reads/writes).
5. **Data Access Layer (`lib/supabase/db.ts`)**:
   - `getActiveSources()`: Returns all active sources.
   - `checkExistingArticleUrls(urls: string[])`: Queries existing articles by `original_url` in chunks <= 15 for deduplication.
   - `insertArticles(articles)`: Inserts new articles.
   - `saveArticleAnalysis(analysis)`: Saves AI analysis and updates `analyzed_at` on the article.
   - `getPendingArticles(limit?)`: Gets articles missing analysis.
   - `createLog(level, message, metadata)`: Inserts a log record into `logs`.
6. **Verification API Route (`app/api/sources/route.ts`)**:
   - `GET /api/sources`: Returns JSON array of active sources from `sources` table.

## Files Likely to Change
- [MODIFY] `package.json` (add `@supabase/supabase-js`)
- [NEW] `supabase/schema.sql` (schema DDL + RLS + seed data)
- [NEW] `lib/supabase/types.ts` (Database types interface)
- [NEW] `lib/supabase/client.ts` (Browser Supabase client factory)
- [NEW] `lib/supabase/server.ts` (Server/Service role Supabase client factory)
- [NEW] `lib/supabase/db.ts` (Data access helper functions)
- [NEW] `app/api/sources/route.ts` (GET active sources endpoint)

## Implementation Requirements
- Fully compatible with Next.js 16 and TypeScript 5.
- Enforce deduplication chunking limit (max 15 URLs per query) as required by `AGENTS.md` section 9.
- Ensure strict null-checks and date handling for `published_at`, `scraped_at`, `analyzed_at`.
- Enable RLS policies for all 6 public tables.

## Security Requirements
- Keep `SUPABASE_SERVICE_ROLE_KEY` strictly on the server (`lib/supabase/server.ts` / API routes). Never export or expose service role client to browser components.
- Secure database tables using Row Level Security (RLS) with explicit SELECT policies for read access.

## Acceptance Criteria
- `@supabase/supabase-js` is installed successfully.
- `npm run typecheck` and `npm run lint` pass without errors.
- `supabase/schema.sql` contains complete DDL statements, RLS policies, and seed data.
- Data access layer in `lib/supabase/db.ts` exposes helper functions for pipeline integration.
- `GET /api/sources` returns active sources.

## Checks to Run
- `npm run typecheck`
- `npm run lint`

## Exact Manual Test Steps
1. Execute `supabase/schema.sql` in Supabase SQL Editor.
2. Run `npm run dev`.
3. Test `GET /api/sources` using curl:
   `curl http://localhost:3000/api/sources`
4. Confirm response is `200 OK` containing active news sources from the `sources` table.
