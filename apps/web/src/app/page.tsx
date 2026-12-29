"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SAMPLE_COURSES } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";

const DIVISIONS = [
  {
    href: "/academy",
    name: "CraftHub Academy",
    accent: "bg-[#0B4FD6]",
    icon: GraduationCap,
    summary: "10 initial trade & design courses, live/recorded lessons, exams, grading & QR-verifiable certificates.",
  },
  {
    href: "/market",
    name: "CraftHub Market",
    accent: "bg-[#0F7A3A]",
    icon: ShoppingBag,
    summary: "Multi-vendor marketplace with seller storefronts, variants, verified reviews, digital downloads & tracking.",
  },
  {
    href: "/pro",
    name: "CraftHub Pro",
    accent: "bg-[#D91E2A]",
    icon: Briefcase,
    summary: "Hire verified creative professionals with portfolios, service packages, proposals & milestone approvals.",
  },
  {
    href: "/print",
    name: "CraftHub Print",
    accent: "bg-[#061A40]",
    icon: Printer,
    summary: "14-state custom printing & manufacturing workflow from artwork upload and quotation to proof & delivery.",
  },
  {
    href: "/community",
    name: "CraftHub Community",
    accent: "bg-[#F4B400] text-[#061A40]",
    icon: Users,
    summary: "Global creator feeds, showcases, Q&A, challenges, events, achievements & minor-safe moderation.",
  },
];

export default function HomePage() {
  const { t } = useApp();

  return (
    <div>
      {/* Hero */}
      <section className="bch-gradient-hero text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B400]/40 bg-[#F4B400]/15 px-3.5 py-1 text-xs font-semibold text-[#F4B400]">
              <Award className="h-3.5 w-3.5" />
              {t.hero.badge}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-3 text-lg font-bold tracking-wide text-[#F4B400] sm:text-xl">
              {t.hero.tagline}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100">
              {t.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/academy"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D91E2A] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-red-700"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/market"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative rounded-3xl border border-[#F4B400]/40 bg-white/95 p-4 shadow-2xl">
              <img
                src="/branding/bch-logo-full.jpg"
                alt="BabaAli CraftHub — Official BCH Brand Mark"
                className="h-72 w-72 rounded-2xl object-contain sm:h-80 sm:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Five Business Divisions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-[#061A40] dark:text-white">
            {t.divisions.heading}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {t.divisions.subheading}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map(({ href, name, accent, icon: Icon, summary }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0B4FD6] hover:shadow-md dark:border-slate-800 dark:bg-[#0A1E46]"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-white ${accent}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#061A40] dark:text-white">
                {name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B4FD6] group-hover:gap-2 dark:text-[#F4B400]">
                {t.divisions.explore}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Initial Academy Courses Preview */}
      <section className="bg-[#F5F7FC] py-16 dark:bg-[#071533]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6] dark:text-[#F4B400]">
                CraftHub Academy · Initial Curriculum
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
                10 Practical Creative & Production Courses
              </h2>
            </div>
            <Link
              href="/academy"
              className="text-sm font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]"
            >
              View all courses →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SAMPLE_COURSES.map((course) => (
              <div
                key={course.slug}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#0B4FD6] dark:bg-blue-950 dark:text-blue-300">
                      {course.level}
                    </span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-800">
                      Sample
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#061A40] dark:text-white">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {course.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold dark:border-slate-800">
                  <span className="text-[#0F7A3A] dark:text-emerald-400">
                    {formatMinorCurrency(course.priceMinor, course.currencyCode)}
                  </span>
                  <span className="text-slate-500">{course.durationHours}h</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Verification Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F7A3A] dark:text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
                Global Trust, Verification & Safe Transactions
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-[#061A40] dark:text-white">
                Built on Evidence-Based Verification & Immutable Ledger Accounting
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Separate verification badges for Email, Phone, Identity, Business, Seller, Instructor, Professional Certificates, and Verified Purchases — backed by server-verified Paystack webhooks (5% marketplace commission excl. delivery, configurable by Admin).
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
              {["PostgreSQL RLS", "HMAC-SHA512 Webhooks", "Minor-Unit Ledger", "EN / HA / AR (RTL)"].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-900/60">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A3A] dark:text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
