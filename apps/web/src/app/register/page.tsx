"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Lock,
  ShoppingBag,
  Store,
} from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { useApp } from "@/components/AppProvider";
import { SAMPLE_COURSES } from "@/lib/sample-data";
import { getSupabaseClient } from "@/lib/supabase";

type RegRole = "buyer" | "seller" | "student" | "freelancer";

const ROLE_CARDS: {
  role: RegRole;
  title: string;
  desc: string;
  approval: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  { role: "buyer", title: "Register as Buyer", desc: "Shop products, hire pros & order custom print.", approval: "Active immediately", icon: ShoppingBag, accent: "bg-blue-50 text-[#0B4FD6]" },
  { role: "seller", title: "Register as Seller", desc: "Open a storefront, list products & earn.", approval: "Pending Approval", icon: Store, accent: "bg-emerald-50 text-[#0F7A3A]" },
  { role: "student", title: "Register as Student", desc: "Enroll in Academy courses & earn QR certificates.", approval: "Pending Approval", icon: GraduationCap, accent: "bg-amber-50 text-amber-700" },
  { role: "freelancer", title: "Register as Freelancer", desc: "Publish portfolio, services & accept projects.", approval: "Pending Approval", icon: Briefcase, accent: "bg-red-50 text-[#D91E2A]" },
];

export default function RegisterPage() {
  const { submitApplication } = useApp();
  const [selectedRole, setSelectedRole] = useState<RegRole>("buyer");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [businessOrTitle, setBusinessOrTitle] = useState("");
  const [addressOrSkills, setAddressOrSkills] = useState("");
  const [dob, setDob] = useState("");
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [courseSlug, setCourseSlug] = useState(SAMPLE_COURSES[0].slug);
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const isUnder18 = (() => {
    if (!dob) return false;
    const birth = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    return age < 18;
  })();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);

    if (password.length < 8) {
      setResult({ type: "err", text: "Password must be at least 8 characters." });
      return;
    }
    if (password !== confirmPassword) {
      setResult({ type: "err", text: "Passwords do not match." });
      return;
    }
    if (!acceptPolicy) {
      setResult({ type: "err", text: "Please accept the terms and privacy policy." });
      return;
    }
    if (selectedRole === "student" && isUnder18 && !guardianConsent) {
      setResult({ type: "err", text: "Applicants below 18 require parent or guardian consent." });
      return;
    }

    setLoading(true);
    try {
      const status = selectedRole === "buyer" ? "approved" : "pending";
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              phone,
              requested_role: selectedRole,
            },
          },
        });
        if (error) throw error;
      }

      submitApplication({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country,
        requestedRole: selectedRole,
        status,
        guardianConsent: selectedRole === "student" ? guardianConsent : undefined,
        summary:
          selectedRole === "seller"
            ? `Store: ${businessOrTitle} · Address: ${addressOrSkills}`
            : selectedRole === "student"
              ? `Course: ${courseSlug} · DOB: ${dob || "N/A"}`
              : selectedRole === "freelancer"
                ? `Title: ${businessOrTitle} · Skills: ${addressOrSkills}`
                : `Buyer account (${country})`,
      });

      setResult({
        type: "ok",
        text:
          selectedRole === "buyer"
            ? "Buyer registration submitted! Check your email to verify, then log in."
            : `${selectedRole.toUpperCase()} registration submitted! Status: Pending Approval (queued for Super Admin review).`,
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setResult({
        type: "err",
        text: err instanceof Error ? err.message : "Could not complete registration.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/" label="Back to Marketplace" />

      <div className="mt-5">
        <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6]">
          Public Account Registration · One Account, Multiple Roles
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
          Join BabaAli CraftHub
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Choose your starting account type. Trainer and Super Admin accounts cannot be created publicly.
        </p>
      </div>

      {/* 4 Public Registration Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ROLE_CARDS.map(({ role, title, desc, approval, icon: Icon, accent }) => {
          const active = selectedRole === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => {
                setSelectedRole(role);
                setResult(null);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-[#0B4FD6] bg-blue-50/40 ring-2 ring-[#0B4FD6]/20 dark:bg-blue-950/30"
                  : "border-slate-200 bg-white hover:border-[#0B4FD6] dark:border-slate-800 dark:bg-[#0A1E46]"
              }`}
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-3 text-sm font-bold text-[#061A40] dark:text-white">{title}</h2>
              <p className="mt-1 text-[11px] text-slate-500">{desc}</p>
              <span className={`mt-3 inline-block rounded px-2 py-0.5 text-[10px] font-bold ${
                role === "buyer" ? "bg-emerald-100 text-[#0F7A3A]" : "bg-amber-100 text-amber-800"
              }`}>
                {approval}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Registration Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0A1E46]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold capitalize text-[#061A40] dark:text-white">
            {selectedRole} Registration Form
          </h2>
          <Link href="/auth" className="text-xs font-bold text-[#0B4FD6] hover:underline dark:text-[#F4B400]">
            Already have an account? Sign In →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
          <div>
            <label className="font-semibold">Full Name *</label>
            <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div>
            <label className="font-semibold">Email Address *</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div>
            <label className="font-semibold">Phone Number *</label>
            <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 800 000 0000" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div>
            <label className="font-semibold">Country *</label>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900">
              <option>Nigeria</option>
              <option>Ghana</option>
              <option>Kenya</option>
              <option>United Kingdom</option>
              <option>United States</option>
              <option>Saudi Arabia</option>
            </select>
          </div>

          {selectedRole === "seller" && (
            <>
              <div>
                <label className="font-semibold">Business / Store Name *</label>
                <input type="text" required value={businessOrTitle} onChange={(e) => setBusinessOrTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Business Address & Categories *</label>
                <input type="text" required value={addressOrSkills} onChange={(e) => setAddressOrSkills(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </>
          )}

          {selectedRole === "student" && (
            <>
              <div>
                <label className="font-semibold">Date of Birth *</label>
                <input type="date" required value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Initial Course Selection *</label>
                <select value={courseSlug} onChange={(e) => setCourseSlug(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900">
                  {SAMPLE_COURSES.map((c) => (<option key={c.slug} value={c.slug}>{c.title}</option>))}
                </select>
              </div>
              {isUnder18 && (
                <label className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 font-semibold text-amber-900 sm:col-span-2">
                  <input type="checkbox" checked={guardianConsent} onChange={(e) => setGuardianConsent(e.target.checked)} />
                  I confirm parent or guardian consent is provided for this applicant under 18.
                </label>
              )}
            </>
          )}

          {selectedRole === "freelancer" && (
            <>
              <div>
                <label className="font-semibold">Professional Title *</label>
                <input type="text" required value={businessOrTitle} onChange={(e) => setBusinessOrTitle(e.target.value)} placeholder="e.g. Brand Identity Designer" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Skills & Portfolio Link *</label>
                <input type="text" required value={addressOrSkills} onChange={(e) => setAddressOrSkills(e.target.value)} placeholder="Logos, Packaging, URL" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </>
          )}

          <div>
            <label className="font-semibold">Password (min 8 chars) *</label>
            <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <div>
            <label className="font-semibold">Confirm Password *</label>
            <input type="password" required minLength={8} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-900" />
          </div>
        </div>

        <label className="mt-5 flex items-center gap-2 text-xs font-semibold">
          <input type="checkbox" checked={acceptPolicy} onChange={(e) => setAcceptPolicy(e.target.checked)} />
          I accept the BabaAli CraftHub {selectedRole === "seller" ? "Seller Agreement" : selectedRole === "student" ? "Student Policies" : selectedRole === "freelancer" ? "Freelancer Agreement" : "Terms"} & Privacy Policy.
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-5 rounded-xl bg-[#0B4FD6] px-6 py-3 text-sm font-bold text-white shadow hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Submitting..." : `Register as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`}
        </button>

        {result && (
          <div className={`mt-4 flex items-center gap-2 rounded-xl border p-3 text-xs font-semibold ${
            result.type === "ok" ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-red-200 bg-red-50 text-red-900"
          }`}>
            {result.type === "ok" && <CheckCircle2 className="h-4 w-4 text-[#0F7A3A]" />}
            {result.text}
          </div>
        )}

        <p className="mt-4 flex items-center gap-1.5 text-[11px] text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          Privileged Trainer & Super Admin accounts are provisioned strictly by authorised Super Admins.
        </p>
      </form>
    </div>
  );
}
