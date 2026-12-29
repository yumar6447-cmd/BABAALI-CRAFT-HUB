"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useApp } from "./AppProvider";

export function BchFooter() {
  const { t } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-[#061A40] text-slate-200 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/branding/bch-logo-full.jpg"
                alt="BabaAli CraftHub"
                className="h-11 w-11 rounded-xl border border-blue-400/30 object-cover"
              />
              <div>
                <p className="text-lg font-extrabold text-white">
                  BabaAli <span className="text-[#F4B400]">CraftHub</span>
                </p>
                <p className="text-xs font-medium tracking-wide text-blue-200">
                  {t.hero.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-300">
              {t.footer.sampleNotice}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#F4B400]">
              Divisions
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/academy" className="hover:text-white">CraftHub Academy</Link></li>
              <li><Link href="/market" className="hover:text-white">CraftHub Market</Link></li>
              <li><Link href="/pro" className="hover:text-white">CraftHub Pro</Link></li>
              <li><Link href="/print" className="hover:text-white">CraftHub Print</Link></li>
              <li><Link href="/community" className="hover:text-white">CraftHub Community</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#F4B400]">
              Trust & Safety
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/verify" className="hover:text-white">QR Certificate Verification</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Unified Dashboards</Link></li>
              <li className="flex items-center gap-1.5 text-xs text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                OWASP-Aligned Architecture
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>{t.footer.rights}</p>
          <p>NG · EN / HA / AR (RTL)</p>
        </div>
      </div>
    </footer>
  );
}
