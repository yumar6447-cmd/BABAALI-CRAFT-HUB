"use client";

import { CheckCircle2, Store } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { ProductCard } from "@/components/ProductCard";
import { useApp } from "@/components/AppProvider";

export default function SellerStorefrontPage({ params }: { params: { slug: string } }) {
  const { products } = useApp();
  const displayName = params.slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const storeProducts = products.filter(
    (p) => p.seller.toLowerCase().replace(/[^a-z0-9]+/g, "-") === params.slug
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/market" label="Back to Market" />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0B4FD6] dark:bg-blue-950 dark:text-[#F4B400]">
            <Store className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#061A40] dark:text-white">{displayName}</h1>
            <p className="inline-flex items-center gap-1 text-xs font-bold text-[#0F7A3A] dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Public Seller Storefront (Sample Preview)
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          {storeProducts.length} products listed
        </span>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {storeProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {storeProducts.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
          No published products found for this storefront yet.
        </p>
      )}
    </div>
  );
}
