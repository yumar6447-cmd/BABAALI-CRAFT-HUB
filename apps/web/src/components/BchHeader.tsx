"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Globe,
  HelpCircle,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sun,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PreviewRole, useApp } from "./AppProvider";
import { ThreeDotMenu } from "./ThreeDotMenu";
import { Locale } from "@/lib/i18n";

export function BchHeader() {
  const router = useRouter();
  const { locale, setLocale, dark, toggleDark, cart, previewRole, setPreviewRole, logoutLocalPreview } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setAccountOpen(false);
        setLogoutModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/market?q=${encodeURIComponent(q)}` : "/market");
  };

  // Strict role-based menu items (unified super_admin — no separate admin role)
  const portalHref =
    previewRole === "seller"
      ? "/portal/seller"
      : previewRole === "student"
        ? "/portal/student"
        : previewRole === "trainer"
          ? "/portal/trainer"
          : previewRole === "super_admin"
            ? "/admin"
            : "/dashboard";

  const isAuth = previewRole !== "visitor";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-[#061A40]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2.5 px-3 sm:gap-4 sm:px-6 lg:px-8">
          {/* LEFT: Hamburger + BCH Logo */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#061A40] transition hover:bg-blue-50 hover:text-[#0B4FD6] dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="flex items-center gap-2">
              <img
                src="/branding/bch-logo-full.jpg"
                alt="BabaAli CraftHub BCH"
                className="h-9 w-9 rounded-xl border border-slate-200 object-cover shadow-sm dark:border-slate-700"
              />
              <div className="hidden leading-tight sm:block">
                <span className="text-sm font-extrabold tracking-tight text-[#061A40] dark:text-white">
                  BabaAli <span className="text-[#F4B400]">CraftHub</span>
                </span>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#0B4FD6] dark:text-blue-300">
                  Marketplace-First
                </p>
              </div>
            </Link>
          </div>

          {/* CENTRE: Global Search Bar */}
          <form onSubmit={handleSearch} className="flex flex-1 items-center">
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, courses, services & professionals..."
                className="h-10 w-full rounded-l-xl border border-slate-300 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-[#0B4FD6] focus:bg-white sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="h-10 shrink-0 rounded-r-xl bg-[#0B4FD6] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 sm:px-5 sm:text-sm"
            >
              Search
            </button>
          </form>

          {/* RIGHT: Account, Notifications, Help, Cart */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <User className="h-4 w-4 text-[#0B4FD6] dark:text-[#F4B400]" />
                <span className="capitalize">{previewRole === "visitor" ? "Account" : previewRole.replace("_", " ")}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {accountOpen && (
                <div
                  onMouseLeave={() => setAccountOpen(false)}
                  className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl dark:border-slate-700 dark:bg-[#0A1E46]"
                >
                  {!isAuth ? (
                    <Link href="/auth" onClick={() => setAccountOpen(false)} className="mx-2 mb-2 block rounded-lg bg-[#D91E2A] px-3 py-2 text-center text-xs font-bold text-white hover:bg-red-700">
                      Sign In / Join Free
                    </Link>
                  ) : (
                    <Link href={portalHref} onClick={() => setAccountOpen(false)} className="mx-2 mb-2 block rounded-lg bg-[#0B4FD6] px-3 py-2 text-center text-xs font-bold text-white hover:bg-blue-700">
                      Open My Portal
                    </Link>
                  )}

                  <div className="border-t border-slate-100 px-3 py-2 dark:border-slate-800">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Preview Role (Dev Only)
                    </p>
                    <select
                      aria-label="Preview role"
                      value={previewRole}
                      onChange={(e) => setPreviewRole(e.target.value as PreviewRole)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-semibold outline-none dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="visitor">Visitor (Public)</option>
                      <option value="buyer">Buyer</option>
                      <option value="seller">Seller Portal</option>
                      <option value="student">Student Portal</option>
                      <option value="freelancer">Freelancer</option>
                      <option value="trainer">Trainer Portal</option>
                      <option value="super_admin">Super Admin Portal</option>
                    </select>
                  </div>

                  {isAuth && (
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        setLogoutModalOpen(true);
                      }}
                      className="flex w-full items-center gap-2 border-t border-slate-100 px-3 py-2 text-xs font-bold text-[#D91E2A] hover:bg-red-50 dark:border-slate-800 dark:hover:bg-red-950/30"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Logout
                    </button>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/notifications"
              aria-label="Notifications"
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-[#0B4FD6] lg:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Bell className="h-4 w-4" />
            </Link>

            <Link
              href="/help"
              aria-label="Help Centre"
              className="hidden h-9 items-center gap-1 rounded-lg px-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 xl:inline-flex dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <HelpCircle className="h-4 w-4 text-[#0F7A3A] dark:text-emerald-400" />
              <span>Help</span>
            </Link>

            <Link
              href="/market/cart"
              aria-label="Shopping Cart"
              className="relative inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-2.5 text-xs font-bold text-[#061A40] transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D91E2A] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </Link>

            {/* Global Three-Dot Overflow Menu (⋮) */}
            <ThreeDotMenu
              label="Account and platform options"
              actions={[
                { label: isAuth ? "My Portal / Dashboard" : "Sign In", onClick: () => router.push(isAuth ? portalHref : "/auth") },
                { label: "Register New Account", onClick: () => router.push("/register") },
                { label: "Notifications", onClick: () => router.push("/notifications") },
                { label: "Messages", onClick: () => router.push("/messages") },
                { label: "Help & Support", onClick: () => router.push("/help") },
                { label: `Theme: ${dark ? "Light" : "Dark"}`, onClick: toggleDark },
                ...(isAuth
                  ? [{ label: "Logout", danger: true, onClick: () => setLogoutModalOpen(true) }]
                  : []),
              ]}
            />
          </div>
        </div>
      </header>

      {/* HIDDEN ROLE-SCOPED HAMBURGER DRAWER */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-200 ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div onClick={() => setDrawerOpen(false)} className="absolute inset-0 bg-[#061A40]/60 backdrop-blur-[1px]" />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="BCH Navigation Menu"
          className={`absolute left-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 dark:bg-[#061A40] ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between bg-[#061A40] px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <img src="/branding/bch-logo-full.jpg" alt="BCH" className="h-9 w-9 rounded-lg border border-blue-400/30 object-cover" />
              <div>
                <p className="text-sm font-extrabold">BabaAli <span className="text-[#F4B400]">CraftHub</span></p>
                <p className="text-[10px] capitalize text-blue-200">
                  Mode: {previewRole.replace("_", " ")}
                </p>
              </div>
            </div>
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="rounded-lg p-1.5 text-white/80 hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <ul className="space-y-1 text-sm font-semibold">
              <li><Link href="/" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">Home / Marketplace</Link></li>
              <li><Link href="/academy" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">CraftHub Academy</Link></li>
              <li><Link href="/market" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">CraftHub Market</Link></li>
              <li><Link href="/pro" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">CraftHub Pro</Link></li>
              <li><Link href="/print" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">CraftHub Print</Link></li>
              <li><Link href="/community" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 hover:text-[#0B4FD6] dark:hover:bg-slate-800">CraftHub Community</Link></li>
            </ul>

            {/* Strictly Role-Scoped Portal Links */}
            {isAuth && (
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
                <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-[#0B4FD6] dark:text-[#F4B400]">
                  My Authorised Portal
                </p>
                <ul className="space-y-1 text-sm font-semibold">
                  {(previewRole === "seller" || previewRole === "super_admin") && (
                    <li><Link href="/portal/seller" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 dark:hover:bg-slate-800">Seller Portal</Link></li>
                  )}
                  {(previewRole === "student" || previewRole === "super_admin") && (
                    <li><Link href="/portal/student" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 dark:hover:bg-slate-800">Student Portal</Link></li>
                  )}
                  {(previewRole === "trainer" || previewRole === "super_admin") && (
                    <li><Link href="/portal/trainer" onClick={() => setDrawerOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-blue-50 dark:hover:bg-slate-800">Trainer Portal</Link></li>
                  )}
                  {previewRole === "super_admin" && (
                    <li><Link href="/admin" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-[#D91E2A] hover:bg-red-50 dark:hover:bg-red-950/30"><ShieldCheck className="h-4 w-4" /> Super Admin Portal</Link></li>
                  )}
                  {previewRole === "buyer" && (
                    <li><Link href="/dashboard?tab=Buyer" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-blue-50 dark:hover:bg-slate-800"><LayoutDashboard className="h-4 w-4" /> My Orders & Cart</Link></li>
                  )}
                </ul>
              </div>
            )}

            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
              <div className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold">
                <span className="flex items-center gap-2"><Globe className="h-4 w-4 text-[#0B4FD6]" /> Language</span>
                <select
                  value={locale}
                  onChange={(e) => setLocale(e.target.value as Locale)}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs outline-none dark:border-slate-600 dark:bg-slate-900"
                >
                  <option value="en">English</option>
                  <option value="ha">Hausa</option>
                  <option value="ar">العربية (RTL)</option>
                </select>
              </div>
              <button type="button" onClick={toggleDark} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="flex items-center gap-2">{dark ? <Sun className="h-4 w-4 text-[#F4B400]" /> : <Moon className="h-4 w-4" />} Theme</span>
                <span className="text-slate-500">{dark ? "Dark" : "Light"}</span>
              </button>
              <Link href="/help" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                <HelpCircle className="h-4 w-4" /> Help Centre & FAQs
              </Link>
              <Link href="/messages" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                <Bell className="h-4 w-4" /> Messages & Support
              </Link>
              <Link href="/auth" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800">
                <Lock className="h-4 w-4" /> Privacy & Account
              </Link>
              {isAuth && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setLogoutModalOpen(true);
                  }}
                  className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[#D91E2A] hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* LOGOUT CONFIRMATION MODAL (never confuses Back, Exit, and Logout) */}
      {logoutModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061A40]/60 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0A1E46]">
            <h2 className="text-lg font-extrabold text-[#061A40] dark:text-white">Confirm Logout</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Are you sure you want to end your current session and return to the public marketplace?
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLogoutModalOpen(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutModalOpen(false);
                  logoutLocalPreview();
                }}
                className="rounded-xl bg-[#D91E2A] px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
              >
                Logout Safely
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
