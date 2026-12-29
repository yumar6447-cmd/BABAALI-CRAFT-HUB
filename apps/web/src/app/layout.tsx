import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { BchHeader } from "@/components/BchHeader";
import { BchFooter } from "@/components/BchFooter";
import { MobileBottomNav } from "@/components/MobileBottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "BabaAli CraftHub",
    statusBarStyle: "black-translucent",
  },
  title: {
    default: "BabaAli CraftHub (BCH) — Learn. Create. Showcase. Sell. Grow.",
    template: "%s | BabaAli CraftHub (BCH)",
  },
  description:
    "Global creative learning, multi-vendor marketplace, freelancing, custom print manufacturing, and community ecosystem. Launching in Nigeria.",
  openGraph: {
    title: "BabaAli CraftHub (BCH)",
    description: "Learn. Create. Showcase. Sell. Grow.",
    type: "website",
    images: ["/branding/bch-logo-full.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} flex min-h-screen flex-col pb-16 font-sans md:pb-0`}>
        <AppProvider>
          <BchHeader />
          <main className="flex-1">{children}</main>
          <BchFooter />
          <MobileBottomNav />
        </AppProvider>
      </body>
    </html>
  );
}
