"use client";

import { Bell } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { useApp } from "@/components/AppProvider";

export default function NotificationsPage() {
  const { auditEntries } = useApp();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/" label="Back" />
      <h1 className="mt-4 flex items-center gap-2 text-2xl font-extrabold text-[#061A40] dark:text-white">
        <Bell className="h-6 w-6 text-[#0B4FD6]" /> Notifications
      </h1>
      <p className="mt-1 text-xs text-slate-500">
        Real notifications sync from `public.notifications` once signed in with Supabase Auth.
      </p>

      <div className="mt-6 space-y-3">
        {auditEntries.map((entry) => (
          <div key={entry.id} className="rounded-xl border border-slate-200 bg-white p-4 text-xs shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#0B4FD6] dark:text-[#F4B400]">{entry.action}</span>
              <span className="text-slate-400">{entry.timestamp}</span>
            </div>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Target: {entry.target} {entry.reason ? `— ${entry.reason}` : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
