"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Minus, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { calculateOrderCommission } from "@/lib/payment-adapter";
import { formatMinorCurrency } from "@/lib/supabase";

const SAMPLE_DELIVERY_FEE_MINOR = 250000; // ₦2,500 sample flat delivery fee

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart } = useApp();
  const [coupon, setCoupon] = useState("");
  const [checkoutMsg, setCheckoutMsg] = useState<string | null>(null);

  const subtotalMinor = cart.reduce((sum, item) => sum + item.unitPriceMinor * item.quantity, 0);
  const deliveryFeeMinor = subtotalMinor > 0 ? SAMPLE_DELIVERY_FEE_MINOR : 0;
  const discountMinor = coupon.trim().toUpperCase() === "BCH10" ? Math.floor(subtotalMinor * 0.1) : 0;

  const breakdown = calculateOrderCommission({
    subtotalMinor,
    deliveryFeeMinor,
    discountMinor,
    currencyCode: "NGN",
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/market" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD6] hover:underline">
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-[#061A40] dark:text-white">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0A1E46]">
          <p className="text-sm text-slate-600 dark:text-slate-300">Your cart is currently empty.</p>
          <Link href="/market" className="mt-4 inline-flex rounded-xl bg-[#0B4FD6] px-5 py-2.5 text-sm font-bold text-white">
            Browse Market
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0A1E46]"
              >
                <div>
                  <h2 className="text-sm font-bold text-[#061A40] dark:text-white">{item.title}</h2>
                  <p className="text-xs text-slate-500">Variant: {item.variant}</p>
                  <p className="mt-1 text-sm font-bold text-[#0F7A3A]">
                    {formatMinorCurrency(item.unitPriceMinor, item.currencyCode)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.productId, item.variant, -1)}
                    className="rounded-lg border border-slate-300 p-1.5 dark:border-slate-700"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.productId, item.variant, 1)}
                    className="rounded-lg border border-slate-300 p-1.5 dark:border-slate-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variant)}
                    className="ml-2 rounded-lg p-1.5 text-slate-400 hover:text-[#D91E2A]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <h2 className="text-base font-bold text-[#061A40] dark:text-white">Order Summary</h2>
            <div className="mt-4">
              <label className="text-xs font-semibold text-slate-500">Coupon Code (sample: BCH10)</label>
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="BCH10"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>

            <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatMinorCurrency(breakdown.subtotalMinor)}</dd></div>
              {discountMinor > 0 && (
                <div className="flex justify-between text-[#0F7A3A]"><dt>Coupon (10%)</dt><dd className="font-bold">-{formatMinorCurrency(breakdown.discountMinor)}</dd></div>
              )}
              <div className="flex justify-between"><dt>Delivery (sample flat)</dt><dd className="font-bold">{formatMinorCurrency(breakdown.deliveryFeeMinor)}</dd></div>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-extrabold text-[#061A40] dark:border-slate-800 dark:text-white">
                <dt>Total</dt><dd>{formatMinorCurrency(breakdown.totalChargeMinor)}</dd>
              </div>
            </dl>

            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-[11px] text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
              <p className="font-bold text-[#061A40] dark:text-white">Transparent Seller Ledger Preview</p>
              <p className="mt-1">5% BCH Commission (excl. delivery): {formatMinorCurrency(breakdown.commissionMinor)}</p>
              <p>Net Seller Payout: {formatMinorCurrency(breakdown.netSellerPayoutMinor)}</p>
            </div>

            <button
              type="button"
              onClick={() =>
                setCheckoutMsg(
                  "Checkout is protected by server-side Paystack verification. Add PAYSTACK_SECRET_KEY (test mode) & Supabase credentials in .env.local to complete sandbox payment."
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D91E2A] px-4 py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              <ShieldCheck className="h-4 w-4" />
              Proceed to Paystack (Test Mode)
            </button>
            {checkoutMsg && (
              <p className="mt-3 rounded-lg bg-amber-50 p-2.5 text-[11px] font-medium text-amber-900">
                {checkoutMsg}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
