# BabaAli CraftHub (BCH) — API Reference

## Next.js Route Handlers (`apps/web/src/app/api/v1/*`)

| Method | Path | Purpose | Auth |
|---|---|---|---|
| `GET` | `/api/v1/health` | Service status, Supabase/Paystack configuration flags, active commission bps | Public |
| `GET` | `/api/v1/certificates/verify?code=<code>` | Verify QR certificate code (Supabase when configured, sample preview fallback in dev) | Public |
| `POST` | `/api/v1/payments/initialize` | Initialize Paystack transaction server-side (minor units + ISO currency) | Server-validated |

## Supabase Edge Functions (`supabase/functions/*`)

| Function | Purpose | Security |
|---|---|---|
| `paystack-webhook` | Receive Paystack events, verify HMAC-SHA512 signature, record idempotency in `webhook_events`, double-check via Paystack Verify API, update `payments` | HMAC-SHA512 + `SUPABASE_SERVICE_ROLE_KEY` |
| `initialize-payment` | Create authoritative payment attempt from DB records | Authenticated + server secret |

## Data Access Rule
Direct CRUD on user-owned tables uses Supabase PostgREST strictly guarded by PostgreSQL Row Level Security (RLS). Never bypass RLS from client apps.
