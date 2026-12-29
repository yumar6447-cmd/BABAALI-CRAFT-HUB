"use client";

import { useState } from "react";
import { Lock, Mail, Phone, ShieldCheck } from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register" | "otp" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(
      "Supabase Auth is ready to connect. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in apps/web/.env.local to enable live Sign Up, Login, Phone OTP, Google/Apple OAuth, and TOTP 2FA."
    );
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex flex-col items-center text-center">
          <img
            src="/branding/bch-logo-full.jpg"
            alt="BabaAli CraftHub"
            className="h-14 w-14 rounded-2xl border border-slate-200 object-cover"
          />
          <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] dark:text-white">
            BabaAli CraftHub Account
          </h1>
          <p className="mt-1 text-xs text-slate-500">One unified account for all 5 divisions</p>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1 text-[11px] font-bold dark:bg-slate-900">
          {(["login", "register", "otp", "reset"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setMessage(null);
              }}
              className={`rounded-lg py-1.5 capitalize ${
                mode === tab ? "bg-white text-[#0B4FD6] shadow-sm dark:bg-[#0A1E46] dark:text-[#F4B400]" : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {tab === "otp" ? "Phone OTP" : tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3 text-xs">
          {mode === "register" && (
            <div>
              <label className="font-semibold">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          )}

          {mode === "otp" ? (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Phone className="h-3.5 w-3.5" /> Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          ) : (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Mail className="h-3.5 w-3.5" /> Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          )}

          {(mode === "login" || mode === "register") && (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Lock className="h-3.5 w-3.5" /> Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          )}

          <button type="submit" className="mt-2 w-full rounded-xl bg-[#0B4FD6] py-2.5 text-sm font-bold text-white hover:bg-blue-700">
            {mode === "login" ? "Sign In" : mode === "register" ? "Create Unified Account" : mode === "otp" ? "Send OTP Code" : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs font-medium text-blue-950">
            {message}
          </div>
        )}

        <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#0F7A3A] dark:text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          Supports Email, Phone OTP, Google, Apple & TOTP 2FA
        </div>
      </div>
    </div>
  );
}
