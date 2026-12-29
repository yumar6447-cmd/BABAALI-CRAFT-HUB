# BabaAli CraftHub (BCH) — Security & Incident Response Baseline

## Standards Alignment
- **Web, PWA & Backend:** OWASP ASVS

## Core Controls Implemented in Foundation
1. **Secrets Hygiene:** No service-role keys, Paystack secret keys, or AI API keys in browser bundles. `.env.local` is gitignored.
2. **PostgreSQL Row Level Security (RLS):** Enabled on every public table with deny-by-default policies and `(select auth.uid())` initPlan caching.
3. **Scoped Admin Access:** Separate permissions (`roles.manage`, `kyc.read`, `finance.read`, `finance.write`, `audit.read`). Unauthorized admins cannot view KYC documents or financial ledgers.
4. **Payment Integrity:** Paystack webhooks verify HMAC-SHA512 signatures, enforce idempotency via `webhook_events(provider, event_id)`, and re-verify transactions server-to-server before updating `payments`. All amounts use integer minor units (`bigint`) + ISO 4217 currency codes.
5. **Web Hardening:** Security headers configured in `apps/web/next.config.mjs` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
6. **Auditability:** Immutable `audit_logs` and append-only double-entry `ledger_entries`.

## Environment Separation
Maintain three separate Supabase projects and Paystack key sets:
- `development` (test mode)
- `staging` (test mode)
- `production` (live mode, MFA/2FA mandatory on all staff accounts)

## Incident Response Checklist
1. **Detect & Triage:** Check `audit_logs`, `webhook_events`, and Supabase Auth logs.
2. **Contain:** Revoke affected API/service keys, suspend compromised accounts (`profiles.is_suspended = true`), pause affected country payment flags in `public.countries`.
3. **Eradicate & Recover:** Patch root cause, rotate secrets, restore from verified backup if needed, reconcile `ledger_entries`.
4. **Notify & Document:** Record timeline, affected scope, and preventive actions. Notify affected users/regulators as required by applicable law.
