"use client";

/**
 * Navigation.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Responsive navigation for LiberiaMarket.
 *
 * DESKTOP (md and above):
 *   Sticky top bar with logo, category nav, search input, auth buttons, and a
 *   prominent "Post an Ad" CTA in Action Blue (#0052CC).
 *
 * MOBILE (below md):
 *   Fixed bottom navigation bar with 5 icons:
 *   Home | Categories | Post (fab) | My Ads | Profile
 *   The "Post" button is elevated as a floating action button in brand blue.
 *
 * Why bottom nav on mobile?
 *   Thumb-reachable navigation is critical for one-handed phone use — most
 *   Liberian users are on mobile devices, often browsing while commuting.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Grid2X2,
  PlusCircle,
  ClipboardList,
  User,
  Search,
  Bell,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

// ── Categories dropdown data ──────────────────────────────────────────────────
const CATEGORIES = [
  { label: "Cars & Vehicles",     slug: "cars",         emoji: "🚗" },
  { label: "Real Estate",         slug: "real-estate",  emoji: "🏠" },
  { label: "Phones & Tablets",    slug: "phones",       emoji: "📱" },
  { label: "Electronics",         slug: "electronics",  emoji: "💻" },
  { label: "Fashion",             slug: "fashion",      emoji: "👗" },
  { label: "Jobs",                slug: "jobs",         emoji: "💼" },
  { label: "Services",            slug: "services",     emoji: "🔧" },
  { label: "Home & Furniture",    slug: "home",         emoji: "🛋️" },
];

// ── Mobile bottom-nav items ───────────────────────────────────────────────────
const BOTTOM_NAV = [
  { label: "Home",       href: "/",           icon: Home },
  { label: "Categories", href: "/listings",   icon: Grid2X2 },
  { label: "Post",       href: "/post-ad",    icon: PlusCircle, fab: true },
  { label: "My Ads",    href: "/dashboard",  icon: ClipboardList },
  { label: "Profile",    href: "/profile",    icon: User },
];

export function Navigation() {
  const pathname = usePathname();
  const [catOpen, setCatOpen] = useState(false);
  const [searchQ, setSearchQ]  = useState("");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════
          DESKTOP TOP NAV — hidden on mobile (md:flex)
          ══════════════════════════════════════════════════════════════ */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm h-16">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-4 px-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#0052CC] flex items-center justify-center">
              <span className="text-white font-bold text-sm">LM</span>
            </div>
            <span className="font-bold text-lg text-gray-900 leading-none">
              Liberia<span className="text-[#0052CC]">Market</span>
            </span>
          </Link>

          {/* Categories dropdown */}
          <div className="relative">
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#0052CC] transition-colors px-2 py-1 rounded-lg hover:bg-blue-50"
            >
              <Grid2X2 size={16} />
              Categories
              <ChevronDown size={14} className={`transition-transform ${catOpen ? "rotate-180" : ""}`} />
            </button>

            {catOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/listings?category=${cat.slug}`}
                    onClick={() => setCatOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-sm text-gray-700 hover:text-[#0052CC]"
                  >
                    <span className="text-base">{cat.emoji}</span>
                    {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Search bar */}
          <form
            className="flex-1 flex items-center bg-gray-100 rounded-xl px-3 py-2 gap-2 max-w-xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQ.trim()) {
                window.location.href = `/listings?q=${encodeURIComponent(searchQ)}`;
              }
            }}
          >
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search for cars, phones, real estate…"
              className="bg-transparent text-sm flex-1 outline-none text-gray-800 placeholder-gray-400"
            />
          </form>

          {/* Spacer + right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors relative">
              <Bell size={18} className="text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0052CC] rounded-full" />
            </button>

            <Link
              href="/auth"
              className="text-sm font-medium text-gray-700 hover:text-[#0052CC] px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Sign In
            </Link>

            {/*
              "Post an Ad" — prominent CTA in Action Blue.
              Uses rounded-2xl (16px radius) per design spec.
            */}
            <Link
              href="/post-ad"
              className="flex items-center gap-2 bg-[#0052CC] hover:bg-[#003E99] text-white text-sm font-semibold px-4 py-2 rounded-2xl transition-colors shadow-sm shadow-blue-200"
            >
              <PlusCircle size={16} />
              Post an Ad
            </Link>
          </div>
        </div>
      </header>

      {/* Click-away overlay for category dropdown */}
      {catOpen && (
        <div
          className="hidden md:block fixed inset-0 z-40"
          onClick={() => setCatOpen(false)}
        />
      )}

      {/* ══════════════════════════════════════════════════════════════
          MOBILE TOP BAR — minimal, just logo + search icon + post btn
          Visible only on mobile (md:hidden)
          ══════════════════════════════════════════════════════════════ */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm h-14 flex items-center px-4 gap-3">
        <Link href="/" className="flex items-center gap-1.5 flex-1">
          <div className="w-7 h-7 rounded-lg bg-[#0052CC] flex items-center justify-center">
            <span className="text-white font-bold text-xs">LM</span>
          </div>
          <span className="font-bold text-base text-gray-900">
            Liberia<span className="text-[#0052CC]">Market</span>
          </span>
        </Link>

        <Link href="/auth" className="p-2 rounded-xl hover:bg-gray-100">
          <User size={20} className="text-gray-600" />
        </Link>

        {/* Verified seller icon — links to admin / trust page */}
        <Link href="/safety" className="p-2 rounded-xl hover:bg-gray-100">
          <ShieldCheck size={20} className="text-[#0052CC]" />
        </Link>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          MOBILE BOTTOM NAV BAR
          Fixed at bottom, 80px tall, white bg with top border.
          "Post" tab is an elevated FAB-style circle in #0052CC.
          pb-safe adds extra padding for devices with home gesture bars.
          ══════════════════════════════════════════════════════════════ */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-safe">
        <div className="flex items-end justify-around h-16">
          {BOTTOM_NAV.map(({ label, href, icon: Icon, fab }) => {
            const active = isActive(href);
            if (fab) {
              return (
                <Link
                  key={href}
                  href={href}
                  className="flex flex-col items-center -mt-5"
                  aria-label="Post an Ad"
                >
                  <div className="w-14 h-14 bg-[#0052CC] rounded-full flex items-center justify-center shadow-lg shadow-blue-300 active:scale-95 transition-transform">
                    <Icon size={26} className="text-white" />
                  </div>
                  <span className="text-[10px] mt-0.5 font-semibold text-[#0052CC]">
                    {label}
                  </span>
                </Link>
              );
            }
            return (
              <Link
                key={href}
                href={href}
                className="flex flex-col items-center gap-0.5 pt-2 px-3 flex-1"
                aria-label={label}
              >
                <Icon
                  size={22}
                  className={active ? "text-[#0052CC]" : "text-gray-400"}
                  strokeWidth={active ? 2.5 : 2}
                />
                <span
                  className={`text-[10px] font-medium ${
                    active ? "text-[#0052CC]" : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
