-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 005 (Additive)
-- Unified Super Admin Role Model & Public Registration Support
-- Preserves all existing records, IDs, ledger entries & audits.
-- ============================================================

-- 1. Promote any existing 'admin' role grants to unified 'super_admin'
--    (keeps historical row safe via ON CONFLICT DO NOTHING).
insert into public.user_roles (user_id, role_code, status, approved_by, approved_at, notes)
select
  ur.user_id,
  'super_admin'::public.app_role,
  ur.status,
  ur.approved_by,
  coalesce(ur.approved_at, now()),
  'Migrated from legacy admin role to unified super_admin portal'
from public.user_roles ur
where ur.role_code = 'admin'
  and ur.status = 'approved'
on conflict (user_id, role_code) do nothing;

-- 2. Mark legacy 'admin' role as consolidated in metadata without deleting historical FKs
update public.roles
set label = 'Legacy Admin (Consolidated)',
    description = 'Consolidated into super_admin. Use super_admin for all portal administration.'
where code = 'admin';

-- 3. Update helper so backend RLS strictly recognizes unified 'super_admin'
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
      and ur.role_code = 'super_admin'
  );
$$;

-- 4. Guardrail: prevent self-escalation to privileged roles via public registration
drop policy if exists "user_roles_request_pending" on public.user_roles;
create policy "user_roles_request_pending" on public.user_roles
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      -- Buyer may be active immediately upon signup/request
      (role_code = 'buyer' and status = 'approved')
      -- Seller, Student, Freelancer require Super Admin approval
      or (role_code in ('seller', 'student', 'freelancer', 'parent', 'enterprise') and status = 'pending')
    )
    -- Strictly forbids public creation of 'instructor' (trainer), 'admin', 'super_admin', 'moderator', 'customer_support'
  );

-- 5. Registration applications metadata (preserves applicant details for Super Admin approval queue)
create table if not exists public.registration_applications (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references public.profiles(id) on delete cascade,
  requested_role  public.app_role not null check (requested_role in ('buyer', 'seller', 'student', 'freelancer')),
  status          public.approval_status not null default 'pending',
  application_data jsonb not null default '{}'::jsonb,
  guardian_consent boolean not null default false,
  reviewed_by     uuid references public.profiles(id),
  reviewed_at     timestamptz,
  reject_reason   text,
  created_at      timestamptz not null default now()
);

create index if not exists idx_reg_apps_user on public.registration_applications(user_id);
create index if not exists idx_reg_apps_status on public.registration_applications(status, requested_role);

alter table public.registration_applications enable row level security;

drop policy if exists "reg_apps_select_own_or_super" on public.registration_applications;
create policy "reg_apps_select_own_or_super" on public.registration_applications
  for select to authenticated
  using (user_id = (select auth.uid()) or public.has_role((select auth.uid()), 'super_admin'));

drop policy if exists "reg_apps_insert_own" on public.registration_applications;
create policy "reg_apps_insert_own" on public.registration_applications
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (
      (requested_role = 'buyer' and status = 'approved')
      or (requested_role in ('seller', 'student', 'freelancer') and status = 'pending')
    )
  );

drop policy if exists "reg_apps_super_admin_manage" on public.registration_applications;
create policy "reg_apps_super_admin_manage" on public.registration_applications
  for update to authenticated
  using (public.has_role((select auth.uid()), 'super_admin'))
  with check (public.has_role((select auth.uid()), 'super_admin'));
