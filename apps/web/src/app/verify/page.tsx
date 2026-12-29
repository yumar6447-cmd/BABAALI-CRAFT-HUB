"use client";

import { useState } from "react";
import { CheckCircle2, Search, XCircle } from "lucide-react";

interface VerifyResult {
  found: boolean;
  source?: string;
  certificate?: {
    code: string;
    studentName: string;
    courseTitle: string;
    issuedDate: string;
    status: string;
  };
  error?: string;
}

export default function VerifyPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifyResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/v1/certificates/verify?code=${encodeURIComponent(code.trim())}`);
      const json = await res.json();
      setResult(json);
    } catch {
      setResult({ found: false, error: "Network error while checking certificate." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A3A]">
          QR Certificate Verification
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-[#061A40] dark:text-white">
          Verify a BCH Certificate
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Enter the unique verification code printed beneath the QR code. Try sample code{" "}
          <button
            type="button"
            onClick={() => setCode("BCH-SAMPLE-2026-0001")}
            className="font-mono font-bold text-[#0B4FD6] underline"
          >
            BCH-SAMPLE-2026-0001
          </button>.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. BCH-SAMPLE-2026-0001"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B4FD6] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            <Search className="h-4 w-4" />
            {loading ? "Checking..." : "Verify"}
          </button>
        </form>

        {result && result.found && result.certificate && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
            <div className="flex items-center gap-2 font-bold text-[#0F7A3A]">
              <CheckCircle2 className="h-5 w-5" />
              Valid Certificate ({result.source === "sample_preview" ? "Sample Preview" : "Supabase Verified"})
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div><dt className="text-slate-600">Code</dt><dd className="font-mono font-bold">{result.certificate.code}</dd></div>
              <div><dt className="text-slate-600">Issued</dt><dd className="font-bold">{result.certificate.issuedDate}</dd></div>
              <div><dt className="text-slate-600">Graduate</dt><dd className="font-bold">{result.certificate.studentName}</dd></div>
              <div><dt className="text-slate-600">Course</dt><dd className="font-bold">{result.certificate.courseTitle}</dd></div>
            </dl>
          </div>
        )}

        {result && !result.found && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-900">
            <XCircle className="h-5 w-5 text-[#D91E2A]" />
            {result.error ?? "No active certificate found for this verification code."}
          </div>
        )}
      </div>
    </div>
  );
}
