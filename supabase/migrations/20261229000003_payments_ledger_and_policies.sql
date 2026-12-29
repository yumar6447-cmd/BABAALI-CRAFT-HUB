-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 003
-- Payments, Immutable Double-Entry Ledger, Commissions & RLS
-- ============================================================

create type public.payment_purpose as enum (
  'course_registration',
  'course_subscription',
  'product_order',
  'custom_printing',
  'freelancer_service',
  'membership',
  'advertisement'
);

create type public.payment_status as enum (
  'pending',
  'processing',
  'succeeded',
  'failed',
  'cancelled',
  'refunded',
  'partially_refunded'
);

-- ---------- PAYMENTS ----------
create table public.payments (
  id                uuid primary key default gen_random_uuid(),
  reference         text not null unique,
  idempotency_key   text not null unique,
  payer_id          uuid not null references public.profiles(id) on delete restrict,
  provider          text not null default 'paystack',
  purpose           public.payment_purpose not null,
  reference_type    text not null, -- orders | course_enrolments | print_requests | contracts
  reference_id      uuid not null,
  amount_minor      bigint not null check (amount_minor > 0),
  delivery_minor    bigint not null default 0 check (delivery_minor >= 0),
  currency_code     char(3) not null default 'NGN' references public.currencies(code),
  status            public.payment_status not null default 'pending',
  provider_txn_id   text,
  verified_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index idx_payments_payer on public.payments(payer_id);
create index idx_payments_ref on public.payments(reference_type, reference_id);
create index idx_payments_status on public.payments(status);

create table public.payment_attempts (
  id           uuid primary key default gen_random_uuid(),
  payment_id   uuid not null references public.payments(id) on delete cascade,
  status       public.payment_status not null,
  raw_metadata jsonb not null default '{}'::jsonb, -- NEVER store raw card/CVV data
  created_at   timestamptz not null default now()
);

-- Webhook idempotency table
create table public.webhook_events (
  id            uuid primary key default gen_random_uuid(),
  provider      text not null,
  event_id      text not null,
  event_type    text not null,
  signature_ok  boolean not null default false,
  processed_at  timestamptz,
  payload_hash  text not null,
  created_at    timestamptz not null default now(),
  unique (provider, event_id)
);

-- ---------- COMMISSIONS & IMMUTABLE LEDGER ----------
create table public.commissions (
  id                   uuid primary key default gen_random_uuid(),
  payment_id           uuid not null references public.payments(id) on delete restrict,
  order_item_id        uuid references public.order_items(id) on delete restrict,
  beneficiary_id       uuid not null references public.profiles(id) on delete restrict,
  gross_eligible_minor bigint not null check (gross_eligible_minor >= 0), -- excl. delivery fee
  rate_bps             integer not null check (rate_bps between 0 and 10000),
  commission_minor     bigint not null check (commission_minor >= 0),
  net_payout_minor     bigint not null check (net_payout_minor >= 0),
  currency_code        char(3) not null references public.currencies(code),
  created_at           timestamptz not null default now(),
  check (gross_eligible_minor = commission_minor + net_payout_minor)
);

create table public.ledger_accounts (
  id            uuid primary key default gen_random_uuid(),
  code          text not null unique,
  name          text not null,
  account_type  text not null check (account_type in ('asset', 'liability', 'revenue', 'expense')),
  owner_id      uuid references public.profiles(id),
  currency_code char(3) not null default 'NGN' references public.currencies(code),
  created_at    timestamptz not null default now()
);

-- Append-only double-entry ledger entries (NO updates/deletes allowed via RLS)
create table public.ledger_entries (
  id             uuid primary key default gen_random_uuid(),
  journal_id     uuid not null,
  payment_id     uuid references public.payments(id) on delete restrict,
  account_id     uuid not null references public.ledger_accounts(id) on delete restrict,
  direction      text not null check (direction in ('debit', 'credit')),
  amount_minor   bigint not null check (amount_minor > 0),
  currency_code  char(3) not null references public.currencies(code),
  memo           text,
  created_at     timestamptz not null default now()
);

create index idx_ledger_entries_journal on public.ledger_entries(journal_id);
create index idx_ledger_entries_account on public.ledger_entries(account_id);
create index idx_ledger_entries_payment on public.ledger_entries(payment_id);

create table public.payouts (
  id                uuid primary key default gen_random_uuid(),
  beneficiary_id    uuid not null references public.profiles(id) on delete restrict,
  amount_minor      bigint not null check (amount_minor > 0),
  currency_code     char(3) not null references public.currencies(code),
  status            text not null default 'pending' check (status in ('pending', 'approved', 'processing', 'paid', 'failed')),
  provider_ref      text,
  created_at        timestamptz not null default now(),
  paid_at           timestamptz
);

create table public.refunds (
  id            uuid primary key default gen_random_uuid(),
  payment_id    uuid not null references public.payments(id) on delete restrict,
  requested_by  uuid not null references public.profiles(id) on delete restrict,
  amount_minor  bigint not null check (amount_minor > 0),
  currency_code char(3) not null references public.currencies(code),
  reason        text not null,
  status        text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'processed')),
  provider_ref  text,
  created_at    timestamptz not null default now()
);

create table public.disputes (
  id             uuid primary key default gen_random_uuid(),
  opened_by      uuid not null references public.profiles(id) on delete restrict,
  payment_id     uuid references public.payments(id) on delete restrict,
  reference_type text not null,
  reference_id   uuid not null,
  reason         text not null,
  status         text not null default 'open' check (status in ('open', 'under_review', 'resolved_buyer', 'resolved_seller', 'closed')),
  decision_note  text,
  resolved_by    uuid references public.profiles(id),
  created_at     timestamptz not null default now(),
  resolved_at    timestamptz
);

create trigger trg_payments_updated_at before update on public.payments for each row execute function public.set_updated_at();

-- ============================================================
-- ENABLE RLS ON ALL DIVISION & PAYMENT TABLES
-- ============================================================
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.course_enrolments enable row level security;
alter table public.assignments enable row level security;
alter table public.assignment_submissions enable row level security;
alter table public.certificates enable row level security;
alter table public.attendance_records enable row level security;
alter table public.sellers enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_media enable row level security;
alter table public.product_variations enable row level security;
alter table public.wishlists enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.shipments enable row level security;
alter table public.reviews enable row level security;
alter table public.freelancer_profiles enable row level security;
alter table public.services enable row level security;
alter table public.project_requests enable row level security;
alter table public.project_proposals enable row level security;
alter table public.print_suppliers enable row level security;
alter table public.print_requests enable row level security;
alter table public.print_quotations enable row level security;
alter table public.design_proofs enable row level security;
alter table public.print_status_history enable row level security;
alter table public.community_posts enable row level security;
alter table public.advertisements enable row level security;
alter table public.notifications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.reports enable row level security;
alter table public.payments enable row level security;
alter table public.payment_attempts enable row level security;
alter table public.webhook_events enable row level security;
alter table public.commissions enable row level security;
alter table public.ledger_accounts enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.payouts enable row level security;
alter table public.refunds enable row level security;
alter table public.disputes enable row level security;

-- ---------- PUBLIC CATALOG READ POLICIES ----------
create policy "courses_public_read" on public.courses
  for select to anon, authenticated
  using (is_published = true and archived_at is null);

create policy "courses_instructor_or_admin" on public.courses
  for all to authenticated
  using (instructor_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())))
  with check (instructor_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "categories_public_read" on public.categories
  for select to anon, authenticated
  using (is_active = true);

create policy "sellers_public_read" on public.sellers
  for select to anon, authenticated
  using (approval = 'approved');

create policy "sellers_own_manage" on public.sellers
  for all to authenticated
  using (user_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())))
  with check (user_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "products_public_read" on public.products
  for select to anon, authenticated
  using (is_published = true and archived_at is null);

create policy "product_media_public_read" on public.product_media
  for select to anon, authenticated using (true);

create policy "product_variations_public_read" on public.product_variations
  for select to anon, authenticated using (true);

create policy "freelancers_public_read" on public.freelancer_profiles
  for select to anon, authenticated using (approval = 'approved');

create policy "services_public_read" on public.services
  for select to anon, authenticated using (is_published = true);

create policy "posts_public_read" on public.community_posts
  for select to anon, authenticated using (is_hidden = false);

create policy "ads_public_read" on public.advertisements
  for select to anon, authenticated using (status = 'approved');

create policy "certificates_public_verify" on public.certificates
  for select to anon, authenticated using (revoked_at is null);

-- ---------- USER-OWNED PRIVATE POLICIES ----------
create policy "enrolments_own_or_admin" on public.course_enrolments
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "submissions_own_or_admin" on public.assignment_submissions
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "wishlists_own" on public.wishlists
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "orders_own_or_admin" on public.orders
  for select to authenticated
  using (buyer_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "order_items_own_or_admin" on public.order_items
  for select to authenticated
  using (
    exists (select 1 from public.orders o where o.id = order_id and o.buyer_id = (select auth.uid()))
    or exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
    or public.is_admin_or_super((select auth.uid()))
  );

create policy "print_requests_own_or_admin" on public.print_requests
  for select to authenticated
  using (customer_id = (select auth.uid()) or partner_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "print_requests_insert_own" on public.print_requests
  for insert to authenticated
  with check (customer_id = (select auth.uid()) and status = 'pending');

create policy "notifications_own" on public.notifications
  for select to authenticated
  using (user_id = (select auth.uid()));

create policy "notifications_mark_read" on public.notifications
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "tickets_own_or_support" on public.support_tickets
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.has_role((select auth.uid()), 'customer_support')
    or public.is_admin_or_super((select auth.uid()))
  );

create policy "reports_insert_own" on public.reports
  for insert to authenticated
  with check (reporter_id = (select auth.uid()));

create policy "community_posts_insert_own" on public.community_posts
  for insert to authenticated
  with check (author_id = (select auth.uid()));

-- ---------- STRICT FINANCE & LEDGER POLICIES ----------
create policy "payments_select_own_or_finance" on public.payments
  for select to authenticated
  using (payer_id = (select auth.uid()) or public.has_permission((select auth.uid()), 'finance.read'));

create policy "commissions_select_own_or_finance" on public.commissions
  for select to authenticated
  using (beneficiary_id = (select auth.uid()) or public.has_permission((select auth.uid()), 'finance.read'));

create policy "ledger_entries_finance_only" on public.ledger_entries
  for select to authenticated
  using (public.has_permission((select auth.uid()), 'finance.read'));

create policy "payouts_select_own_or_finance" on public.payouts
  for select to authenticated
  using (beneficiary_id = (select auth.uid()) or public.has_permission((select auth.uid()), 'finance.read'));

create policy "refunds_select_own_or_finance" on public.refunds
  for select to authenticated
  using (requested_by = (select auth.uid()) or public.has_permission((select auth.uid()), 'finance.read'));

create policy "disputes_select_own_or_admin" on public.disputes
  for select to authenticated
  using (opened_by = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

-- webhook_events: ZERO direct client access (service role Edge Functions only)
