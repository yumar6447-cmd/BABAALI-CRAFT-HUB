"use client";

import Link from "next/link";
import {
  Box,
  Briefcase,
  Cpu,
  Download,
  GraduationCap,
  Hammer,
  LayoutGrid,
  MoreHorizontal,
  Palette,
  PenTool,
  Printer,
  Shirt,
  Sparkles,
} from "lucide-react";

const CATEGORIES = [
  { label: "All Categories", href: "/market", icon: LayoutGrid },
  { label: "Graphics & Designs", href: "/market?category=Graphics+and+Designs", icon: Palette },
  { label: "Printing", href: "/print", icon: Printer },
  { label: "Packaging", href: "/market?category=Custom+Packaging", icon: Box },
  { label: "Electronics", href: "/market?category=Electronics", icon: Cpu },
  { label: "Fashion", href: "/market?category=Clothing", icon: Shirt },
  { label: "Stationery", href: "/market?category=Stationery", icon: PenTool },
  { label: "Handmade Products", href: "/market?category=Handmade+Products", icon: Hammer },
  { label: "Digital Products", href: "/market?category=Digital+Products", icon: Download },
  { label: "Craft Materials", href: "/market?category=Printed+Materials", icon: Sparkles },
  { label: "Professional Services", href: "/pro", icon: Briefcase },
  { label: "Training & Courses", href: "/academy", icon: GraduationCap },
  { label: "Other Categories", href: "/market", icon: MoreHorizontal },
];

export function CategoryBar() {
  return (
    <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#081736]">
      <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-6 lg:px-8">
        {CATEGORIES.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#0B4FD6] dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-[#F4B400]"
          >
            <Icon className="h-3.5 w-3.5 text-[#0B4FD6] dark:text-[#F4B400]" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
