"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { calculateOrderCommission } from "@/lib/payment-adapter";
import { formatMinorCurrency } from "@/lib/supabase";
import { SAMPLE_COURSES } from "@/lib/sample-data";

type RoleTab = "Student" | "Seller" | "Freelancer" | "Buyer" | "Instructor";

export default function DashboardPage() {
  const [role, setRole] = useState<RoleTab>("Student");
  const { enrolledSlugs, cart, wishlist, printRequests, projectBriefs } = useApp();

  const cartSubtotal = cart.reduce((s, i) => s + i.unitPriceMinor * i.quantity, 0);
  const sampleComm = calculateOrderCommission({
    subtotalMinor: 5000000, // ₦50,000 illustrative order
    deliveryFeeMinor: 250000,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6]">
            One Account · Multi-Role Access
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
            Unified BCH Dashboards
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Interactive dev preview — real permissions & records enforce PostgreSQL RLS once Supabase is connected.
          </p>
        </div>
        <Link href="/admin" className="rounded-xl border border-[#061A40] px-4 py-2 text-xs font-bold text-[#061A40] hover:bg-slate-100 dark:border-[#F4B400] dark:text-[#F4B400]">
          Open Scoped Admin Console →
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(["Student", "Seller", "Freelancer", "Buyer", "Instructor"] as RoleTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setRole(tab)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              role === tab
                ? "bg-[#0B4FD6] text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0A1E46] dark:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        {role === "Student" && (
          <div>
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Student Dashboard</h2>
            <p className="mt-1 text-xs text-slate-500">Enrolled courses, materials, assignments, exams, grades, attendance, QR certificates & timetable.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_COURSES.filter((c) => enrolledSlugs.includes(c.slug)).map((course) => (
                <Link key={course.slug} href={`/academy/${course.slug}`} className="rounded-xl border border-slate-200 p-4 hover:border-[#0B4FD6] dark:border-slate-700">
                  <p className="text-sm font-bold">{course.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{course.modules.length} modules · Active (Preview)</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {role === "Seller" && (
          <div>
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Seller Dashboard</h2>
            <p className="mt-1 text-xs text-slate-500">Storefront, products, inventory, orders, commission (5% excl. delivery), payouts & verified reviews.</p>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-xs dark:bg-slate-900/60">
              <p className="font-bold">Illustrative Commission Calculator Example (Sample ₦50,000 sale + ₦2,500 delivery)</p>
              <p className="mt-1">Eligible Base (excl. delivery): {formatMinorCurrency(sampleComm.eligibleBaseMinor)}</p>
              <p>BCH Commission (5%): {formatMinorCurrency(sampleComm.commissionMinor)}</p>
              <p className="font-bold text-[#0F7A3A]">Net Seller Payout: {formatMinorCurrency(sampleComm.netSellerPayoutMinor)}</p>
            </div>
          </div>
        )}

        {role === "Freelancer" && (
          <div>
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Freelancer Dashboard</h2>
            <p className="mt-1 text-xs text-slate-500">Portfolio, service packages, incoming briefs, proposals, active milestones & earnings.</p>
            <p className="mt-4 text-sm font-semibold">Open briefs submitted in session: {projectBriefs.length}</p>
          </div>
        )}

        {role === "Buyer" && (
          <div>
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Buyer Dashboard</h2>
            <p className="mt-1 text-xs text-slate-500">Orders, tracking, wishlist, cart, refunds, digital downloads & support tickets.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-slate-500">Cart Subtotal</p><p className="mt-1 text-base font-extrabold">{formatMinorCurrency(cartSubtotal)}</p></div>
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-slate-500">Saved Wishlist Items</p><p className="mt-1 text-base font-extrabold">{wishlist.length}</p></div>
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><p className="text-slate-500">Print Quote Requests</p><p className="mt-1 text-base font-extrabold">{printRequests.length}</p></div>
            </div>
          </div>
        )}

        {role === "Instructor" && (
          <div>
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Instructor Dashboard</h2>
            <p className="mt-1 text-xs text-slate-500">Manage assigned courses, students, lessons, assignments, grading, exams, attendance & announcements.</p>
            <p className="mt-4 text-xs text-slate-600 dark:text-slate-300">Role requires Admin approval (`user_roles.status = &apos;approved&apos;`).</p>
          </div>
        )}
      </div>
    </div>
  );
}
