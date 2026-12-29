import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Scoped Admin Console",
  robots: { index: false, follow: false },
};

const ADMIN_MODULES = [
  { name: "Users, Roles & Permissions", scope: "roles.manage", desc: "Approve Seller, Instructor, Freelancer & Printing Partner requests; suspend/restore." },
  { name: "KYC & Identity Verification", scope: "kyc.read", desc: "Strictly scoped private verification evidence review (hidden from general admins)." },
  { name: "Academy & Certificates", scope: "admin", desc: "Unlimited course CRUD, instructor assignment, exams, certificate issuance & revocation." },
  { name: "Market, Categories & Orders", scope: "admin", desc: "Storefront approvals, category tree, flash sales, coupons, refunds & shipments." },
  { name: "Print, Suppliers & Materials", scope: "admin", desc: "Quotations, proofs, production schedules, expenses & partner assignments." },
  { name: "Finance, Ledger & Payouts", scope: "finance.read / write", desc: "Paystack reconciliation, 5% commission settings, payouts & immutable double-entry ledger." },
  { name: "Community Moderation & Ads", scope: "moderator / admin", desc: "Reports queue, copyright flags, sponsored ad placement/duration approvals." },
  { name: "Countries, Currencies & Exports", scope: "super_admin", desc: "Enable/disable country payments, EN/HA/AR locales, taxes, Excel/PDF reports & audit logs." },
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D91E2A]">
            <ShieldCheck className="h-4 w-4" />
            Protected Administration · 2FA Required in Production
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
            BCH Scoped Admin Console
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Access to each module is enforced server-side via PostgreSQL permissions (`public.has_permission`). Unauthorized admins cannot view KYC or financial ledger data.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ADMIN_MODULES.map((m) => (
          <div key={m.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0B4FD6] dark:bg-slate-800 dark:text-[#F4B400]">
              {m.scope}
            </span>
            <h2 className="mt-3 text-sm font-bold text-[#061A40] dark:text-white">{m.name}</h2>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
