"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, Phone, ShieldCheck } from "lucide-react";
import { getSupabaseClient } from "@/lib/supabase";
import { useApp } from "@/components/AppProvider";

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") ?? "/dashboard";
  const { setPreviewRole } = useApp();

  const [mode, setMode] = useState<"login" | "otp" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) {
      setMessage({ type: "err", text: "Supabase is not configured in apps/web/.env.local." });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setPreviewRole("buyer");
        setMessage({ type: "ok", text: "Signed in successfully! Redirecting..." });
        router.push(nextUrl.startsWith("/") ? nextUrl : "/dashboard");
      } else if (mode === "otp") {
        const { error } = await supabase.auth.signInWithOtp({ phone });
        if (error) throw error;
        setMessage({ type: "ok", text: "OTP verification code sent to your phone." });
      } else if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth`,
        });
        if (error) throw error;
        setMessage({ type: "ok", text: "Password reset link sent to your email." });
      }
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Authentication error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex flex-col items-center text-center">
          <img
            src="/branding/bch-logo-full.jpg"
            alt="BabaAli CraftHub"
            className="h-14 w-14 rounded-2xl border border-slate-200 object-cover"
          />
          <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] dark:text-white">
            Sign In to BabaAli CraftHub
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Secure unified authentication · Supabase Auth
          </p>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 text-[11px] font-bold dark:bg-slate-900">
          {(["login", "otp", "reset"] as const).map((tab) => (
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
              {tab === "otp" ? "Phone OTP" : tab === "reset" ? "Forgot PW" : "Login"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3 text-xs">
          {mode === "otp" ? (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Phone className="h-3.5 w-3.5" /> Phone Number</label>
              <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 800 000 0000" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900" />
            </div>
          ) : (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Mail className="h-3.5 w-3.5" /> Email Address</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900" />
            </div>
          )}

          {mode === "login" && (
            <div>
              <label className="flex items-center gap-1 font-semibold"><Lock className="h-3.5 w-3.5" /> Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 pr-10 outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-[#0B4FD6]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                  Remember me
                </label>
                <button type="button" onClick={() => setMode("reset")} className="text-[11px] font-bold text-[#0B4FD6] hover:underline">
                  Forgot password?
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-[#0B4FD6] py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : mode === "otp" ? "Send OTP Code" : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className={`mt-4 rounded-xl border p-3 text-xs font-medium ${
            message.type === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-red-200 bg-red-50 text-red-900"
          }`}>
            {message.text}
          </div>
        )}

        <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs dark:border-slate-800">
          <p className="text-slate-500">New to BabaAli CraftHub?</p>
          <Link href="/register" className="mt-1 inline-block font-bold text-[#D91E2A] hover:underline">
            Create Account (Buyer, Seller, Student or Freelancer) →
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#0F7A3A] dark:text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          Protected by Supabase Auth & PostgreSQL RLS
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading sign in...</div>}>
      <AuthContent />
    </Suspense>
  );
}
