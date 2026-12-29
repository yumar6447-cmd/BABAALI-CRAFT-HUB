"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Download,
  FileText,
  FolderKanban,
  GraduationCap,
  Heart,
  HelpCircle,
  LayoutGrid,
  Megaphone,
  MessageSquare,
  Package,
  PlusCircle,
  Receipt,
  RefreshCcw,
  ShieldAlert,
  ShoppingBag,
  ShoppingCart,
  Star,
  Store,
  Truck,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { PortalAuthGate } from "@/components/PortalAuthGate";
import { formatMinorCurrency } from "@/lib/supabase";

type RoleTab = "Student" | "Seller" | "Buyer" | "Freelancer" | "Admin";

interface DashboardCardItem {
  title: string;
  desc: string;
  stat: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  badge?: string;
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as RoleTab | null) ?? "Student";
  const [role, setRole] = useState<RoleTab>(
    ["Student", "Seller", "Buyer", "Freelancer", "Admin"].includes(initialTab)
      ? initialTab
      : "Student"
  );
  const { enrolledSlugs, cart, wishlist, printRequests, projectBriefs, posts } = useApp();

  useEffect(() => {
    const t = searchParams.get("tab") as RoleTab | null;
    if (t && ["Student", "Seller", "Buyer", "Freelancer", "Admin"].includes(t)) {
      setRole(t);
    }
  }, [searchParams]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.unitPriceMinor * i.quantity, 0);

  const ROLE_CARDS: Record<RoleTab, DashboardCardItem[]> = {
    Student: [
      { title: "My Courses", desc: "Enrolled lessons & progress", stat: `${enrolledSlugs.length} active`, href: "/academy", icon: GraduationCap, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "Learning Materials", desc: "Videos, PDFs & guides", stat: "Supabase", href: "/academy", icon: BookOpen, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Assignments", desc: "Submit practical work", stat: "—", href: "/academy", icon: ClipboardCheck, accent: "bg-amber-50 text-amber-700" },
      { title: "Examinations", desc: "Online quizzes & tests", stat: "—", href: "/academy", icon: FileText, accent: "bg-red-50 text-[#D91E2A]" },
      { title: "My Results", desc: "Grades & transcripts", stat: "—", href: "/academy", icon: BarChart3, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Attendance", desc: "Live & class records", stat: "—", href: "/academy", icon: CheckCircle2, accent: "bg-teal-50 text-teal-700" },
      { title: "Certificates", desc: "QR-verifiable credentials", stat: "Verify", href: "/verify", icon: Award, accent: "bg-yellow-50 text-amber-700" },
      { title: "My Payments", desc: "Course receipts & status", stat: "—", href: "/auth", icon: CreditCard, accent: "bg-slate-100 text-[#061A40]" },
      { title: "Class Timetable", desc: "Upcoming live sessions", stat: "—", href: "/academy", icon: Calendar, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "Messages", desc: "Instructor & peer chat", stat: "Inbox", href: "/messages", icon: MessageSquare, accent: "bg-purple-50 text-purple-700" },
      { title: "Announcements", desc: "Academy updates & events", stat: `${posts.length} posts`, href: "/community", icon: Megaphone, accent: "bg-amber-50 text-amber-700" },
      { title: "My Profile", desc: "ID card, settings & 2FA", stat: "Account", href: "/auth", icon: User, accent: "bg-slate-100 text-[#061A40]" },
    ],
    Seller: [
      { title: "My Store", desc: "Manage BCH storefront", stat: "Open", href: "/portal/seller", icon: Store, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "Products", desc: "Listings & variations", stat: "Manage", href: "/portal/seller", icon: Package, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Add Product", desc: "Publish new item", stat: "New", href: "/portal/seller", icon: PlusCircle, accent: "bg-red-50 text-[#D91E2A]" },
      { title: "Orders", desc: "Fulfill customer orders", stat: "—", href: "/market", icon: ShoppingBag, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Sales Analytics", desc: "Live DB sales metrics", stat: "Connect DB", href: "/admin", icon: BarChart3, accent: "bg-amber-50 text-amber-700" },
      { title: "Earnings", desc: "Net after 5% commission", stat: "—", href: "/market/cart", icon: Wallet, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Payouts", desc: "Bank settlements ledger", stat: "—", href: "/auth", icon: CreditCard, accent: "bg-slate-100 text-[#061A40]" },
      { title: "Inventory", desc: "Stock levels & alerts", stat: "—", href: "/market", icon: LayoutGrid, accent: "bg-teal-50 text-teal-700" },
      { title: "Promotions", desc: "Coupons & sponsored ads", stat: "—", href: "/market", icon: Megaphone, accent: "bg-yellow-50 text-amber-700" },
      { title: "Customer Reviews", desc: "Verified purchase ratings", stat: "—", href: "/market", icon: Star, accent: "bg-amber-50 text-amber-700" },
      { title: "Messages", desc: "Buyer inquiries", stat: "—", href: "/community", icon: MessageSquare, accent: "bg-purple-50 text-purple-700" },
      { title: "Store Settings", desc: "KYC, shipping & policies", stat: "Settings", href: "/auth", icon: User, accent: "bg-slate-100 text-[#061A40]" },
    ],
    Buyer: [
      { title: "Browse Products", desc: "Shop CraftHub Market", stat: "Explore", href: "/market", icon: ShoppingBag, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "My Orders", desc: "Order history & receipts", stat: "—", href: "/market", icon: Package, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Shopping Cart", desc: "Review items & checkout", stat: `${cartCount} items`, href: "/market/cart", icon: ShoppingCart, accent: "bg-red-50 text-[#D91E2A]", badge: cartCount > 0 ? String(cartCount) : undefined },
      { title: "Wishlist", desc: "Saved products", stat: `${wishlist.length} saved`, href: "/market", icon: Heart, accent: "bg-rose-50 text-[#D91E2A]" },
      { title: "Track Orders", desc: "Delivery & print status", stat: `${printRequests.length} print`, href: "/print", icon: Truck, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "My Payments", desc: formatMinorCurrency(cartSubtotal) + " in cart", stat: "Paystack", href: "/market/cart", icon: CreditCard, accent: "bg-slate-100 text-[#061A40]" },
      { title: "Refund Requests", desc: "Buyer protection claims", stat: "—", href: "/auth", icon: RefreshCcw, accent: "bg-amber-50 text-amber-700" },
      { title: "Reviews", desc: "Rate verified purchases", stat: "—", href: "/market", icon: Star, accent: "bg-yellow-50 text-amber-700" },
      { title: "Digital Downloads", desc: "Signed template files", stat: "Private", href: "/market", icon: Download, accent: "bg-teal-50 text-teal-700" },
      { title: "Customer Support", desc: "Tickets & Help Centre", stat: "Help", href: "/help", icon: HelpCircle, accent: "bg-blue-50 text-[#0B4FD6]" },
    ],
    Freelancer: [
      { title: "My Portfolio", desc: "Showcase past work", stat: "—", href: "/pro", icon: LayoutGrid, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "My Services", desc: "Packages & delivery days", stat: "—", href: "/pro", icon: Briefcase, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Project Requests", desc: "Open client briefs", stat: `${projectBriefs.length} posted`, href: "/pro", icon: FileText, accent: "bg-red-50 text-[#D91E2A]" },
      { title: "Proposals", desc: "Submitted quotes", stat: "—", href: "/pro", icon: Receipt, accent: "bg-amber-50 text-amber-700" },
      { title: "Active Projects", desc: "Milestones & revisions", stat: "—", href: "/pro", icon: FolderKanban, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Completed Projects", desc: "Approved deliverables", stat: "—", href: "/pro", icon: CheckCircle2, accent: "bg-teal-50 text-teal-700" },
      { title: "Earnings", desc: "Project payouts ledger", stat: "—", href: "/auth", icon: Wallet, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Reviews", desc: "Client feedback", stat: "—", href: "/pro", icon: Star, accent: "bg-yellow-50 text-amber-700" },
      { title: "Messages", desc: "Client conversations", stat: "—", href: "/community", icon: MessageSquare, accent: "bg-purple-50 text-purple-700" },
      { title: "Profile Settings", desc: "Skills, bio & verification", stat: "Account", href: "/auth", icon: User, accent: "bg-slate-100 text-[#061A40]" },
    ],
    Admin: [
      { title: "Total Users", desc: "Real count from Supabase", stat: "Connect DB", href: "/admin", icon: Users, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "Students", desc: "Academy learner accounts", stat: "Connect DB", href: "/admin", icon: GraduationCap, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Sellers", desc: "Approved & pending stores", stat: "Connect DB", href: "/admin", icon: Store, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Freelancers", desc: "CraftHub Pro accounts", stat: "Connect DB", href: "/admin", icon: Briefcase, accent: "bg-teal-50 text-teal-700" },
      { title: "Total Products", desc: "Market catalogue count", stat: "Connect DB", href: "/admin", icon: Package, accent: "bg-amber-50 text-amber-700" },
      { title: "Total Orders", desc: "Live PostgreSQL orders", stat: "Connect DB", href: "/admin", icon: ShoppingBag, accent: "bg-blue-50 text-[#0B4FD6]" },
      { title: "Total Revenue", desc: "Verified ledger only", stat: "Scoped", href: "/admin", icon: Wallet, accent: "bg-emerald-50 text-[#0F7A3A]" },
      { title: "Pending Approvals", desc: "Roles, stores & ads", stat: "Queue", href: "/admin", icon: Bell, accent: "bg-red-50 text-[#D91E2A]" },
      { title: "Course Management", desc: "Unlimited Academy CRUD", stat: "Admin", href: "/admin", icon: BookOpen, accent: "bg-indigo-50 text-indigo-700" },
      { title: "Payment Management", desc: "Paystack & 5% commission", stat: "finance.read", href: "/admin", icon: CreditCard, accent: "bg-slate-100 text-[#061A40]" },
      { title: "Disputes", desc: "Evidence & resolutions", stat: "Queue", href: "/admin", icon: ShieldAlert, accent: "bg-rose-50 text-[#D91E2A]" },
      { title: "Reports & Analytics", desc: "Excel / PDF & audit logs", stat: "audit.read", href: "/admin", icon: BarChart3, accent: "bg-yellow-50 text-amber-700" },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B4FD6]">
            Card-Based Workspace · Hidden Menu Enabled (☰)
          </span>
          <h1 className="mt-1 text-2xl font-extrabold text-[#061A40] sm:text-3xl dark:text-white">
            {role} Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Real database figures appear automatically after connecting Supabase — never invented numbers.
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-xl border border-[#061A40] px-4 py-2 text-xs font-bold text-[#061A40] transition hover:bg-slate-100 dark:border-[#F4B400] dark:text-[#F4B400] dark:hover:bg-slate-800"
        >
          Open Scoped Admin Console →
        </Link>
      </div>

      {/* Role Switcher Tabs */}
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {(["Student", "Seller", "Buyer", "Freelancer", "Admin"] as RoleTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setRole(tab)}
            className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition ${
              role === tab
                ? "bg-[#0B4FD6] text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0A1E46] dark:text-slate-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Responsive Card Grid: 2 mobile · 3 tablet · 4–6 desktop */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
        {ROLE_CARDS[role].map(({ title, desc, stat, href, icon: Icon, accent, badge }) => (
          <Link
            key={title}
            href={href}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#0B4FD6] hover:shadow-md dark:border-slate-800 dark:bg-[#0A1E46]"
          >
            {badge && (
              <span className="absolute right-3 top-3 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D91E2A] px-1 text-[10px] font-bold text-white">
                {badge}
              </span>
            )}
            <div>
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-105 ${accent} dark:bg-slate-800`}>
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-3 text-sm font-bold text-[#061A40] dark:text-white">
                {title}
              </h2>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-300">
                {desc}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-bold dark:border-slate-800">
              <span className="text-[#0B4FD6] dark:text-[#F4B400]">{stat}</span>
              <span className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#0B4FD6]">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PortalAuthGate
      portalName="My Account Dashboard"
      allowedRoles={["buyer", "seller", "student", "freelancer", "trainer", "super_admin"]}
    >
      <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading dashboard...</div>}>
        <DashboardContent />
      </Suspense>
    </PortalAuthGate>
  );
}
