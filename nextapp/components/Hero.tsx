"use client";

/**
 * Hero.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium hero / search section for LiberiaMarket homepage.
 *
 * Design goals:
 *  • Clean gradient background using brand blue (#0052CC) — vivid but not loud
 *  • Large, accessible search inputs — easy to tap on small phone screens
 *  • County filter lists all 15 counties of Liberia
 *  • Category filter covers all 8 platform categories
 *  • "Search" button routes to /listings with query params
 *  • Popular search chips below for one-tap discovery
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin, Tag, TrendingUp } from "lucide-react";

// ── All 15 counties of Liberia ────────────────────────────────────────────────
const LIBERIA_COUNTIES = [
  "All Liberia",
  "Montserrado",   // Monrovia is here
  "Nimba",
  "Margibi",
  "Grand Bassa",   // Buchanan
  "Bong",          // Gbarnga
  "Lofa",
  "Grand Gedeh",
  "Maryland",      // Harper
  "Grand Kru",
  "Sinoe",
  "River Gee",
  "Gbarpolu",
  "River Cess",
  "Cape Mount",
];

// ── Categories matching the platform taxonomy ─────────────────────────────────
const CATEGORIES = [
  { label: "All Categories", slug: "" },
  { label: "🚗  Cars & Vehicles",  slug: "cars" },
  { label: "🏠  Real Estate",      slug: "real-estate" },
  { label: "📱  Phones & Tablets", slug: "phones" },
  { label: "💻  Electronics",      slug: "electronics" },
  { label: "👗  Fashion",          slug: "fashion" },
  { label: "💼  Jobs",             slug: "jobs" },
  { label: "🔧  Services",         slug: "services" },
  { label: "🛋️  Home & Furniture", slug: "home" },
];

// ── Popular quick-search chips ────────────────────────────────────────────────
const POPULAR = [
  "Toyota Corolla",
  "iPhone 15",
  "Land for sale Monrovia",
  "Generator",
  "Driver job",
  "Samsung A54",
  "Apartment Paynesville",
  "Refrigerator",
];

// ── Active ads count stat ─────────────────────────────────────────────────────
const STATS = [
  { value: "12,400+", label: "Active Listings" },
  { value: "8,200+",  label: "Happy Sellers" },
  { value: "15",      label: "Counties Covered" },
];

export function Hero() {
  const router = useRouter();
  const [query,    setQuery]    = useState("");
  const [county,   setCounty]   = useState("All Liberia");
  const [category, setCategory] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim())        params.set("q", query.trim());
    if (county !== "All Liberia") params.set("county", county);
    if (category)            params.set("category", category);
    router.push(`/listings?${params.toString()}`);
  }

  function quickSearch(term: string) {
    router.push(`/listings?q=${encodeURIComponent(term)}`);
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0041A8 0%, #0052CC 50%, #1A6EE0 100%)" }}
      aria-label="Search hero section"
    >
      {/* Decorative background circles — subtle depth */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 py-12 md:py-16">

        {/* ── Headline ──────────────────────────────────────────────── */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-2">
            Buy & Sell Anything<br className="hidden sm:block" /> in Liberia
          </h1>
          <p className="text-blue-100 text-base md:text-lg">
            The #1 classifieds marketplace — from Monrovia to every county.
          </p>
        </div>

        {/* ── Search card ───────────────────────────────────────────── */}
        {/*
          The search card uses a white pill/card design floating on the blue
          hero background. rounded-2xl (16px) per design spec.
          On mobile: stacked inputs (flex-col).
          On desktop: side-by-side inline (flex-row).
        */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl shadow-blue-900/30 p-3 md:p-2"
          role="search"
        >
          <div className="flex flex-col md:flex-row gap-2">

            {/* Keyword search */}
            <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-gray-50 rounded-xl">
              <Search size={18} className="text-gray-400 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="bg-transparent flex-1 outline-none text-sm text-gray-800 placeholder-gray-400 min-w-0"
                aria-label="Search keywords"
              />
            </div>

            {/* County / location filter */}
            <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 rounded-xl md:w-44">
              <MapPin size={16} className="text-[#0052CC] shrink-0" />
              <select
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="bg-transparent flex-1 outline-none text-sm text-gray-700 cursor-pointer min-w-0"
                aria-label="Select county"
              >
                {LIBERIA_COUNTIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Category filter */}
            <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 rounded-xl md:w-48">
              <Tag size={16} className="text-[#0052CC] shrink-0" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent flex-1 outline-none text-sm text-gray-700 cursor-pointer min-w-0"
                aria-label="Select category"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>{cat.label}</option>
                ))}
              </select>
            </div>

            {/* Submit — Action Blue */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#003E99] active:scale-95 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-md shadow-blue-300"
            >
              <Search size={16} />
              Search
            </button>
          </div>
        </form>

        {/* ── Popular searches ──────────────────────────────────────── */}
        <div className="mt-5 flex flex-wrap gap-2 justify-center">
          <span className="flex items-center gap-1 text-blue-100 text-xs">
            <TrendingUp size={12} /> Popular:
          </span>
          {POPULAR.map((term) => (
            <button
              key={term}
              onClick={() => quickSearch(term)}
              className="text-xs bg-white/15 hover:bg-white/25 text-white px-3 py-1 rounded-full transition-colors border border-white/20 active:scale-95"
            >
              {term}
            </button>
          ))}
        </div>

        {/* ── Stats bar ─────────────────────────────────────────────── */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-xl md:text-2xl font-bold text-white">{value}</div>
              <div className="text-blue-200 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
