"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { dictionaries, Dictionary, Locale } from "@/lib/i18n";
import { SAMPLE_PRODUCTS, SampleProduct } from "@/lib/sample-data";
import { getSupabaseClient } from "@/lib/supabase";

/**
 * Unified role model: 'super_admin' is the SINGLE highest-level administrative role.
 * Legacy 'admin' has been consolidated into 'super_admin'.
 */
export type PreviewRole =
  | "visitor"
  | "buyer"
  | "seller"
  | "student"
  | "freelancer"
  | "trainer"
  | "super_admin";

export interface CartItem {
  productId: string;
  title: string;
  variant: string;
  unitPriceMinor: number;
  quantity: number;
  currencyCode: string;
}

export interface PrintQuoteRequest {
  id: string;
  productType: string;
  quantity: number;
  specs: string;
  fileName: string;
  notes: string;
  statusIndex: number;
  createdAt: string;
}

export interface CommunityPostItem {
  id: string;
  author: string;
  postType: "showcase" | "educational" | "question" | "event";
  title: string;
  body: string;
  likes: number;
  isSponsored?: boolean;
  createdAt: string;
}

export interface ProjectBriefItem {
  id: string;
  title: string;
  service: string;
  budgetMinor: number;
  brief: string;
  createdAt: string;
}

export interface HomepageBannerConfig {
  headline: string;
  description: string;
  offerLabel: string;
  ctaLabel: string;
  ctaUrl: string;
}

export interface LedgerTxnPreview {
  id: string;
  reference: string;
  kind: "Marketplace Sale" | "Course Fee" | "Custom Print";
  amountMinor: number;
  status: "succeeded" | "reversed";
  removedFromPortal: boolean;
  reversalReason?: string;
  reversedBy?: string;
  reversedAt?: string;
  createdAt: string;
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  reason?: string;
  timestamp: string;
}

export interface RegistrationApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  requestedRole: "buyer" | "seller" | "student" | "freelancer";
  status: "approved" | "pending" | "rejected" | "suspended";
  summary: string;
  guardianConsent?: boolean;
  rejectReason?: string;
  createdAt: string;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  dark: boolean;
  toggleDark: () => void;
  previewRole: PreviewRole;
  isAuthenticated: boolean;
  approvedRoles: PreviewRole[];
  userEmail: string | null;
  setPreviewRole: (role: PreviewRole) => void;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  updateCartQty: (productId: string, variant: string, delta: number) => void;
  removeFromCart: (productId: string, variant: string) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  enrolledSlugs: string[];
  enrolCourse: (slug: string) => void;
  printRequests: PrintQuoteRequest[];
  addPrintRequest: (req: Omit<PrintQuoteRequest, "id" | "statusIndex" | "createdAt">) => void;
  advancePrintStatus: (id: string) => void;
  posts: CommunityPostItem[];
  addPost: (post: Omit<CommunityPostItem, "id" | "likes" | "createdAt">) => void;
  likePost: (id: string) => void;
  projectBriefs: ProjectBriefItem[];
  addProjectBrief: (brief: Omit<ProjectBriefItem, "id" | "createdAt">) => void;
  products: SampleProduct[];
  addProduct: (product: Omit<SampleProduct, "id" | "isSample">) => void;
  removeProduct: (id: string) => void;
  updateProductStock: (id: string, stockQty: number) => void;
  banner: HomepageBannerConfig;
  updateBanner: (banner: HomepageBannerConfig) => void;
  txns: LedgerTxnPreview[];
  reverseTxn: (id: string, reason: string) => void;
  archiveReversedTxns: (ids: string[]) => void;
  restoreArchivedTxn: (id: string) => void;
  applications: RegistrationApplication[];
  submitApplication: (app: Omit<RegistrationApplication, "id" | "createdAt">) => void;
  reviewApplication: (id: string, status: RegistrationApplication["status"], reason?: string) => void;
  auditEntries: AuditEntry[];
  logoutLocalPreview: () => void;
}

const INITIAL_POSTS: CommunityPostItem[] = [
  {
    id: "post-1",
    author: "BabaAli CraftHub Team (Sample)",
    postType: "educational",
    title: "Pre-Press Checklist: Getting Sharp CMYK Print Results",
    body: "Always export print artwork at 300 DPI, convert fonts to outlines, include 3mm bleed, and verify rich black settings before uploading to CraftHub Print.",
    likes: 12,
    createdAt: "2026-12-20",
  },
  {
    id: "post-2",
    author: "Sample Print Studio",
    postType: "showcase",
    title: "Featured Branded Paper Bag Packaging",
    body: "Sample showcase entry demonstrating sponsored placement transparency across CraftHub Community.",
    likes: 7,
    isSponsored: true,
    createdAt: "2026-12-22",
  },
];

const INITIAL_BANNER: HomepageBannerConfig = {
  headline: "Learn. Create. Showcase. Sell. Grow.",
  description:
    "Shop custom packaging, awards, frames, and digital templates — enroll in practical trade courses, hire verified creative pros, and order custom printing in one trusted ecosystem.",
  offerLabel: "Super Admin Campaign Banner · Nigeria Launch",
  ctaLabel: "Explore Now",
  ctaUrl: "/market",
};

const INITIAL_TXNS: LedgerTxnPreview[] = [
  { id: "txn-1", reference: "BCH-PAY-SAMPLE-101", kind: "Marketplace Sale", amountMinor: 1850000, status: "succeeded", removedFromPortal: false, createdAt: "2026-12-26" },
  { id: "txn-2", reference: "BCH-PAY-SAMPLE-102", kind: "Course Fee", amountMinor: 2500000, status: "succeeded", removedFromPortal: false, createdAt: "2026-12-27" },
  { id: "txn-3", reference: "BCH-PAY-SAMPLE-103", kind: "Custom Print", amountMinor: 4200000, status: "succeeded", removedFromPortal: false, createdAt: "2026-12-28" },
];

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [locale, setLocale] = useState<Locale>("en");
  const [dark, setDark] = useState(false);
  const [previewRole, setPreviewRoleState] = useState<PreviewRole>("visitor");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [approvedRoles, setApprovedRoles] = useState<PreviewRole[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [enrolledSlugs, setEnrolledSlugs] = useState<string[]>(["typing-and-printing"]);
  const [printRequests, setPrintRequests] = useState<PrintQuoteRequest[]>([]);
  const [posts, setPosts] = useState<CommunityPostItem[]>(INITIAL_POSTS);
  const [projectBriefs, setProjectBriefs] = useState<ProjectBriefItem[]>([]);
  const [products, setProducts] = useState<SampleProduct[]>(SAMPLE_PRODUCTS);
  const [banner, setBanner] = useState<HomepageBannerConfig>(INITIAL_BANNER);
  const [txns, setTxns] = useState<LedgerTxnPreview[]>(INITIAL_TXNS);
  const [applications, setApplications] = useState<RegistrationApplication[]>([]);
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>([
    { id: "aud-1", actor: "system", action: "INIT_SUPER_ADMIN_PORTAL", target: "platform", timestamp: "2026-12-29 12:00" },
  ]);

  const isAuthenticated = previewRole !== "visitor" || Boolean(userEmail);

  // Sync live Supabase Auth session when configured
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUserEmail(data.session.user.email ?? null);
        setPreviewRoleState((prev) => (prev === "visitor" ? "buyer" : prev));
        setApprovedRoles((prev) => (prev.length > 0 ? prev : ["buyer"]));
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUserEmail(session.user.email ?? null);
        setPreviewRoleState((prev) => (prev === "visitor" ? "buyer" : prev));
        setApprovedRoles((prev) => (prev.length > 0 ? prev : ["buyer"]));
      } else {
        setUserEmail(null);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dictionaries[locale].dir;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // Safe keyboard Backspace navigation (never fires inside inputs/textareas/selects)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Backspace" || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }
      if (pathname !== "/" && window.history.length > 1) {
        e.preventDefault();
        router.back();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname, router]);

  const logAudit = (action: string, target: string, reason?: string) => {
    setAuditEntries((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: previewRole,
        action,
        target,
        reason,
        timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
      },
      ...prev,
    ]);
  };

  const setPreviewRole = (role: PreviewRole) => {
    setPreviewRoleState(role);
    if (role !== "visitor") {
      setApprovedRoles((prev) => (prev.includes(role) ? prev : [...prev, role]));
    }
    logAudit("ROLE_SWITCH", role);
  };

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.productId === item.productId && c.variant === item.variant);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateCartQty = (productId: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.productId === productId && c.variant === variant
            ? { ...c, quantity: c.quantity + delta }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, variant: string) => {
    setCart((prev) => prev.filter((c) => !(c.productId === productId && c.variant === variant)));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const enrolCourse = (slug: string) => {
    setEnrolledSlugs((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  };

  const addPrintRequest = (req: Omit<PrintQuoteRequest, "id" | "statusIndex" | "createdAt">) => {
    setPrintRequests((prev) => [
      {
        ...req,
        id: `BCH-PRN-${String(Date.now()).slice(-6)}`,
        statusIndex: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const advancePrintStatus = (id: string) => {
    setPrintRequests((prev) =>
      prev.map((r) => (r.id === id && r.statusIndex < 12 ? { ...r, statusIndex: r.statusIndex + 1 } : r))
    );
  };

  const addPost = (post: Omit<CommunityPostItem, "id" | "likes" | "createdAt">) => {
    setPosts((prev) => [
      {
        ...post,
        id: `post-${Date.now()}`,
        likes: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const likePost = (id: string) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p)));
  };

  const addProjectBrief = (brief: Omit<ProjectBriefItem, "id" | "createdAt">) => {
    setProjectBriefs((prev) => [
      { ...brief, id: `BCH-PRO-${String(Date.now()).slice(-5)}`, createdAt: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
  };

  const addProduct = (product: Omit<SampleProduct, "id" | "isSample">) => {
    const id = `prd-${Date.now()}`;
    setProducts((prev) => [{ ...product, id, isSample: true }, ...prev]);
    logAudit("ADD_PRODUCT", id, product.title);
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    logAudit("REMOVE_PRODUCT", id);
  };

  const updateProductStock = (id: string, stockQty: number) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stockQty: Math.max(0, stockQty) } : p)));
    logAudit("UPDATE_STOCK", id, `New stock: ${stockQty}`);
  };

  const updateBanner = (nextBanner: HomepageBannerConfig) => {
    setBanner(nextBanner);
    logAudit("SUPER_ADMIN_UPDATE_BANNER", "homepage_banners", nextBanner.headline);
  };

  const reverseTxn = (id: string, reason: string) => {
    if (reason.trim().length < 5) return;
    setTxns((prev) =>
      prev.map((txn) =>
        txn.id === id && txn.status === "succeeded"
          ? {
              ...txn,
              status: "reversed",
              reversalReason: reason.trim(),
              reversedBy: previewRole,
              reversedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
            }
          : txn
      )
    );
    logAudit("FINANCE_REVERSAL", id, reason.trim());
  };

  const archiveReversedTxns = (ids: string[]) => {
    setTxns((prev) =>
      prev.map((txn) =>
        ids.includes(txn.id) && txn.status === "reversed"
          ? { ...txn, removedFromPortal: true }
          : txn
      )
    );
    logAudit("ARCHIVE_REVERSED_DISPLAY", ids.join(","), "Moved to Super Admin archive");
  };

  const restoreArchivedTxn = (id: string) => {
    setTxns((prev) =>
      prev.map((txn) => (txn.id === id ? { ...txn, removedFromPortal: false } : txn))
    );
    logAudit("SUPER_ADMIN_RESTORE_DISPLAY", id, "Restored display record (no duplicate balance)");
  };

  const submitApplication = (app: Omit<RegistrationApplication, "id" | "createdAt">) => {
    const id = `APP-${String(Date.now()).slice(-6)}`;
    setApplications((prev) => [
      { ...app, id, createdAt: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
    logAudit("REGISTRATION_SUBMITTED", id, `${app.requestedRole} (${app.status})`);
  };

  const reviewApplication = (id: string, status: RegistrationApplication["status"], reason?: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status, rejectReason: reason } : a))
    );
    logAudit("SUPER_ADMIN_REVIEW_APP", id, `${status}${reason ? `: ${reason}` : ""}`);
  };

  const logoutLocalPreview = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut().catch(() => undefined);
    }
    setUserEmail(null);
    setPreviewRoleState("visitor");
    setApprovedRoles([]);
    logAudit("LOGOUT", "session");
    router.push("/");
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t: dictionaries[locale],
        dark,
        toggleDark: () => setDark((prev) => !prev),
        previewRole,
        isAuthenticated,
        approvedRoles,
        userEmail,
        setPreviewRole,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        wishlist,
        toggleWishlist,
        enrolledSlugs,
        enrolCourse,
        printRequests,
        addPrintRequest,
        advancePrintStatus,
        posts,
        addPost,
        likePost,
        projectBriefs,
        addProjectBrief,
        products,
        addProduct,
        removeProduct,
        updateProductStock,
        banner,
        updateBanner,
        txns,
        reverseTxn,
        archiveReversedTxns,
        restoreArchivedTxn,
        applications,
        submitApplication,
        reviewApplication,
        auditEntries,
        logoutLocalPreview,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
