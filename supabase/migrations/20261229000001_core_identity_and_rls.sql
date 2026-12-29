-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 001
-- Core Identity, Multi-Role RBAC, Localization & Audit Trail
-- ============================================================

create extension if not exists "pgcrypto";
create extension if not exists "citext";

-- ---------- ENUMS ----------
create type public.app_role as enum (
  'visitor',
  'student',
  'parent',
  'instructor',
  'buyer',
  'seller',
  'freelancer',
  'printing_partner',
  'enterprise',
  'customer_support',
  'moderator',
  'admin',
  'super_admin'
);

create type public.verification_type as enum (
  'email',
  'phone',
  'identity',
  'business',
  'seller',
  'instructor',
  'professional_certificate',
  'purchase'
);

create type public.verification_status as enum (
  'pending',
  'approved',
  'rejected',
  'revoked'
);

create type public.approval_status as enum (
  'pending',
  'approved',
  'rejected',
  'suspended',
  'archived'
);

-- ---------- LOCALIZATION ----------
create table public.currencies (
  code        char(3) primary key,
  name        text not null,
  symbol      text not null,
  minor_units smallint not null default 2 check (minor_units between 0 and 4),
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table public.countries (
  iso2                 char(2) primary key,
  iso3                 char(3) not null unique,
  name                 text not null,
  phone_dial_code      text not null,
  default_currency     char(3) not null references public.currencies(code),
  default_locale       text not null default 'en',
  tax_rate_bps         integer not null default 0 check (tax_rate_bps between 0 and 5000),
  payments_enabled     boolean not null default false,
  marketplace_enabled  boolean not null default false,
  shipping_enabled     boolean not null default false,
  created_at           timestamptz not null default now()
);

create table public.platform_settings (
  key         text primary key,
  value       jsonb not null,
  description text,
  updated_by  uuid,
  updated_at  timestamptz not null default now()
);

-- ---------- PROFILES ----------
create table public.profiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  email               citext unique,
  phone               text,
  full_name           text not null default '',
  display_name        text,
  avatar_url          text,
  bio                 text,
  date_of_birth       date,
  is_minor            boolean not null default false,
  country_code        char(2) references public.countries(iso2) default 'NG',
  preferred_currency  char(3) references public.currencies(code) default 'NGN',
  preferred_locale    text not null default 'en' check (preferred_locale in ('en', 'ha', 'ar')),
  timezone            text not null default 'Africa/Lagos',
  theme_mode          text not null default 'system' check (theme_mode in ('light', 'dark', 'system')),
  is_suspended        boolean not null default false,
  suspension_reason   text,
  ai_training_opt_in  boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  archived_at         timestamptz
);

create index idx_profiles_country on public.profiles(country_code);
create index idx_profiles_is_suspended on public.profiles(is_suspended) where is_suspended = true;

-- ---------- RBAC ----------
create table public.roles (
  code        public.app_role primary key,
  label       text not null,
  description text,
  is_staff    boolean not null default false,
  requires_approval boolean not null default false
);

create table public.permissions (
  code        text primary key,
  module      text not null,
  description text not null
);

create table public.role_permissions (
  role_code       public.app_role not null references public.roles(code) on delete cascade,
  permission_code text not null references public.permissions(code) on delete cascade,
  primary key (role_code, permission_code)
);

create table public.user_roles (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  role_code   public.app_role not null references public.roles(code) on delete restrict,
  status      public.approval_status not null default 'approved',
  approved_by uuid references public.profiles(id),
  approved_at timestamptz,
  notes       text,
  created_at  timestamptz not null default now(),
  unique (user_id, role_code)
);

create index idx_user_roles_user on public.user_roles(user_id);
create index idx_user_roles_role_status on public.user_roles(role_code, status);

-- ---------- VERIFICATIONS, GUARDIANS, ADDRESSES, CONSENTS ----------
create table public.user_verifications (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  type          public.verification_type not null,
  status        public.verification_status not null default 'pending',
  evidence_path text, -- private bucket path (never public URL)
  reference_id  text,
  reviewed_by   uuid references public.profiles(id),
  reviewed_at   timestamptz,
  reject_reason text,
  created_at    timestamptz not null default now()
);

create index idx_user_verifications_user on public.user_verifications(user_id);
create index idx_user_verifications_status on public.user_verifications(status);

create table public.guardian_links (
  id           uuid primary key default gen_random_uuid(),
  guardian_id  uuid not null references public.profiles(id) on delete cascade,
  minor_id     uuid not null references public.profiles(id) on delete cascade,
  relationship text not null default 'parent',
  status       public.approval_status not null default 'pending',
  created_at   timestamptz not null default now(),
  unique (guardian_id, minor_id),
  check (guardian_id <> minor_id)
);

create index idx_guardian_links_guardian on public.guardian_links(guardian_id);
create index idx_guardian_links_minor on public.guardian_links(minor_id);

create table public.addresses (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles(id) on delete cascade,
  label          text not null default 'Home',
  recipient_name text not null,
  phone          text not null,
  line1          text not null,
  line2          text,
  city           text not null,
  state_region   text not null,
  postal_code    text,
  country_code   char(2) not null references public.countries(iso2),
  is_default     boolean not null default false,
  created_at     timestamptz not null default now()
);

create index idx_addresses_user on public.addresses(user_id);

create table public.consent_records (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  consent_type text not null, -- e.g. terms, privacy, whatsapp_notifications, ai_processing
  version      text not null,
  granted      boolean not null,
  ip_address   inet,
  created_at   timestamptz not null default now()
);

create index idx_consent_user on public.consent_records(user_id);

-- ---------- IMMUTABLE AUDIT LOGS ----------
create table public.audit_logs (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid references public.profiles(id),
  action      text not null,
  entity_type text not null,
  entity_id   uuid,
  metadata    jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);

create index idx_audit_logs_actor on public.audit_logs(actor_id);
create index idx_audit_logs_entity on public.audit_logs(entity_type, entity_id);
create index idx_audit_logs_created on public.audit_logs(created_at desc);

-- ---------- SECURITY DEFINER HELPERS (fixed search_path) ----------
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = _user_id
      and ur.role_code = _role
      and ur.status = 'approved'
  );
$$;

create or replace function public.has_permission(_user_id uuid, _perm text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.role_permissions rp on rp.role_code = ur.role_code
    where ur.user_id = _user_id
      and ur.status = 'approved'
      and rp.permission_code = _perm
  );
$$;

create or replace function public.is_admin_or_super(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = _user_id
      and ur.status = 'approved'
      and ur.role_code in ('admin', 'super_admin')
  );
$$;

-- Updated_at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create profile + default buyer role on auth signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, preferred_locale)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'preferred_locale', ''), 'en')
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role_code, status, approved_at)
  values (new.id, 'buyer', 'approved', now())
  on conflict (user_id, role_code) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- ENABLE RLS ----------
alter table public.currencies enable row level security;
alter table public.countries enable row level security;
alter table public.platform_settings enable row level security;
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.user_verifications enable row level security;
alter table public.guardian_links enable row level security;
alter table public.addresses enable row level security;
alter table public.consent_records enable row level security;
alter table public.audit_logs enable row level security;

-- Base reference tables: readable by everyone
create policy "currencies_read_all" on public.currencies for select to anon, authenticated using (true);
create policy "countries_read_all" on public.countries for select to anon, authenticated using (true);
create policy "roles_read_all" on public.roles for select to authenticated using (true);
create policy "platform_settings_read_public" on public.platform_settings
  for select to anon, authenticated
  using (key in ('default_commission_bps', 'site_contact', 'supported_locales'));

-- Admin write on reference & settings
create policy "super_admin_manage_settings" on public.platform_settings
  for all to authenticated
  using (public.has_role((select auth.uid()), 'super_admin'))
  with check (public.has_role((select auth.uid()), 'super_admin'));

create policy "super_admin_manage_countries" on public.countries
  for all to authenticated
  using (public.is_admin_or_super((select auth.uid())))
  with check (public.is_admin_or_super((select auth.uid())));

-- Profiles
create policy "profiles_select_own_or_admin" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()) and is_suspended = false);

-- User Roles
create policy "user_roles_select_own_or_admin" on public.user_roles
  for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "user_roles_request_pending" on public.user_roles
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'pending'
    and role_code in ('student', 'parent', 'instructor', 'seller', 'freelancer', 'printing_partner', 'enterprise')
  );

create policy "user_roles_admin_manage" on public.user_roles
  for all to authenticated
  using (public.has_role((select auth.uid()), 'super_admin') or public.has_permission((select auth.uid()), 'roles.manage'))
  with check (public.has_role((select auth.uid()), 'super_admin') or public.has_permission((select auth.uid()), 'roles.manage'));

-- Verifications (strictly scoped — requires kyc.read for staff)
create policy "verifications_select_own_or_kyc" on public.user_verifications
  for select to authenticated
  using (user_id = (select auth.uid()) or public.has_permission((select auth.uid()), 'kyc.read'));

create policy "verifications_insert_own" on public.user_verifications
  for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending');

-- Guardian links
create policy "guardian_links_select_party" on public.guardian_links
  for select to authenticated
  using (guardian_id = (select auth.uid()) or minor_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

-- Addresses
create policy "addresses_manage_own" on public.addresses
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Consent records
create policy "consents_select_own" on public.consent_records
  for select to authenticated
  using (user_id = (select auth.uid()) or public.is_admin_or_super((select auth.uid())));

create policy "consents_insert_own" on public.consent_records
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- Audit logs (append-only; read restricted to super_admin / audit.read)
create policy "audit_logs_read_authorized" on public.audit_logs
  for select to authenticated
  using (public.has_permission((select auth.uid()), 'audit.read'));
