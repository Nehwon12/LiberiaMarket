import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";

/* ─────────────────────────────────────────────
   Root metadata — drives PWA "Add to Home Screen"
   title_template keeps page titles consistent
   ───────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "LiberiaMarket — Buy & Sell Locally",
    template: "%s | LiberiaMarket",
  },
  description:
    "Liberia's #1 online classifieds marketplace. Buy and sell cars, phones, real estate, fashion, electronics and more across Monrovia, Nimba, Margibi and every county.",
  keywords: ["classifieds", "liberia", "marketplace", "buy", "sell", "monrovia", "jiji"],
  manifest: "/manifest.json",
  // ── Apple PWA meta ────────────────────────────────────────────────────────
  // These tags enable "Add to Home Screen" on iOS Safari.
  // apple-touch-icon is displayed on the home screen like a native app icon.
  appleWebApp: {
    capable: true,                  // <meta name="apple-mobile-web-app-capable">
    statusBarStyle: "default",      // keeps the iOS status bar white/light
    title: "LiberiaMarket",
    startupImage: [
      { url: "/icons/icon-512.png" },
    ],
  },
  icons: {
    apple: "/icons/icon-192.png",   // shown on iOS home screen
    icon:  "/icons/icon-192.png",
  },
  // Open Graph for social sharing (WhatsApp link previews, Facebook, etc.)
  openGraph: {
    type: "website",
    siteName: "LiberiaMarket",
    title: "LiberiaMarket — Buy & Sell Locally in Liberia",
    description: "Liberia's #1 online classifieds marketplace.",
  },
};

/* PWA viewport — allows "Add to Home Screen" prompt on iOS/Android */
export const viewport: Viewport = {
  themeColor: "#0052CC",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,          // prevent zoom on double-tap (mobile UX)
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* No dark-mode class — strict light theme per design spec */}
      <body className="bg-white text-gray-900 antialiased">
        {/*
          Navigation handles:
          - Desktop: sticky top bar (hidden on mobile)
          - Mobile:  fixed bottom bar (hidden on desktop)
          Both rendered here at root so every page gets them.
        */}
        <Navigation />

        {/*
          Main content area.
          pt-16  → clears the 64px sticky desktop top nav
          pb-20  → clears the 80px fixed mobile bottom nav
          The pb-safe class adds extra padding for iOS notch / Android gesture area.
        */}
        <main className="pt-16 pb-20 md:pb-4 min-h-screen bg-white">
          {children}
        </main>
      </body>
    </html>
  );
}
