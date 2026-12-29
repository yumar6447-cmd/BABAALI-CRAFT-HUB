"use client";

import Link from "next/link";
import { Globe, Menu, Moon, ShoppingCart, Sun, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "./AppProvider";
import { Locale } from "@/lib/i18n";

export function BchHeader() {
  const { locale, setLocale, t, dark, toggleDark, cart } = useApp();
  const [open, setOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/academy", label: t.nav.academy },
    { href: "/market", label: t.nav.market },
    { href: "/pro", label: t.nav.pro },
    { href: "/print", label: t.nav.print },
    { href: "/community", label: t.nav.community },
    { href: "/dashboard", label: t.nav.dashboard },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-[#061A40]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/branding/bch-logo-full.jpg"
            alt="BabaAli CraftHub official logo"
            className="h-10 w-10 rounded-xl border border-slate-200 object-cover shadow-sm dark:border-slate-700"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-1 text-base font-extrabold tracking-tight text-[#061A40] dark:text-white">
              <span>BabaAli</span>
              <span className="text-[#F4B400]">CraftHub</span>
            </div>
            <p className="hidden text-[10px] font-medium uppercase tracking-wider text-[#0B4FD6] dark:text-blue-300 sm:block">
              {t.hero.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-[#0B4FD6] dark:text-slate-200 dark:hover:text-[#F4B400]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold dark:border-slate-700">
            <Globe className="h-3.5 w-3.5 text-[#0B4FD6] dark:text-blue-300" />
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="bg-transparent text-slate-700 outline-none dark:text-slate-100"
            >
              <option value="en" className="text-slate-900">EN</option>
              <option value="ha" className="text-slate-900">HA</option>
              <option value="ar" className="text-slate-900">AR</option>
            </select>
          </div>

          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {dark ? <Sun className="h-4 w-4 text-[#F4B400]" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/market/cart"
            aria-label="Shopping cart"
            className="relative rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D91E2A] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/auth"
            className="hidden rounded-lg bg-[#D91E2A] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 sm:inline-flex"
          >
            {t.nav.getStarted}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="rounded-lg border border-slate-200 p-2 lg:hidden dark:border-slate-700"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-[#061A40]">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
