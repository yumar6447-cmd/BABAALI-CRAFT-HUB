"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Printer,
  ShieldCheck,
  Store,
} from "lucide-react";
import { CategoryBar } from "@/components/CategoryBar";
import { ProductCard } from "@/components/ProductCard";
import {
  SAMPLE_COURSES,
  SAMPLE_FREELANCERS,
} from "@/lib/sample-data";
import { useApp } from "@/components/AppProvider";
import { formatMinorCurrency } from "@/lib/supabase";

const FEATURED_SELLERS = [
  { name: "Sample Print Studio", specialty: "Paper Bags & Jotters", badge: "Seller Verified (Sample)" },
  { name: "Sample Craft Works", specialty: "Awards, Medals & Keyholders", badge: "Seller Verified (Sample)" },
  { name: "Sample Frame House", specialty: "Gallery & Award Frames", badge: "Business Verified (Sample)" },
  { name: "Sample Design Lab", specialty: "Digital Templates & Brand Kits", badge: "Identity Verified (Sample)" },
];

export default function HomePage() {
  const { products, banner } = useApp();
  const digitalProducts = products.filter((p) => p.isDigital);
  const physicalProducts = products.filter((p) => !p.isDigital);

  return (
    <div className="pb-12">
      {/* Horizontal Category Navigation Bar under the Header */}
      <CategoryBar />

      <div className="mx-auto max-w-7xl space-y-6 px-3 pt-4 sm:px-6 lg:px-8">
        {/* Promotional Hero Banner */}
        <section className="bch-gradient-hero overflow-hidden rounded-2xl text-white shadow-md">
          <div className="grid items-center gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B400]/40 bg-[#F4B400]/15 px-3 py-1 text-[11px] font-bold text-[#F4B400]">
                <Award className="h-3.5 w-3.5" />
                {banner.offerLabel}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {banner.headline}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                {banner.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={banner.ctaUrl}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D91E2A] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-red-700"
                >
                  {banner.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/academy"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Browse Academy
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F4B400] px-5 py-2.5 text-sm font-bold text-[#061A40] transition hover:bg-yellow-400"
                >
                  Open Dashboards
                </Link>
              </div>
            </div>
            <div className="hidden justify-end lg:flex">
              <div className="rounded-2xl border border-[#F4B400]/40 bg-white p-3 shadow-xl">
                <img
                  src="/branding/bch-logo-full.jpg"
                  alt="BabaAli CraftHub official logo"
                  className="h-48 w-48 rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bold Coloured Featured Deals Band (Jumia-inspired structure, BCH Growth Green) */}
        <section className="overflow-hidden rounded-2xl bg-[#0F7A3A] p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="text-white">
              <h2 className="text-lg font-extrabold sm:text-xl">Featured Deals</h2>
              <p className="text-xs text-emerald-100">
                Sample marketplace items · Transparent pricing (no fabricated discounts)
              </p>
            </div>
            <Link
              href="/market"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#0F7A3A] shadow-sm transition hover:bg-emerald-50"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {products.map((p) => (
              <ProductCard key={`feat-${p.id}`} product={p} compact />
            ))}
          </div>
        </section>

        {/* Trending Products */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#061A40] dark:text-white">Trending Products</h2>
              <p className="text-xs text-slate-500">Popular creative goods across CraftHub Market</p>
            </div>
            <Link href="/market" className="inline-flex items-center gap-1 text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {[...products].reverse().map((p) => (
              <ProductCard key={`trend-${p.id}`} product={p} compact />
            ))}
          </div>
        </section>

        {/* Hot Deals Right Now (soft blue-tinted BCH band) */}
        <section className="rounded-2xl border border-blue-200/70 bg-blue-50/70 p-4 shadow-sm sm:p-5 dark:border-blue-900/60 dark:bg-[#0B2354]/60">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#0B4FD6] dark:text-[#F4B400]">Hot Deals Right Now</h2>
              <p className="text-xs text-slate-600 dark:text-blue-200">Verified seller storefronts · 5% BCH commission excl. delivery</p>
            </div>
            <Link
              href="/market"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0B4FD6] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-blue-700"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {physicalProducts.map((p) => (
              <ProductCard key={`hot-${p.id}`} product={p} compact />
            ))}
          </div>
        </section>

        {/* Best-Selling & New Arrivals (2-column split on desktop) */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#061A40] dark:text-white">Best-Selling Products</h2>
              <Link href="/market" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">See All →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {products.slice(0, 3).map((p) => (
                <ProductCard key={`best-${p.id}`} product={p} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#061A40] dark:text-white">New Arrivals</h2>
              <Link href="/market" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">See All →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {products.slice(3, 6).map((p) => (
                <ProductCard key={`new-${p.id}`} product={p} />
              ))}
            </div>
          </section>
        </div>

        {/* Featured Sellers */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#061A40] dark:text-white">Featured Sellers</h2>
              <p className="text-xs text-slate-500">Approved storefronts on BabaAli CraftHub (Sample preview)</p>
            </div>
            <Link href="/market" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">See All →</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SELLERS.map((s) => {
              const slug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              return (
                <Link key={s.name} href={`/sellers/${slug}`} className="rounded-xl border border-slate-200 p-4 transition hover:border-[#0B4FD6] hover:shadow-sm dark:border-slate-700">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0B4FD6] dark:bg-blue-950 dark:text-[#F4B400]">
                    <Store className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#061A40] dark:text-white">{s.name}</h3>
                  <p className="text-xs text-slate-500">{s.specialty}</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-[#0F7A3A] dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> {s.badge}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recommended Products */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-[#061A40] dark:text-white">Recommended Products</h2>
            <Link href="/market" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">See All →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {products.map((p) => (
              <ProductCard key={`rec-${p.id}`} product={p} />
            ))}
          </div>
        </section>

        {/* Creative Services (CraftHub Pro) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-[#0A1E46]">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#061A40] dark:text-white">Creative Services (CraftHub Pro)</h2>
              <p className="text-xs text-slate-500">Hire vetted professionals for branding, printing, packaging & web</p>
            </div>
            <Link href="/pro" className="text-xs font-bold text-[#D91E2A] hover:underline">See All →</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SAMPLE_FREELANCERS.map((pro) => (
              <Link key={pro.id} href={`/pro/${pro.id}`} className="rounded-xl border border-slate-200 p-4 transition hover:border-[#D91E2A] hover:shadow-sm dark:border-slate-700">
                <span className="inline-flex items-center gap-1 rounded bg-red-50 px-2 py-0.5 text-[10px] font-bold text-[#D91E2A] dark:bg-red-950/50 dark:text-red-300">
                  <Briefcase className="h-3 w-3" /> {pro.service}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-[#061A40] dark:text-white">{pro.name}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{pro.headline}</p>
                <div className="mt-3 flex items-center justify-between text-xs font-bold">
                  <span className="text-[#0F7A3A] dark:text-emerald-400">From {formatMinorCurrency(pro.basePriceMinor)}</span>
                  <span className="inline-flex items-center gap-1 text-slate-400"><Clock className="h-3 w-3" /> {pro.deliveryDays}d</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Courses (CraftHub Academy) */}
        <section className="rounded-2xl bg-[#061A40] p-4 text-white shadow-sm sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold">Popular Courses (CraftHub Academy)</h2>
              <p className="text-xs text-blue-200">10 initial skill-building programs with QR-verifiable certificates</p>
            </div>
            <Link href="/academy" className="inline-flex items-center gap-1 rounded-full bg-[#F4B400] px-4 py-1.5 text-xs font-bold text-[#061A40] hover:bg-yellow-400">
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {SAMPLE_COURSES.map((course) => (
              <Link
                key={course.slug}
                href={`/academy/${course.slug}`}
                className="flex w-52 shrink-0 flex-col justify-between rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur transition hover:bg-white/15"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <GraduationCap className="h-5 w-5 text-[#F4B400]" />
                    <span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-200">Sample</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-white">{course.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-blue-100">{course.summary}</p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-bold">
                  <span className="text-[#F4B400]">{formatMinorCurrency(course.priceMinor, course.currencyCode)}</span>
                  <span className="text-blue-200">{course.durationHours}h</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Custom Printing & Digital Downloads Split */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#0B4FD6] dark:bg-blue-950 dark:text-blue-300">
                <Printer className="h-3.5 w-3.5" /> CraftHub Print
              </span>
              <h2 className="mt-3 text-xl font-extrabold text-[#061A40] dark:text-white">
                Custom Printing & Bulk Manufacturing
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Upload artwork, request quotations for paper bags, boxes, awards, medals, jotters, and screen printing — then track all 14 production states through delivery.
              </p>
            </div>
            <Link
              href="/print"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-[#0B4FD6] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Request Printing <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#061A40] dark:text-white">Digital Downloads</h2>
              <Link href="/market" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">See All →</Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {digitalProducts.map((p) => (
                <ProductCard key={`dig-${p.id}`} product={p} />
              ))}
              <div className="flex flex-col justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs dark:border-slate-700 dark:bg-slate-900/50">
                <ShieldCheck className="h-6 w-6 text-[#0F7A3A]" />
                <p className="mt-2 font-bold text-[#061A40] dark:text-white">Protected Signed Downloads</p>
                <p className="mt-1 text-slate-500">Served from private Supabase Storage buckets only after verified payment.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
