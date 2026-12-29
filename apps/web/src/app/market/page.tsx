"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, Search, ShoppingCart } from "lucide-react";
import { MARKET_CATEGORIES } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { useApp } from "@/components/AppProvider";

function MarketContent() {
  const searchParams = useSearchParams();
  const { addToCart, wishlist, toggleWishlist, cart, products } = useApp();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [selectedCat, setSelectedCat] = useState(searchParams.get("category") ?? "All");
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    const q = searchParams.get("q");
    const cat = searchParams.get("category");
    if (q !== null) setQuery(q);
    if (cat !== null) setSelectedCat(cat);
  }, [searchParams]);

  const filtered = products.filter((p) => {
    const matchesCat = selectedCat === "All" || p.category === selectedCat;
    const matchesQuery =
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A3A]">
            Division 4.2 · CraftHub Market
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
            Multi-Vendor Creative Marketplace
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Approved seller storefronts, variations, digital downloads, wishlist, cart, and transparent 5% marketplace commission (excluding delivery).
          </p>
        </div>
        <Link
          href="/market/cart"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B4FD6] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
        >
          <ShoppingCart className="h-4 w-4" />
          Cart ({cartCount})
        </Link>
      </div>

      {/* Search & Category Filter */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, paper bags, awards, templates..."
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-4 text-sm outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
          />
        </div>
        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="All">All Categories ({MARKET_CATEGORIES.length})</option>
          {MARKET_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => {
          const saved = wishlist.includes(product.id);
          return (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0F7A3A] dark:bg-emerald-950 dark:text-emerald-300">
                    {product.isDigital ? "Digital Download" : product.category}
                  </span>
                  <button
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product.id)}
                    className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Heart className={`h-4 w-4 ${saved ? "fill-[#D91E2A] text-[#D91E2A]" : ""}`} />
                  </button>
                </div>
                <h2 className="mt-3 text-base font-bold text-[#061A40] dark:text-white">
                  {product.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Seller: {product.seller} · Stock: {product.stockQty}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                  Variants: {product.variants.join(" · ")}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-lg font-extrabold text-[#0F7A3A] dark:text-emerald-400">
                  {formatMinorCurrency(product.priceMinor, product.currencyCode)}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      productId: product.id,
                      title: product.title,
                      variant: product.variants[0],
                      unitPriceMinor: product.priceMinor,
                      currencyCode: product.currencyCode,
                    })
                  }
                  className="rounded-lg bg-[#D91E2A] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-red-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-slate-500">
          No sample products match your filter. Try clearing your search.
        </p>
      )}
    </div>
  );
}

export default function MarketPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading market...</div>}>
      <MarketContent />
    </Suspense>
  );
}
