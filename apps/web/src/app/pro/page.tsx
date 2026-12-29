"use client";

import Link from "next/link";
import { useState } from "react";
import { Briefcase, CheckCircle2, Clock } from "lucide-react";
import { PRO_SERVICES, SAMPLE_FREELANCERS } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { useApp } from "@/components/AppProvider";

export default function ProPage() {
  const { projectBriefs, addProjectBrief } = useApp();
  const [serviceFilter, setServiceFilter] = useState("All");
  const [title, setTitle] = useState("");
  const [service, setService] = useState(PRO_SERVICES[0]);
  const [budgetNaira, setBudgetNaira] = useState("50000");
  const [brief, setBrief] = useState("");

  const filtered = SAMPLE_FREELANCERS.filter(
    (f) => serviceFilter === "All" || f.service === serviceFilter
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !brief.trim()) return;
    addProjectBrief({
      title: title.trim(),
      service,
      budgetMinor: Math.max(0, Math.round(Number(budgetNaira || 0) * 100)),
      brief: brief.trim(),
    });
    setTitle("");
    setBrief("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#D91E2A]">
        Division 4.3 · CraftHub Pro
      </span>
      <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
        Hire Verified Creative Professionals
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
        Submit project briefs, receive proposals, agree on milestones, review deliverables, and approve work with payment-provider-supported protection.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#061A40] dark:text-white">Featured Professionals (Sample)</h2>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="All">All Services</option>
              {PRO_SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {filtered.map((pro) => (
              <Link key={pro.id} href={`/pro/${pro.id}`} className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#D91E2A] dark:border-slate-800 dark:bg-[#0A1E46]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0B4FD6] dark:bg-blue-950 dark:text-blue-300">
                    <Briefcase className="h-3 w-3" /> {pro.service}
                  </span>
                  <span className="text-[10px] font-semibold text-[#0F7A3A] dark:text-emerald-400">
                    {pro.verifiedLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#061A40] dark:text-white">{pro.name}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{pro.headline}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="font-extrabold text-[#0F7A3A] dark:text-emerald-400">
                    From {formatMinorCurrency(pro.basePriceMinor)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3 w-3" /> {pro.deliveryDays} days
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {projectBriefs.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-bold text-[#061A40] dark:text-white">Your Submitted Briefs (Dev Preview)</h3>
              <div className="mt-3 space-y-3">
                {projectBriefs.map((pb) => (
                  <div key={pb.id} className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs dark:border-emerald-900 dark:bg-emerald-950/30">
                    <div>
                      <p className="font-bold text-[#061A40] dark:text-white">{pb.title} ({pb.id})</p>
                      <p className="text-slate-600 dark:text-slate-300">{pb.service} · Budget: {formatMinorCurrency(pb.budgetMinor)}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F7A3A]">
                      <CheckCircle2 className="h-4 w-4" /> Open for Proposals
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
        >
          <h2 className="text-base font-bold text-[#061A40] dark:text-white">Submit a Project Request</h2>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Project Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Brand Logo & Paper Bag Design"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="font-semibold">Service Category</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              >
                {PRO_SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold">Estimated Budget (NGN)</label>
              <input
                type="number"
                min={0}
                value={budgetNaira}
                onChange={(e) => setBudgetNaira(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="font-semibold">Requirements & Brief</label>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Describe deliverables, timeline, and reference style..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#D91E2A] px-4 py-2.5 text-sm font-bold text-white hover:bg-red-700"
            >
              Post Project Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
