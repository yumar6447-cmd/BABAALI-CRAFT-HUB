# BabaAli CraftHub (BCH)

**Tagline:** *Learn. Create. Showcase. Sell. Grow.*  
Global Creative Learning, E-Commerce, Freelancing, Custom Printing, and Community Ecosystem — built as a unified **Next.js (TypeScript / Tailwind CSS) Web & Installable PWA** powered by **Supabase / PostgreSQL**.

## Monorepo Layout

| Path | Description |
|---|---|
| `apps/web` | Next.js (App Router, TypeScript, Tailwind CSS) public SEO site, marketplace, PWA mobile experience, role dashboards, and scoped admin console |
| `supabase/` | Shared PostgreSQL migrations, RLS policies, dev seed data, and Deno Edge Functions |
| `assets/branding/` | Official supplied BCH logo reference |
| `packages/docs/` | API, security, deployment, and QA documentation |

## Local Development

1. Copy `.env.example` to `apps/web/.env.local` and fill in your **development** Supabase & Paystack test keys.
2. Apply SQL migrations in `supabase/migrations/` (in order) to your Supabase dev project, then optionally run `supabase/seed/01_dev_sample_data.sql` (clearly labelled sample data).
3. Run the web app:
   ```powershell
   cd apps/web
   npm.cmd install
   npm.cmd run dev
   ```
4. Run automated unit tests:
   ```powershell
   cd apps/web
   node --test tests/ledger.test.mjs
   ```

> **Security note:** Never commit `.env.local`, service role keys, or live payment credentials. All financial amounts are stored as integer minor units (`bigint`) paired with ISO 4217 currency codes.
