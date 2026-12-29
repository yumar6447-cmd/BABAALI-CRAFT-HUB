"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, CheckCircle2, Clock } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { SAMPLE_FREELANCERS } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";

export default function ProDetailPage({ params }: { params: { id: string } }) {
  const pro = SAMPLE_FREELANCERS.find((f) => f.id === params.id);
  if (!pro) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/pro" label="Back to CraftHub Pro" />

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#D91E2A]">
            <Briefcase className="h-3.5 w-3.5" /> {pro.service}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F7A3A]">
            <CheckCircle2 className="h-4 w-4" /> {pro.verifiedLabel}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-[#061A40] dark:text-white">{pro.name}</h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{pro.headline}</p>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-900/60">
          <div>
            <p className="text-xs text-slate-500">Starting Price</p>
            <p className="text-xl font-extrabold text-[#0F7A3A] dark:text-emerald-400">
              {formatMinorCurrency(pro.basePriceMinor)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Typical Delivery</p>
            <p className="inline-flex items-center gap-1 text-xl font-extrabold text-[#061A40] dark:text-white">
              <Clock className="h-4 w-4" /> {pro.deliveryDays} days
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/pro" className="rounded-xl bg-[#D91E2A] px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700">
            Submit Project Request
          </Link>
          <Link href="/messages" className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#061A40] hover:bg-slate-50 dark:border-slate-700 dark:text-white">
            Send Message
          </Link>
        </div>
      </div>
    </div>
  );
}
