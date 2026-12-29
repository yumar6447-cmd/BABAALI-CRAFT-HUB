-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 004 (Additive)
-- Portals, CMS, Seller Bank Accounts, Stock Reservations,
-- Trainer Scoping, Login Activity, Reversals & Super Admin Archive
-- ============================================================

-- ---------- CMS & HOMEPAGE BANNERS (CODE-FREE ADMIN) ----------
create table public.cms_pages (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  body         text not null default '',
  status       text not null default 'draft' check (status in ('draft', 'published', 'hidden', 'archived')),
  updated_by   uuid references public.profiles(id),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table public.homepage_banners (
  id           uuid primary key default gen_random_uuid(),
  headline     text not null,
  description  text not null default '',
  offer_label  text,
  image_url    text,
  cta_label    text not null default 'Explore Now',
  cta_url      text not null default '/market',
  sort_order   integer not null default 0,
  is_active    boolean not null default true,
  updated_by   uuid references public.profiles(id),
  created_at   timestamptz not null default now()
);

create table public.events (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text not null default '',
  image_url       text,
  event_date      timestamptz,
  target_audience text not null default 'all',
  is_published    boolean not null default false,
  created_by      uuid references public.profiles(id),
  created_at      timestamptz not null default now()
);

create table public.announcements (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  body            text not null,
  target_audience text not null default 'all',
  is_published    boolean not null default false,
  created_by      uuid references public.profiles(id),
  created_at      timestamptz not null default now()
);

-- ---------- SELLER PAYMENT ACCOUNTS (STRICTLY SCOPED) ----------
create table public.seller_payment_accounts (
  id                  uuid primary key default gen_random_uuid(),
  seller_id           uuid not null references public.sellers(id) on delete cascade,
  account_holder_name text not null,
  bank_name           text not null,
  account_number_last4 char(4) not null,
  account_number_enc  text not null, -- encrypt at app/vault layer before storing
  bank_code           text,
  country_code        char(2) not null references public.countries(iso2),
  currency_code       char(3) not null references public.currencies(code),
  provider            text not null default 'paystack',
  provider_recipient  text,
  is_verified         boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index idx_seller_payment_accounts_seller on public.seller_payment_accounts(seller_id);

-- ---------- TRANSACTION-SAFE STOCK RESERVATIONS ----------
create table public.stock_reservations (
  id            uuid primary key default gen_random_uuid(),
  product_id    uuid not null references public.products(id) on delete restrict,
  variation_id  uuid references public.product_variations(id) on delete restrict,
  order_id      uuid references public.orders(id) on delete cascade,
  quantity      integer not null check (quantity > 0),
  status        text not null default 'reserved' check (status in ('reserved', 'committed', 'released')),
  expires_at    timestamptz not null default (now() + interval '15 minutes'),
  created_at    timestamptz not null default now()
);

create index idx_stock_reservations_product on public.stock_reservations(product_id, status);

-- ---------- TRAINER COURSE ASSIGNMENTS ----------
create table public.trainer_course_assignments (
  id          uuid primary key default gen_random_uuid(),
  trainer_id  uuid not null references public.profiles(id) on delete cascade,
  course_id   uuid not null references public.courses(id) on delete cascade,
  assigned_by uuid references public.profiles(id),
  created_at  timestamptz not null default now(),
  unique (trainer_id, course_id)
);

create index idx_trainer_assignments_trainer on public.trainer_course_assignments(trainer_id);

-- ---------- LOGIN ACTIVITY (READ-ONLY FOR USERS) ----------
create table public.login_activity (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  device_info text,
  browser     text,
  location    text,
  status      text not null check (status in ('success', 'failed', 'mfa_challenged')),
  created_at  timestamptz not null default now()
);

create index idx_login_activity_user on public.login_activity(user_id, created_at desc);

-- ---------- IMMUTABLE FINANCIAL REVERSALS ----------
create table public.financial_reversals (
  id                  uuid primary key default gen_random_uuid(),
  original_payment_id uuid not null references public.payments(id) on delete restrict,
  reversal_journal_id uuid not null,
  amount_minor        bigint not null check (amount_minor > 0),
  currency_code       char(3) not null references public.currencies(code),
  reason              text not null check (length(trim(reason)) >= 5),
  reversed_by         uuid not null references public.profiles(id) on delete restrict,
  reversed_at         timestamptz not null default now()
);

create index idx_financial_reversals_payment on public.financial_reversals(original_payment_id);

-- ---------- HIDDEN SUPER ADMIN ARCHIVE (DISPLAY VISIBILITY ONLY) ----------
-- Restoring or hiding here NEVER modifies ledger_entries or payment balances.
create table public.super_admin_archive (
  id                   uuid primary key default gen_random_uuid(),
  original_entity_type text not null,
  original_record_id   uuid not null,
  original_reference   text,
  reversal_reason      text,
  snapshot             jsonb not null,
  removed_by           uuid not null references public.profiles(id) on delete restrict,
  removed_at           timestamptz not null default now(),
  restored_by          uuid references public.profiles(id),
  restored_at          timestamptz
);

create index idx_super_admin_archive_entity on public.super_admin_archive(original_entity_type, original_record_id);

-- ---------- ENABLE RLS ON ALL NEW TABLES ----------
alter table public.cms_pages enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.events enable row level security;
alter table public.announcements enable row level security;
alter table public.seller_payment_accounts enable row level security;
alter table public.stock_reservations enable row level security;
alter table public.trainer_course_assignments enable row level security;
alter table public.login_activity enable row level security;
alter table public.financial_reversals enable row level security;
alter table public.super_admin_archive enable row level security;

-- Public reads (published only)
create policy "cms_pages_public_read" on public.cms_pages
  for select to anon, authenticated using (status = 'published');
create policy "cms_pages_admin_all" on public.cms_pages
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

create policy "banners_public_read" on public.homepage_banners
  for select to anon, authenticated using (is_active = true);
create policy "banners_admin_all" on public.homepage_banners
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

create policy "events_public_read" on public.events
  for select to anon, authenticated using (is_published = true);
create policy "events_admin_all" on public.events
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

create policy "announcements_public_read" on public.announcements
  for select to anon, authenticated using (is_published = true);
create policy "announcements_admin_all" on public.announcements
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

-- Seller payment accounts: strictly own seller OR scoped finance.read
create policy "seller_bank_own_or_finance" on public.seller_payment_accounts
  for select to authenticated
  using (
    exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid()))
    or public.has_permission((select auth.uid()), 'finance.read')
  );
create policy "seller_bank_insert_own" on public.seller_payment_accounts
  for insert to authenticated
  with check (exists (select 1 from public.sellers s where s.id = seller_id and s.user_id = (select auth.uid())));

-- Trainer assignments: own trainer OR admin
create policy "trainer_assignments_select" on public.trainer_course_assignments
  for select to authenticated
  using (trainer_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));
create policy "trainer_assignments_admin_all" on public.trainer_course_assignments
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

-- Login activity: read-only for own user or audit.read
create policy "login_activity_select_own" on public.login_activity
  for select to authenticated
  using (user_id = (select auth.uid()) or public.has_permission((select auth.uid()), 'audit.read'));

-- Financial reversals: append-only; read restricted to finance.read
create policy "reversals_select_finance" on public.financial_reversals
  for select to authenticated
  using (public.has_permission((select auth.uid()), 'finance.read'));
create policy "reversals_insert_finance" on public.financial_reversals
  for insert to authenticated
  with check (public.has_permission((select auth.uid()), 'finance.write'));

-- HIDDEN SUPER ADMIN ARCHIVE: strictly super_admin ONLY
create policy "super_admin_archive_only" on public.super_admin_archive
  for all to authenticated
  using (public.has_role((select auth.uid()), 'super_admin'))
  with check (public.has_role((select auth.uid()), 'super_admin'));
