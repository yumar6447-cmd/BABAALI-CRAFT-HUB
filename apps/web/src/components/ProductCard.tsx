"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Package, Plus, Sparkles } from "lucide-react";
import { SampleProduct } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { useApp } from "./AppProvider";

interface ProductCardProps {
  product: SampleProduct;
  compact?: boolean;
}

const ACCENT_TINTS = [
  "from-blue-50 to-indigo-100 text-[#0B4FD6]",
  "from-emerald-50 to-teal-100 text-[#0F7A3A]",
  "from-amber-50 to-yellow-100 text-amber-700",
  "from-rose-50 to-red-100 text-[#D91E2A]",
];

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [justAdded, setJustAdded] = useState(false);
  const saved = wishlist.includes(product.id);
  const tintIndex = product.id.charCodeAt(product.id.length - 1) % ACCENT_TINTS.length;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      title: product.title,
      variant: product.variants[0],
      unitPriceMinor: product.priceMinor,
      currencyCode: product.currencyCode,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      className={`group relative flex shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#0A1E46] ${
        compact ? "w-44 sm:w-48" : "w-full"
      }`}
    >
      {/* Visual thumbnail link → Product Details */}
      <Link
        href={`/market/${product.id}`}
        className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${ACCENT_TINTS[tintIndex]} dark:from-slate-800 dark:to-slate-900`}
      >
        {product.isDigital ? (
          <Sparkles className="h-10 w-10 opacity-80 transition group-hover:scale-105" />
        ) : (
          <Package className="h-10 w-10 opacity-80 transition group-hover:scale-105" />
        )}

        <span className="absolute left-2 top-2 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-700 shadow-sm dark:bg-slate-900/90 dark:text-slate-200">
          {product.isDigital ? "Digital" : "Sample"}
        </span>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute bottom-2 left-2 rounded-full bg-white/90 p-1.5 text-slate-500 shadow-sm transition hover:scale-105 hover:text-[#D91E2A] dark:bg-slate-900/90"
        >
          <Heart className={`h-3.5 w-3.5 ${saved ? "fill-[#D91E2A] text-[#D91E2A]" : ""}`} />
        </button>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.title} to cart`}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-white shadow-md transition hover:scale-105 ${
            justAdded ? "bg-[#0F7A3A]" : "bg-[#061A40] hover:bg-[#0B4FD6]"
          }`}
        >
          {justAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </Link>

      {/* Info area link → Product Details */}
      <Link href={`/market/${product.id}`} className="flex flex-1 flex-col justify-between p-3">
        <div>
          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            {product.category}
          </p>
          <h3 className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-[#061A40] group-hover:text-[#0B4FD6] dark:text-white dark:group-hover:text-[#F4B400]">
            {product.title}
          </h3>
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-1">
          <span className="text-sm font-extrabold text-[#0F7A3A] dark:text-emerald-400">
            {formatMinorCurrency(product.priceMinor, product.currencyCode)}
          </span>
          <span className="text-[10px] font-medium text-slate-400">
            {product.stockQty > 0 ? `${product.stockQty} left` : "Out"}
          </span>
        </div>
      </Link>
    </article>
  );
}
