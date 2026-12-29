"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, CreditCard, Package, PlusCircle, Store, Wallet } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { PortalAuthGate } from "@/components/PortalAuthGate";
import { useApp } from "@/components/AppProvider";
import { MARKET_CATEGORIES } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { calculateOrderCommission } from "@/lib/payment-adapter";

function SellerPortalContent() {
  const { products, addProduct } = useApp();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(MARKET_CATEGORIES[0]);
  const [priceNaira, setPriceNaira] = useState("15000");
  const [stockQty, setStockQty] = useState("20");
  const [variants, setVariants] = useState("Standard, Premium");
  const [isDigital, setIsDigital] = useState(false);

  // Payment settings (encrypted server-side once Supabase is connected)
  const [bankHolder, setBankHolder] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [bankSaved, setBankSaved] = useState(false);

  const totalStock = products.reduce((s, p) => s + p.stockQty, 0);
  const lowStockCount = products.filter((p) => p.stockQty > 0 && p.stockQty <= 20).length;
  const sampleComm = calculateOrderCommission({ subtotalMinor: 5000000, deliveryFeeMinor: 250000 });

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addProduct({
      title: title.trim(),
      category,
      seller: "My BCH Store (Preview)",
      priceMinor: Math.max(0, Math.round(Number(priceNaira || 0) * 100)),
      currencyCode: "NGN",
      isDigital,
      stockQty: Math.max(0, Math.round(Number(stockQty || 0))),
      variants: variants.split(",").map((v) => v.trim()).filter(Boolean),
    });
    setTitle("");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <BackButton fallbackHref="/" label="Back to Marketplace" />
          <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
            Seller Portal
          </h1>
          <p className="text-xs text-slate-500">
            Manage products, inventory, orders, bank payment details, and payouts (5% commission excl. delivery).
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#0F7A3A]">
          <Store className="h-4 w-4" /> Storefront Ready
        </span>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Products", value: String(products.length), icon: Package },
          { label: "Total Stock Units", value: String(totalStock), icon: CheckCircle2 },
          { label: "Low-Stock Alerts", value: String(lowStockCount), icon: AlertTriangle },
          { label: "Available Payout", value: "Connect DB", icon: Wallet },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <Icon className="h-5 w-5 text-[#0B4FD6] dark:text-[#F4B400]" />
            <p className="mt-2 text-xs text-slate-500">{label}</p>
            <p className="text-xl font-extrabold text-[#061A40] dark:text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Add Product Form */}
        <form onSubmit={handleAddProduct} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <PlusCircle className="h-5 w-5 text-[#D91E2A]" /> Add New Product
          </h2>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Product Name</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Custom Branded Tote Bag (Pack of 10)" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900">
                  {MARKET_CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>
              <div>
                <label className="font-semibold">Selling Price (NGN)</label>
                <input type="number" min={0} value={priceNaira} onChange={(e) => setPriceNaira(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold">Available Stock</label>
                <input type="number" min={0} value={stockQty} onChange={(e) => setStockQty(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Variations (comma-separated)</label>
                <input type="text" value={variants} onChange={(e) => setVariants(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </div>
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" checked={isDigital} onChange={(e) => setIsDigital(e.target.checked)} />
              Digital download product
            </label>
            <button type="submit" className="w-full rounded-xl bg-[#0B4FD6] py-2.5 text-sm font-bold text-white hover:bg-blue-700">
              Publish to Marketplace Preview
            </button>
          </div>
        </form>

        {/* Seller Payment Settings */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setBankSaved(true);
          }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <CreditCard className="h-5 w-5 text-[#0F7A3A]" /> Payment & Payout Account Details
          </h2>
          <p className="mt-1 text-[11px] text-slate-500">
            Stored encrypted in `seller_payment_accounts` — never visible to other sellers.
          </p>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Account Holder Name</label>
              <input type="text" required value={bankHolder} onChange={(e) => setBankHolder(e.target.value)} placeholder="Legal account name" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold">Bank Name</label>
                <input type="text" required value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="e.g. GTBank / Access" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Account Number</label>
                <input type="text" required value={bankAccount} onChange={(e) => setBankAccount(e.target.value)} placeholder="0123456789" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-[11px] dark:bg-slate-900/60">
              <p className="font-bold">Server-Calculated Commission Example (5% excl. delivery)</p>
              <p className="mt-1">₦50,000 sale → Commission: {formatMinorCurrency(sampleComm.commissionMinor)} · Net Payout: {formatMinorCurrency(sampleComm.netSellerPayoutMinor)}</p>
            </div>
            <button type="submit" className="w-full rounded-xl bg-[#0F7A3A] py-2.5 text-sm font-bold text-white hover:bg-emerald-800">
              Save Payout Details (Preview)
            </button>
            {bankSaved && (
              <p className="text-[11px] font-bold text-[#0F7A3A]">Saved locally for preview. Will encrypt & persist to Supabase once connected.</p>
            )}
          </div>
        </form>
      </div>

      {/* Inventory Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-bold text-[#061A40] dark:text-white">Product & Stock Management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase text-slate-500 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-bold text-[#061A40] dark:text-white">{p.title}</td>
                  <td className="px-4 py-3 text-slate-500">{p.category}</td>
                  <td className="px-4 py-3 font-bold text-[#0F7A3A]">{formatMinorCurrency(p.priceMinor, p.currencyCode)}</td>
                  <td className="px-4 py-3 font-semibold">{p.stockQty}</td>
                  <td className="px-4 py-3">
                    {p.stockQty === 0 ? (
                      <span className="rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-[#D91E2A]">Out of Stock</span>
                    ) : p.stockQty <= 20 ? (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">Low Stock</span>
                    ) : (
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-[#0F7A3A]">In Stock</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function SellerPortalPage() {
  return (
    <PortalAuthGate portalName="Seller Portal" allowedRoles={["seller", "super_admin"]}>
      <SellerPortalContent />
    </PortalAuthGate>
  );
}
