"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Lock, PlayCircle } from "lucide-react";
import { SAMPLE_COURSES } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { useApp } from "@/components/AppProvider";
import { useState } from "react";

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const course = SAMPLE_COURSES.find((c) => c.slug === params.slug);
  const { enrolledSlugs, enrolCourse } = useApp();
  const [notice, setNotice] = useState<string | null>(null);

  if (!course) notFound();

  const isEnrolled = enrolledSlugs.includes(course.slug);
  const isFree = course.priceMinor === 0;

  const handleEnrol = () => {
    if (isFree) {
      enrolCourse(course.slug);
      setNotice("Enrolled in free course (local preview). Real enrolment syncs to Supabase once connected.");
    } else {
      setNotice("Paid course enrolment requires Paystack test mode verification (never credited client-side). Add PAYSTACK_SECRET_KEY in .env.local to test checkout.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link href="/academy" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4FD6] hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to Academy
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#0B4FD6]">{course.level} · {course.durationHours}h</span>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Sample Data</span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold text-[#061A40] dark:text-white">{course.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{course.description}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-900/60">
          <div>
            <p className="text-xs font-semibold text-slate-500">Course Fee</p>
            <p className="text-2xl font-extrabold text-[#0F7A3A] dark:text-emerald-400">
              {formatMinorCurrency(course.priceMinor, course.currencyCode)}
            </p>
          </div>
          {isEnrolled ? (
            <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-100 px-4 py-2.5 text-sm font-bold text-[#0F7A3A]">
              <CheckCircle2 className="h-4 w-4" /> Enrolled
            </span>
          ) : (
            <button
              type="button"
              onClick={handleEnrol}
              className="rounded-xl bg-[#D91E2A] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              {isFree ? "Enrol Free" : "Proceed to Payment Setup"}
            </button>
          )}
        </div>

        {notice && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
            {notice}
          </div>
        )}

        <h2 className="mt-8 text-lg font-bold text-[#061A40] dark:text-white">Curriculum Modules</h2>
        <div className="mt-3 space-y-2">
          {course.modules.map((mod, idx) => (
            <div
              key={mod}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-700"
            >
              <span className="flex items-center gap-2.5 font-medium">
                {isEnrolled || idx === 0 ? (
                  <PlayCircle className="h-4 w-4 text-[#0B4FD6]" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" />
                )}
                Module {idx + 1}: {mod}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {isEnrolled ? "Unlocked" : idx === 0 ? "Preview" : "Locked"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
