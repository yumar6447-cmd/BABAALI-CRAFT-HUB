# BabaAli CraftHub (BCH) — Deployment, Supabase Connection & Backup Guide

## 1. Connecting Supabase (After Development)
1. Create separate Supabase projects for `development`, `staging`, and `production`.
2. In the Supabase SQL Editor (or via `npx supabase db push`), apply migrations in order:
   - `supabase/migrations/20261229000001_core_identity_and_rls.sql`
   - `supabase/migrations/20261229000002_five_divisions.sql`
   - `supabase/migrations/20261229000003_payments_ledger_and_policies.sql`
3. **Development/Staging only:** run `supabase/seed/01_dev_sample_data.sql`. Do **not** seed sample courses into production unless intentionally replacing them.
4. Deploy Edge Functions (`paystack-webhook`, `initialize-payment`) and set secrets:
   - `PAYSTACK_SECRET_KEY` (use `sk_test_...` for dev/staging, `sk_live_...` only in production)
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Copy `.env.example` to `apps/web/.env.local` and fill in your values.
6. Verify `/api/v1/health` returns `"supabaseConfigured": true`.

## 2. Backup & Recovery
- Enable **Daily Backups / Point-in-Time Recovery (PITR)** on the production Supabase project.
- Export schema migrations from Git + test restoring into a staging project before major releases.
- Never delete or mutate rows in `public.ledger_entries` or `public.audit_logs`.

## 3. Deploying Web & Installable PWA
- Build and verify: `cd apps/web && npm.cmd run typecheck && npm.cmd run build`
- Host `apps/web` on Vercel, Netlify, or a Node.js container with HTTPS enabled so users on Android and iOS can install BabaAli CraftHub directly via the web app manifest (`/manifest.json`).
