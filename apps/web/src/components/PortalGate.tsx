"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, ShieldAlert } from "lucide-react";
import { PreviewRole, useApp } from "./AppProvider";

interface PortalGateProps {
  allowedRoles: PreviewRole[];
  portalName: string;
  children: React.ReactNode;
}

/**
 * Enforces REGISTER -> LOGIN -> VERIFY PERMISSIONS -> ENTER PORTAL.
 * Real production security is enforced server-side by Supabase Auth & PostgreSQL RLS.
 */
export function PortalGate({ allowedRoles, portalName, children }: PortalGateProps) {
  const pathname = usePathname();
  const { previewRole } = useApp();

  const isAuthenticated = previewRole !== "visitor";
  const hasPermission = allowedRoles.includes(previewRole) || previewRole === "super_admin";

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0B4FD6] dark:bg-blue-950 dark:text-[#F4B400]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#061A40] dark:text-white">
            Sign In Required
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            <strong>{portalName}</strong> is a protected portal. Please log in to verify your account permissions before entering.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/auth?next=${encodeURIComponent(pathname)}`}
              className="rounded-xl bg-[#0B4FD6] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              Go to Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#061A40] hover:bg-slate-50 dark:border-slate-700 dark:text-white"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!hasPermission) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="rounded-2xl border border-red-200 bg-white p-8 shadow-sm dark:border-red-900 dark:bg-[#0A1E46]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#D91E2A]">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#061A40] dark:text-white">
            Access Denied
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Your current role (<strong>{previewRole.replace("_", " ")}</strong>) does not have permission to access <strong>{portalName}</strong>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-[#061A40] px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-950"
          >
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
