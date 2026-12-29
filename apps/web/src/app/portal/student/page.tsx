"use client";

import Link from "next/link";
import { useState } from "react";
import { Award, Download, GraduationCap, Lock, ShieldCheck, User } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { PortalAuthGate } from "@/components/PortalAuthGate";
import { useApp } from "@/components/AppProvider";
import { SAMPLE_COURSES } from "@/lib/sample-data";

function StudentPortalContent() {
  const { enrolledSlugs } = useApp();
  const [fullName, setFullName] = useState("Sample Student");
  const [phone, setPhone] = useState("+234 800 000 0000");
  const [stateRegion, setStateRegion] = useState("Kano");
  const [policyAccepted, setPolicyAccepted] = useState(true);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const enrolledCourses = SAMPLE_COURSES.filter((c) => enrolledSlugs.includes(c.slug));

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <BackButton fallbackHref="/" label="Back to Marketplace" />
          <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
            Student Portal
          </h1>
          <p className="text-xs text-slate-500">
            Manage your profile, enrolled courses, assignments, PDF reports, and login security activity.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B4FD6] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
        >
          <Download className="h-4 w-4" /> Print / Export PDF Report
        </button>
      </div>

      {/* Enrolled Courses */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
          <GraduationCap className="h-5 w-5 text-[#0B4FD6]" /> My Enrolled Courses ({enrolledCourses.length})
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {enrolledCourses.map((c) => (
            <Link key={c.slug} href={`/academy/${c.slug}`} className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0B4FD6] dark:border-slate-700">
              <p className="text-sm font-bold text-[#061A40] dark:text-white">{c.title}</p>
              <p className="mt-1 text-xs text-slate-500">{c.modules.length} modules · {c.durationHours}h</p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full w-1/4 rounded-full bg-[#0F7A3A]" />
              </div>
              <p className="mt-1 text-[10px] font-semibold text-slate-500">Progress synced from Supabase once connected</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Editable Profile */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSavedMsg("Profile preferences updated locally. Will persist to `public.profiles` & `consent_records` once Supabase is connected.");
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <User className="h-5 w-5 text-[#0B4FD6]" /> Profile Management
          </h2>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold">Phone</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">State / Region</label>
                <input type="text" value={stateRegion} onChange={(e) => setStateRegion(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </div>
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" checked={policyAccepted} onChange={(e) => setPolicyAccepted(e.target.checked)} />
              I accept the BCH Privacy Policy & Terms (consent recorded)
            </label>
            <button type="submit" className="rounded-xl bg-[#0B4FD6] px-5 py-2 text-xs font-bold text-white hover:bg-blue-700">
              Save Profile Changes
            </button>
            {savedMsg && <p className="text-[11px] font-semibold text-[#0F7A3A]">{savedMsg}</p>}
          </div>
        </form>

        {/* Restrictions & Certificates */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
              <Award className="h-5 w-5 text-[#F4B400]" /> Certificates & Verification
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Issued certificates can be verified publicly via QR code or certificate ID.
            </p>
            <Link href="/verify" className="mt-4 inline-flex rounded-xl bg-[#F4B400] px-4 py-2 text-xs font-bold text-[#061A40] hover:bg-yellow-400">
              Verify Certificate →
            </Link>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-xs dark:border-blue-900 dark:bg-blue-950/40">
            <h3 className="flex items-center gap-1.5 font-bold text-[#0B4FD6] dark:text-blue-300">
              <Lock className="h-4 w-4" /> Backend-Enforced Student Protections
            </h3>
            <p className="mt-1.5 text-slate-700 dark:text-blue-100">
              Students cannot modify roles, grades, payment records, certificates, attendance, or login history. These restrictions are enforced by PostgreSQL RLS policies, not just UI hiding.
            </p>
          </div>
        </div>
      </div>

      {/* Login Activity Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <ShieldCheck className="h-5 w-5 text-[#0F7A3A]" /> Recent Login Activity (Read-Only)
          </h2>
          <span className="text-[11px] font-semibold text-slate-500">Synced from `public.login_activity`</span>
        </div>
        <div className="overflow-x-auto p-6 text-xs text-slate-500">
          Connect Supabase Auth to display live login dates, devices, browsers, approximate locations, and statuses for your account.
        </div>
      </div>
    </div>
  );
}

export default function StudentPortalPage() {
  return (
    <PortalAuthGate portalName="Student Portal" allowedRoles={["student", "trainer", "super_admin"]}>
      <StudentPortalContent />
    </PortalAuthGate>
  );
}
