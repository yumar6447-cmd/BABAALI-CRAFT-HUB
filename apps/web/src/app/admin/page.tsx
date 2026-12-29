"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArchiveRestore,
  BarChart3,
  Briefcase,
  CheckCircle2,
  EyeOff,
  GraduationCap,
  Megaphone,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { PortalAuthGate } from "@/components/PortalAuthGate";
import { ThreeDotMenu } from "@/components/ThreeDotMenu";
import { useApp } from "@/components/AppProvider";
import { formatMinorCurrency } from "@/lib/supabase";
import { SAMPLE_COURSES, SAMPLE_FREELANCERS } from "@/lib/sample-data";

function SuperAdminPortalContent() {
  const router = useRouter();
  const {
    products,
    removeProduct,
    updateProductStock,
    banner,
    updateBanner,
    txns,
    reverseTxn,
    archiveReversedTxns,
    restoreArchivedTxn,
    applications,
    reviewApplication,
    auditEntries,
  } = useApp();

  const [headline, setHeadline] = useState(banner.headline);
  const [description, setDescription] = useState(banner.description);
  const [offerLabel, setOfferLabel] = useState(banner.offerLabel);
  const [reversalReasons, setReversalReasons] = useState<Record<string, string>>({});
  const [rejectReasons, setRejectReasons] = useState<Record<string, string>>({});
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "succeeded" | "reversed">("all");
  const [cmsNotice, setCmsNotice] = useState<string | null>(null);

  const grossSucceededMinor = txns
    .filter((t) => t.status === "succeeded")
    .reduce((sum, t) => sum + t.amountMinor, 0);
  const reversedMinor = txns
    .filter((t) => t.status === "reversed")
    .reduce((sum, t) => sum + t.amountMinor, 0);

  const pendingApps = applications.filter((a) => a.status === "pending");
  const visibleTxns = txns.filter((t) => {
    if (t.removedFromPortal) return false;
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      t.reference.toLowerCase().includes(search.toLowerCase()) ||
      t.kind.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });
  const archivedTxns = txns.filter((t) => t.removedFromPortal);

  const KPI_CARDS = [
    { label: "Total Users", value: "Connect DB", icon: Users },
    { label: "Total Buyers", value: String(applications.filter((a) => a.requestedRole === "buyer").length), icon: ShoppingBag },
    { label: "Total Sellers", value: String(applications.filter((a) => a.requestedRole === "seller").length), icon: Store },
    { label: "Total Students", value: String(applications.filter((a) => a.requestedRole === "student").length), icon: GraduationCap },
    { label: "Total Freelancers", value: String(SAMPLE_FREELANCERS.length), icon: Briefcase },
    { label: "Total Trainers", value: "Connect DB", icon: Users },
    { label: "Total Products", value: String(products.length), icon: Package },
    { label: "Total Courses", value: String(SAMPLE_COURSES.length), icon: GraduationCap },
    { label: "Total Orders", value: String(txns.length), icon: ShoppingBag },
    { label: "Total Revenue", value: formatMinorCurrency(grossSucceededMinor), icon: Wallet },
    { label: "Total Expenses", value: "Connect DB", icon: Wallet },
    { label: "Pending Approvals", value: String(pendingApps.length), icon: CheckCircle2 },
    { label: "Pending Orders", value: "Connect DB", icon: ShoppingBag },
    { label: "Pending Payouts", value: "Connect DB", icon: Wallet },
    { label: "Open Disputes", value: "0", icon: ShieldCheck },
  ];

  const handleBulkArchive = () => {
    const eligible = selectedIds.filter((id) => txns.find((t) => t.id === id)?.status === "reversed");
    if (eligible.length === 0) return;
    archiveReversedTxns(eligible);
    setSelectedIds([]);
  };

  const handleExportCsv = () => {
    const rows = [
      ["Reference", "Type", "AmountMinor", "Status", "CreatedAt"],
      ...txns.map((t) => [t.reference, t.kind, String(t.amountMinor), t.status, t.createdAt]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bch-super-admin-ledger.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <BackButton fallbackHref="/" label="Back to Marketplace" />
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D91E2A]">
            <ShieldCheck className="h-4 w-4" /> Unified Authority · Role: super_admin
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
            BabaAli CraftHub Super Admin Portal
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Complete control over Buyers, Sellers, Students, Freelancers, Trainers, Academy, Market, Print, Finance & Global Settings.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="rounded-xl bg-[#061A40] px-4 py-2 text-xs font-bold text-white hover:bg-blue-950"
        >
          Export Ledger CSV
        </button>
      </div>

      {/* 15 Unified Super Admin KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {KPI_CARDS.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <Icon className="h-4 w-4 text-[#0B4FD6] dark:text-[#F4B400]" />
            <p className="mt-2 text-[11px] font-semibold text-slate-500">{label}</p>
            <p className="mt-0.5 text-lg font-extrabold text-[#061A40] dark:text-white">{value}</p>
          </div>
        ))}
      </div>

      {/* Pending Registration Approvals Queue */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-[#061A40] dark:text-white">
            Registration Approvals Queue ({applications.length})
          </h2>
          <p className="text-[11px] text-slate-500">
            Sellers, Students & Freelancers stay Pending Approval until reviewed here.
          </p>
        </div>
        {applications.length === 0 ? (
          <p className="p-6 text-xs text-slate-500">
            No registration applications submitted in this session yet. Submit one at /register to test approval/rejection.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {applications.map((app) => (
              <div key={app.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <div>
                  <p className="font-bold text-[#061A40] dark:text-white">
                    {app.fullName} — <span className="capitalize text-[#0B4FD6]">{app.requestedRole}</span>{" "}
                    <span className={`ml-1 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                      app.status === "approved" ? "bg-emerald-100 text-[#0F7A3A]" : app.status === "rejected" ? "bg-red-100 text-[#D91E2A]" : "bg-amber-100 text-amber-800"
                    }`}>
                      {app.status}
                    </span>
                  </p>
                  <p className="text-slate-500">{app.email} · {app.phone} · {app.summary}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Reject reason"
                    value={rejectReasons[app.id] ?? ""}
                    onChange={(e) => setRejectReasons((p) => ({ ...p, [app.id]: e.target.value }))}
                    className="w-36 rounded border border-slate-300 px-2 py-1 text-[11px] outline-none dark:border-slate-700 dark:bg-slate-900"
                  />
                  <ThreeDotMenu
                    label={`Actions for ${app.fullName}`}
                    actions={[
                      { label: "Approve Account", onClick: () => reviewApplication(app.id, "approved") },
                      { label: "Reject with Reason", danger: true, onClick: () => reviewApplication(app.id, "rejected", rejectReasons[app.id] || "Needs further verification") },
                      { label: "Suspend Account", danger: true, onClick: () => reviewApplication(app.id, "suspended", "Suspended by Super Admin") },
                    ]}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Complete Seller Product Control with ⋮ Menu */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-[#061A40] dark:text-white">
            Marketplace Product Control (All Sellers)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-bold text-[#061A40] dark:text-white">{p.title}</td>
                  <td className="px-4 py-3 text-slate-500">{p.seller}</td>
                  <td className="px-4 py-3 font-bold text-[#0F7A3A]">{formatMinorCurrency(p.priceMinor, p.currencyCode)}</td>
                  <td className="px-4 py-3">{p.stockQty}</td>
                  <td className="px-4 py-3 text-right">
                    <ThreeDotMenu
                      label={`Product actions for ${p.title}`}
                      actions={[
                        { label: "View Product", onClick: () => router.push(`/market/${p.id}`) },
                        { label: "Add +10 Stock", onClick: () => updateProductStock(p.id, p.stockQty + 10) },
                        { label: "Set Out of Stock", onClick: () => updateProductStock(p.id, 0) },
                        { label: "Remove Product", danger: true, onClick: () => removeProduct(p.id) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Code-Free Homepage Banner CMS */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateBanner({ ...banner, headline, description, offerLabel });
          setCmsNotice("Homepage banner updated live!");
        }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
      >
        <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
          <Megaphone className="h-5 w-5 text-[#F4B400]" /> Global Homepage Banner CMS
        </h2>
        <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
          <div>
            <label className="font-semibold">Campaign Headline</label>
            <input type="text" value={headline} onChange={(e) => setHeadline(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div>
            <label className="font-semibold">Offer / Campaign Label</label>
            <input type="text" value={offerLabel} onChange={(e) => setOfferLabel(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div className="sm:col-span-2">
            <label className="font-semibold">Description</label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button type="submit" className="rounded-xl bg-[#0B4FD6] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700">
            Publish Banner Live
          </button>
          {cmsNotice && <span className="text-xs font-semibold text-[#0F7A3A]">{cmsNotice}</span>}
        </div>
      </form>

      {/* Finance Chart & Immutable Reversals */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
              <BarChart3 className="h-5 w-5 text-[#0B4FD6]" /> Finance Ledger & Reversals
            </h2>
            <p className="text-[11px] text-slate-500">
              Verified Net: <strong>{formatMinorCurrency(grossSucceededMinor)}</strong> · Reversed: <strong>{formatMinorCurrency(reversedMinor)}</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reference..." className="rounded-lg border border-slate-300 px-3 py-1.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} className="rounded-lg border border-slate-300 px-2.5 py-1.5 outline-none dark:border-slate-700 dark:bg-slate-900">
              <option value="all">All</option>
              <option value="succeeded">Succeeded</option>
              <option value="reversed">Reversed</option>
            </select>
            <button type="button" onClick={handleBulkArchive} className="inline-flex items-center gap-1 rounded-lg bg-[#D91E2A] px-3 py-1.5 font-bold text-white hover:bg-red-700">
              <EyeOff className="h-3.5 w-3.5" /> Archive Selected Reversed
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3">Sel</th>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleTxns.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(t.id)}
                      onChange={() => setSelectedIds((p) => (p.includes(t.id) ? p.filter((x) => x !== t.id) : [...p, t.id]))}
                    />
                  </td>
                  <td className="px-4 py-3 font-mono font-bold">{t.reference}</td>
                  <td className="px-4 py-3">{t.kind}</td>
                  <td className="px-4 py-3 font-bold">{formatMinorCurrency(t.amountMinor)}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${t.status === "succeeded" ? "bg-emerald-100 text-[#0F7A3A]" : "bg-red-100 text-[#D91E2A]"}`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {t.status === "succeeded" ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <input
                          type="text"
                          placeholder="Reason (min 5 chars)"
                          value={reversalReasons[t.id] ?? ""}
                          onChange={(e) => setReversalReasons((prev) => ({ ...prev, [t.id]: e.target.value }))}
                          className="w-36 rounded border border-slate-300 px-2 py-1 text-[11px] outline-none dark:border-slate-700 dark:bg-slate-900"
                        />
                        <button type="button" onClick={() => reverseTxn(t.id, reversalReasons[t.id] ?? "")} className="inline-flex items-center gap-1 rounded bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#D91E2A]">
                          <RotateCcw className="h-3 w-3" /> Reverse
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-500">Reversed: {t.reversalReason}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Integrated Super Admin Archive */}
      <section className="rounded-2xl border-2 border-[#F4B400] bg-amber-50/50 p-6 shadow-sm dark:bg-amber-950/20">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-[#061A40] dark:text-[#F4B400]">
          <ArchiveRestore className="h-5 w-5" /> Protected Super Admin Archive ({archivedTxns.length})
        </h2>
        <p className="mt-1 text-xs text-slate-600 dark:text-amber-100">
          Accessible strictly to `super_admin`. Restoring display records never creates duplicate payments or balances.
        </p>
        {archivedTxns.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">No reversed display records archived yet.</p>
        ) : (
          <div className="mt-4 space-y-2 text-xs">
            {archivedTxns.map((t) => (
              <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-white px-4 py-3 dark:border-amber-800 dark:bg-[#0A1E46]">
                <div>
                  <p className="font-mono font-bold">{t.reference} — {formatMinorCurrency(t.amountMinor)}</p>
                  <p className="text-slate-500">Reason: {t.reversalReason}</p>
                </div>
                <button type="button" onClick={() => restoreArchivedTxn(t.id)} className="rounded-lg bg-[#0F7A3A] px-3 py-1.5 font-bold text-white hover:bg-emerald-800">
                  Restore Display Record
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Immutable Audit Log */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <h2 className="text-base font-bold text-[#061A40] dark:text-white">Immutable Administrative Audit Log</h2>
        <ul className="mt-3 max-h-48 space-y-1.5 overflow-y-auto text-xs">
          {auditEntries.map((a) => (
            <li key={a.id} className="flex flex-wrap justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
              <span><strong className="font-mono text-[#0B4FD6] dark:text-[#F4B400]">{a.action}</strong> on {a.target} by <em>{a.actor}</em> {a.reason ? `(${a.reason})` : ""}</span>
              <span className="text-slate-400">{a.timestamp}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function SuperAdminPortalPage() {
  return (
    <PortalAuthGate
      portalName="BabaAli CraftHub Super Admin Portal"
      allowedRoles={["super_admin"]}
    >
      <SuperAdminPortalContent />
    </PortalAuthGate>
  );
}
