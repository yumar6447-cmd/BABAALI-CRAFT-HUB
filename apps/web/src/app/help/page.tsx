import Link from "next/link";
import { HelpCircle, ShieldCheck } from "lucide-react";
import { BackButton } from "@/components/BackButton";

const FAQS = [
  { q: "How do I verify a BabaAli CraftHub certificate?", a: "Open the QR Certificate Verification page (/verify) and enter the unique code printed below the QR code." },
  { q: "What is the marketplace commission for sellers?", a: "The initial BCH commission is 5% on eligible third-party product sales, excluding delivery fees, calculated on the server." },
  { q: "How are payments verified?", a: "Payments are verified strictly server-side via signed Paystack webhooks (HMAC-SHA512) and provider verification API calls — never from client success screens." },
  { q: "How do I request custom printing?", a: "Go to CraftHub Print (/print), choose specifications, upload artwork, and track all 14 production states through delivery." },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/" label="Back" />
      <h1 className="mt-4 flex items-center gap-2 text-2xl font-extrabold text-[#061A40] dark:text-white">
        <HelpCircle className="h-6 w-6 text-[#0F7A3A]" /> Help Centre & FAQs
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Support resources, policies, and quick links for students, buyers, sellers, and freelancers.
      </p>

      <div className="mt-6 space-y-3">
        {FAQS.map((f) => (
          <div key={f.q} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <h2 className="text-sm font-bold text-[#061A40] dark:text-white">{f.q}</h2>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{f.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/verify" className="inline-flex items-center gap-2 rounded-xl bg-[#0F7A3A] px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800">
          <ShieldCheck className="h-4 w-4" /> Verify a Certificate
        </Link>
        <Link href="/messages" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-[#061A40] hover:bg-slate-50 dark:border-slate-700 dark:text-white">
          Contact Support Messages
        </Link>
      </div>
    </div>
  );
}
