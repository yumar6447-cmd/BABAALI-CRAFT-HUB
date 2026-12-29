"use client";

import Link from "next/link";
import { CheckCircle2, Clock, GraduationCap } from "lucide-react";
import { SAMPLE_COURSES } from "@/lib/sample-data";
import { formatMinorCurrency } from "@/lib/supabase";
import { useApp } from "@/components/AppProvider";

export default function AcademyPage() {
  const { enrolledSlugs } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6]">
            Division 4.1 · CraftHub Academy
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
            Learn Practical Creative & Production Skills
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Free and paid courses with video/live lessons, PDF materials, practical assignments, online exams, grading, attendance, and QR-verifiable certificates.
          </p>
        </div>
        <span className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">
          Development Preview · Sample Data
        </span>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_COURSES.map((course) => {
          const isEnrolled = enrolledSlugs.includes(course.slug);
          return (
            <article
              key={course.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0B4FD6] dark:border-slate-800 dark:bg-[#0A1E46]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#0B4FD6] dark:bg-blue-950 dark:text-blue-300">
                    <Clock className="h-3 w-3" />
                    {course.level} · {course.durationHours}h
                  </span>
                  {isEnrolled ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F7A3A] dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Enrolled
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold uppercase text-amber-700">Sample</span>
                  )}
                </div>
                <h2 className="mt-3 text-lg font-bold text-[#061A40] dark:text-white">
                  {course.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{course.summary}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {course.modules.length} curriculum modules
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-base font-extrabold text-[#0F7A3A] dark:text-emerald-400">
                  {formatMinorCurrency(course.priceMinor, course.currencyCode)}
                </span>
                <Link
                  href={`/academy/${course.slug}`}
                  className="rounded-lg bg-[#0B4FD6] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  {isEnrolled ? "Open Course" : "View & Enrol"}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
