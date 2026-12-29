"use client";

import { useState } from "react";
import { ClipboardCheck, GraduationCap, Lock, PlusCircle } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { PortalAuthGate } from "@/components/PortalAuthGate";
import { SAMPLE_COURSES } from "@/lib/sample-data";

interface LocalActivity {
  id: string;
  courseTitle: string;
  title: string;
  kind: "Assignment" | "Assessment" | "Practical" | "Exam";
  maxMarks: number;
  dueDate: string;
}

function TrainerPortalContent() {
  const assignedCourses = SAMPLE_COURSES.slice(0, 2);
  const [activities, setActivities] = useState<LocalActivity[]>([]);
  const [courseTitle, setCourseTitle] = useState(assignedCourses[0].title);
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<LocalActivity["kind"]>("Assignment");
  const [maxMarks, setMaxMarks] = useState(100);
  const [dueDate, setDueDate] = useState("2027-01-15");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setActivities((prev) => [
      { id: `ACT-${Date.now()}`, courseTitle, title: title.trim(), kind, maxMarks, dueDate },
      ...prev,
    ]);
    setTitle("");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <BackButton fallbackHref="/" label="Back to Marketplace" />
          <h1 className="mt-3 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
            Trainer Portal
          </h1>
          <p className="text-xs text-slate-500">
            Strictly scoped to courses and students assigned by Admin (`trainer_course_assignments`).
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-[#0B4FD6]">
          <Lock className="h-3.5 w-3.5" /> Scoped Access
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Assigned Courses */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <GraduationCap className="h-5 w-5 text-[#0B4FD6]" /> Assigned Courses ({assignedCourses.length})
          </h2>
          <div className="mt-4 space-y-3">
            {assignedCourses.map((c) => (
              <div key={c.slug} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <p className="text-sm font-bold text-[#061A40] dark:text-white">{c.title}</p>
                <p className="mt-1 text-xs text-slate-500">{c.summary}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-amber-50 p-3 text-[11px] font-semibold text-amber-900">
            Trainers cannot modify unrelated courses, roles, certificates, or financial records. All grading actions are audit-logged.
          </p>
        </div>

        {/* Create Activity / Assignment */}
        <form onSubmit={handleCreate} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <PlusCircle className="h-5 w-5 text-[#0F7A3A]" /> Create Class Activity / Assessment
          </h2>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <label className="font-semibold">Assigned Course</label>
              <select value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900">
                {assignedCourses.map((c) => (<option key={c.slug} value={c.title}>{c.title}</option>))}
              </select>
            </div>
            <div>
              <label className="font-semibold">Activity Title</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Week 2 Brand Identity Brief" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="font-semibold">Type</label>
                <select value={kind} onChange={(e) => setKind(e.target.value as LocalActivity["kind"])} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 outline-none dark:border-slate-700 dark:bg-slate-900">
                  <option value="Assignment">Assignment</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Practical">Practical</option>
                  <option value="Exam">Exam</option>
                </select>
              </div>
              <div>
                <label className="font-semibold">Max Marks</label>
                <input type="number" min={1} value={maxMarks} onChange={(e) => setMaxMarks(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <div>
                <label className="font-semibold">Due Date</label>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
            </div>
            <button type="submit" className="w-full rounded-xl bg-[#0F7A3A] py-2.5 text-sm font-bold text-white hover:bg-emerald-800">
              Publish Activity (Preview)
            </button>
          </div>
        </form>
      </div>

      {activities.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#061A40] dark:text-white">
            <ClipboardCheck className="h-5 w-5 text-[#0B4FD6]" /> Created Activities ({activities.length})
          </h2>
          <div className="mt-3 space-y-2 text-xs">
            {activities.map((a) => (
              <div key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                <div>
                  <p className="font-bold text-[#061A40] dark:text-white">{a.title}</p>
                  <p className="text-slate-500">{a.courseTitle} · {a.kind} · Due {a.dueDate}</p>
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 font-bold text-[#0B4FD6]">{a.maxMarks} marks</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrainerPortalPage() {
  return (
    <PortalAuthGate portalName="Trainer Portal" allowedRoles={["trainer", "super_admin"]}>
      <TrainerPortalContent />
    </PortalAuthGate>
  );
}
