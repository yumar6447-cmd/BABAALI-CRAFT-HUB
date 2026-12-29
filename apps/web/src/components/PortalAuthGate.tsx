"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, ShieldAlert } from "lucide-react";
import { PreviewRole, useApp } from "./AppProvider";

interface PortalAuthGateProps {
  portalName: string;
  allowedRoles: PreviewRole[];
  children: React.ReactNode;
}

/**
 * Portal Authentication & Permission Gate.
 * Enforces: REGISTER -> LOGIN -> VERIFY PERMISSIONS -> ENTER PORTAL
 * Backend security is enforced separately via Supabase Auth + PostgreSQL RLS.
 */
export function PortalAuthGate({
  portalName,
  allowedRoles,
  children,
}: PortalAuthGateProps) {
  const pathname = usePathname();
  const { previewRole, isAuthenticated } = useApp();

  // 1. Unauthenticated visitors cannot enter any private portal
  if (!isAuthenticated || previewRole === "visitor") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0B4FD6] dark:bg-blue-950 dark:text-[#F4B400]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#061A40] dark:text-white">
            Sign In Required
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            <strong>{portalName}</strong> is a protected portal. Please log in with an authorised account to continue.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/auth?next=${encodeURIComponent(pathname)}`}
              className="rounded-xl bg-[#0B4FD6] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              Sign In to Continue
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#061A40] hover:bg-slate-50 dark:border-slate-700 dark:text-white"
            >
              Create Account
            </Link>
          </div>
          <p className="mt-5 text-[11px] text-slate-400">
            Rule: Register → Login → Verify Permissions → Enter Portal
          </p>
        </div>
      </div>
    );
  }

  // 2. Authenticated user without required role permission
  if (!allowedRoles.includes(previewRole)) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900 dark:bg-[#0A1E46]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#D91E2A]">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#061A40] dark:text-white">
            Access Denied
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Your current role (<strong className="capitalize">{previewRole.replace("_", " ")}</strong>) does not have permission to open <strong>{portalName}</strong>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl bg-[#061A40] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-950"
            >
              Return to Marketplace
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#061A40] hover:bg-slate-50 dark:border-slate-700 dark:text-white"
            >
              My Account Hub
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
