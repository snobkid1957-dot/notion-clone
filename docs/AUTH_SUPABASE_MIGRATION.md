# Supabase Auth (Google)

This project uses **Supabase Auth** with **Google OAuth** only. Data lives in `public.pages` on Supabase Postgres with **RLS** (`auth.uid() = user_id`).

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Flow

1. `/login` → `signInWithOAuth({ provider: 'google' })`
2. `/auth/callback` → `exchangeCodeForSession` → seed template pages if empty → redirect
3. `middleware` refreshes session via `@supabase/ssr`
4. Server Actions use `createClient()` from `lib/supabase/server`; RLS enforces ownership

## First login

`ensureTemplatePagesForUser` copies [`lib/notion-data.ts`](../lib/notion-data.ts) `templatePages` when the user has zero pages.

## Dashboard checklist

- Authentication → URL configuration: Site URL and redirect URLs include `http://localhost:3000/**` (and production URL)
- Google provider enabled with valid OAuth client