"use client";

import { useState } from "react";
import { ArrowRight, Printer } from "lucide-react";
import { PRINT_WORKFLOW_STATES } from "@/lib/sample-data";
import { useApp } from "@/components/AppProvider";

const PRODUCT_TYPES = [
  "Paper Bags",
  "Custom Boxes",
  "Awards & Plaques",
  "Medals",
  "Frames",
  "Keyholders",
  "Event Jotters",
  "Screen Printed Apparel",
  "Business Cards & Flyers",
];

export default function PrintPage() {
  const { printRequests, addPrintRequest, advancePrintStatus } = useApp();
  const [productType, setProductType] = useState(PRODUCT_TYPES[0]);
  const [quantity, setQuantity] = useState(100);
  const [specs, setSpecs] = useState("A4, 250gsm Matte, Rope Handle, Full Colour");
  const [fileName, setFileName] = useState("artwork-sample.pdf");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPrintRequest({ productType, quantity, specs, fileName, notes });
    setNotes("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6]">
        Division 4.4 · CraftHub Print
      </span>
      <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
        Custom Printing & Manufacturing Workflow
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
        Request a quotation with specs and artwork, approve proofs, and track all 14 production states through delivery.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <Printer className="h-5 w-5 text-[#0B4FD6]" /> Request Custom Print Quote
          </h2>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Product Type</label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              >
                {PRODUCT_TYPES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold">Quantity</label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="font-semibold">Specifications (Size, Colour, Material)</label>
              <input
                type="text"
                value={specs}
                onChange={(e) => setSpecs(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="font-semibold">Design Artwork Filename</label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
              <p className="mt-1 text-[10px] text-slate-500">
                Real uploads use private Supabase Storage buckets with MIME validation & signed URLs.
              </p>
            </div>
            <div>
              <label className="font-semibold">Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Deadline, delivery city, finishing instructions..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0B4FD6] px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              Submit Quotation Request
            </button>
          </div>
        </form>

        <div className="lg:col-span-2">
          <h2 className="text-lg font-bold text-[#061A40] dark:text-white">
            Active Requests (Dev Preview)
          </h2>
          {printRequests.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500">
              Submit a print quotation request on the left to test the 14-state production tracker.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {printRequests.map((req) => (
                <div key={req.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#061A40] dark:text-white">
                        {req.id} · {req.productType} (×{req.quantity})
                      </p>
                      <p className="text-xs text-slate-500">{req.specs} · File: {req.fileName}</p>
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B4FD6]">
                      Stage {req.statusIndex + 1}/14: {PRINT_WORKFLOW_STATES[req.statusIndex]}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => advancePrintStatus(req.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0F7A3A] px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
                    >
                      Simulate Next State <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h2 className="mt-10 text-lg font-bold text-[#061A40] dark:text-white">
            All 14 Production States
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRINT_WORKFLOW_STATES.map((state, idx) => (
              <div
                key={state}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#061A40] text-[11px] font-bold text-[#F4B400]">
                  {idx + 1}
                </span>
                <span className="text-xs font-semibold text-[#061A40] dark:text-white">{state}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
