"use client";

import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Heart, Package, ShoppingCart, Sparkles, Store } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { useApp } from "@/components/AppProvider";
import { formatMinorCurrency } from "@/lib/supabase";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { products, addToCart, wishlist, toggleWishlist } = useApp();
  const product = products.find((p) => p.id === params.id);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0] ?? "Standard");
  const [added, setAdded] = useState(false);

  if (!product) notFound();

  const saved = wishlist.includes(product.id);
  const sellerSlug = product.seller.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      variant: selectedVariant,
      unitPriceMinor: product.priceMinor,
      currencyCode: product.currencyCode,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      title: product.title,
      variant: selectedVariant,
      unitPriceMinor: product.priceMinor,
      currencyCode: product.currencyCode,
    });
    router.push("/market/cart");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/market" label="Back to Market" />

      <div className="mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex h-72 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 text-[#0B4FD6] dark:from-slate-800 dark:to-slate-900 dark:text-[#F4B400]">
          {product.isDigital ? <Sparkles className="h-20 w-20" /> : <Package className="h-20 w-20" />}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-[#0F7A3A]">
              {product.isDigital ? "Digital Download" : product.category}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] dark:text-white">
              {product.title}
            </h1>
            <Link
              href={`/sellers/${sellerSlug}`}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]"
            >
              <Store className="h-3.5 w-3.5" /> Visit {product.seller} →
            </Link>

            <p className="mt-4 text-3xl font-extrabold text-[#0F7A3A] dark:text-emerald-400">
              {formatMinorCurrency(product.priceMinor, product.currencyCode)}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Available Stock: <span className="font-bold">{product.stockQty}</span> · Transparent sample listing
            </p>

            <div className="mt-5">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Select Variant</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      selectedVariant === v
                        ? "border-[#0B4FD6] bg-blue-50 text-[#0B4FD6] dark:bg-blue-950 dark:text-blue-200"
                        : "border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B4FD6] px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
              {added ? "Added!" : "Add to Cart"}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-[#D91E2A] px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="rounded-xl border border-slate-300 p-3 text-slate-600 hover:text-[#D91E2A] dark:border-slate-700"
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-[#D91E2A] text-[#D91E2A]" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
