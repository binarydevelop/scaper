# AI Job Application Automation Platform

Next.js App Router scaffold for an AI-powered job discovery and application workflow. The current implementation is an MVP shell with:

- dashboard, pipeline, analytics, and settings routes
- manual scrape and cron scrape API endpoints
- NextAuth session scaffolding with demo credentials and optional Google OAuth
- Supabase-backed repository layer with demo fallback when env vars are missing
- scraper adapter abstraction for LinkedIn, Naukri, Indeed, Twitter/X, Wellfound, and Internshala
- Gemini scoring and tailored-material generation wrappers
- placeholder auto-apply flow that can later be backed by a worker running Playwright

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in:

```bash
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
CRON_SECRET=
```

3. Start development:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Routes

- `/dashboard` main spreadsheet-style jobs view
- `/pipeline` application tracker board
- `/analytics` basic stats and score distribution
- `/settings` onboarding and automation preferences
- `/api/scrape` manual scrape trigger
- `/api/cron/scrape-jobs` hourly cron handler protected by `CRON_SECRET`
- `/api/jobs` jobs listing and status update
- `/api/applications` application listing
- `/api/profile` authenticated profile read and update endpoint
- `/api/apply` single-job auto-apply trigger
- `/api/auth/[...nextauth]` auth entrypoint for demo credentials or Google sign-in

## Supabase migration

Run the initial schema in:

```bash
supabase/migrations/001_initial_schema.sql
```

This creates the `users`, `jobs`, `applications`, and `notifications` tables expected by the repository layer.

## Architecture notes

- `lib/store.ts` now reads and writes through a Supabase-aware repository facade and falls back to in-memory demo data when Supabase is not configured.
- `lib/gemini.ts` falls back to deterministic mock outputs when `GEMINI_API_KEY` is absent.
- `lib/scrapers/*` use mock adapters now; move Playwright or scraping API calls into these modules or a dedicated worker service.
- `lib/auth.ts` enables a no-friction demo sign-in flow today and automatically adds Google OAuth when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are configured.
- For production on Vercel, run browser automation outside default serverless functions and call it from the API layer.

## Next steps

- Add Supabase Row Level Security policies keyed to the authenticated application user model.
- Replace demo auth with Google-only or a Supabase-auth-backed session bridge if you want shared identity across products.
- Move auto-apply and browser scraping to Railway, Render, or Browserless-backed workers.
- Add resume upload, parsing, and encrypted storage.
