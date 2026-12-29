-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 005 (Additive)
-- Unified Super Admin Model & Approval-Gated Registration
-- Preserves all existing records, user IDs, orders, and audits.
-- ============================================================

-- 1. Safely migrate any existing 'admin' role assignments to 'super_admin'
insert into public.user_roles (user_id, role_code, status, approved_by, approved_at, notes)
select ur.user_id, 'super_admin'::public.app_role, ur.status, ur.approved_by, ur.approved_at,
       coalesce(ur.notes, '') || ' [migrated from admin to unified super_admin]'
from public.user_roles ur
where ur.role_code = 'admin'
on conflict (user_id, role_code) do nothing;

-- 2. Ensure super_admin holds every platform permission
insert into public.role_permissions (role_code, permission_code)
select 'super_admin'::public.app_role, p.code
from public.permissions p
on conflict (role_code, permission_code) do nothing;

-- 3. Update helper so unified super_admin satisfies all admin checks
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

-- 4. Prevent self-assignment of privileged roles (instructor/trainer/admin/super_admin)
drop policy if exists "user_roles_request_pending" on public.user_roles;
create policy "user_roles_request_pending" on public.user_roles
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'pending'
    and role_code in ('student', 'seller', 'freelancer', 'parent', 'enterprise')
  );

-- 5. Record migration in immutable audit_logs
insert into public.audit_logs (action, entity_type, metadata)
values (
  'MIGRATION_UNIFIED_SUPER_ADMIN',
  'rbac',
  '{"migration":"20261229000005","note":"Merged admin capabilities into unified super_admin role"}'::jsonb
);
