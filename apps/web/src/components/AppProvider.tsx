"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, Dictionary, Locale } from "@/lib/i18n";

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
  statusIndex: number; // maps to PRINT_WORKFLOW_STATES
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

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  dark: boolean;
  toggleDark: () => void;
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

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [enrolledSlugs, setEnrolledSlugs] = useState<string[]>(["typing-and-printing"]);
  const [printRequests, setPrintRequests] = useState<PrintQuoteRequest[]>([]);
  const [posts, setPosts] = useState<CommunityPostItem[]>(INITIAL_POSTS);
  const [projectBriefs, setProjectBriefs] = useState<ProjectBriefItem[]>([]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dictionaries[locale].dir;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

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

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        t: dictionaries[locale],
        dark,
        toggleDark: () => setDark((prev) => !prev),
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
