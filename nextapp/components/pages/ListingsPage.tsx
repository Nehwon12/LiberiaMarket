"use client";

/**
 * ListingsPage.tsx
 * Search + filter + grid of all listings.
 * Filters: keyword, county, category, price min/max, condition
 * Responsive: 1-col on phone, 2-col on tablet, 3/4-col on desktop
 */

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { MOCK_LISTINGS, CATEGORIES, LIBERIA_COUNTIES } from "@/lib/data";
import { Search, SlidersHorizontal, X, MapPin, ChevronDown } from "lucide-react";

const CONDITIONS = ["Any Condition", "New", "Used", "Refurbished"];
const SORT_OPTIONS = ["Newest First", "Price: Low to High", "Price: High to Low", "Most Popular"];

export function ListingsPage() {
  const searchParams = useSearchParams();

  const [query,     setQuery]     = useState(searchParams.get("q") ?? "");
  const [county,    setCounty]    = useState(searchParams.get("county") ?? "All Liberia");
  const [category,  setCategory]  = useState(searchParams.get("category") ?? "");
  const [minPrice,  setMinPrice]  = useState("");
  const [maxPrice,  setMaxPrice]  = useState("");
  const [condition, setCondition] = useState("Any Condition");
  const [sort,      setSort]      = useState("Newest First");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // ── Filter + sort listings ──────────────────────────────────────────────────
  const results = useMemo(() => {
    let items = [...MOCK_LISTINGS];

    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.county.toLowerCase().includes(q) ||
          (l.city ?? "").toLowerCase().includes(q) ||
          l.category.includes(q)
      );
    }

    if (county !== "All Liberia") {
      items = items.filter((l) => l.county === county);
    }

    if (category) {
      items = items.filter((l) => l.category === category);
    }

    if (minPrice) {
      items = items.filter((l) => l.priceUSD >= Number(minPrice));
    }

    if (maxPrice) {
      items = items.filter((l) => l.priceUSD <= Number(maxPrice));
    }

    if (condition !== "Any Condition") {
      items = items.filter(
        (l) => l.condition?.toLowerCase() === condition.toLowerCase()
      );
    }

    switch (sort) {
      case "Price: Low to High":
        items.sort((a, b) => a.priceUSD - b.priceUSD);
        break;
      case "Price: High to Low":
        items.sort((a, b) => b.priceUSD - a.priceUSD);
        break;
      case "Most Popular":
        items.sort((a, b) => (b.saves ?? 0) - (a.saves ?? 0));
        break;
      default: // Newest First — already sorted by date in mock data
        break;
    }

    return items;
  }, [query, county, category, minPrice, maxPrice, condition, sort]);

  function clearFilters() {
    setQuery(""); setCounty("All Liberia"); setCategory("");
    setMinPrice(""); setMaxPrice(""); setCondition("Any Condition");
    setSort("Newest First");
  }

  const hasActiveFilters =
    query || county !== "All Liberia" || category || minPrice || maxPrice || condition !== "Any Condition";

  return (
    <div className="bg-[#F3F4F6] min-h-screen">

      {/* ── Sticky filter bar ──────────────────────────────────────────────── */}
      <div className="sticky top-14 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 items-center">

          {/* Keyword */}
          <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2">
            <Search size={15} className="text-gray-400 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search listings…"
              className="bg-transparent text-sm flex-1 outline-none placeholder-gray-400 min-w-0"
            />
          </div>

          {/* County quick filter */}
          <div className="hidden sm:flex items-center gap-1.5 bg-gray-100 rounded-xl px-3 py-2">
            <MapPin size={14} className="text-[#0052CC] shrink-0" />
            <select
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="bg-transparent text-sm outline-none text-gray-700 cursor-pointer"
            >
              {LIBERIA_COUNTIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Advanced filters toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              filtersOpen || hasActiveFilters
                ? "bg-[#0052CC] text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="w-4 h-4 bg-white/30 text-[10px] rounded-full flex items-center justify-center font-bold">
                !
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="hidden md:flex items-center gap-1.5 bg-gray-100 rounded-xl px-3 py-2">
            <ChevronDown size={14} className="text-gray-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-sm outline-none text-gray-700 cursor-pointer"
            >
              {SORT_OPTIONS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Advanced filters panel */}
        {filtersOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

              {/* Category */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none"
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.emoji} {c.label}</option>
                  ))}
                </select>
              </div>

              {/* Min price */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Min Price (USD)</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="0"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Max price */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Max Price (USD)</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Any"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none"
                />
              </div>

              {/* Condition */}
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none"
                >
                  {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="mt-3 flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium"
              >
                <X size={14} /> Clear all filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Results count + category chips ────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{results.length}</span> listing{results.length !== 1 ? "s" : ""} found
            {county !== "All Liberia" && <span> in <strong>{county}</strong></span>}
          </p>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 flex-wrap mb-4">
          <button
            onClick={() => setCategory("")}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              !category ? "bg-[#0052CC] text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-[#0052CC]"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategory(cat.slug === category ? "" : cat.slug)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                category === cat.slug
                  ? "bg-[#0052CC] text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-[#0052CC]"
              }`}
            >
              {cat.emoji} {cat.label.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* ── Listings grid ──────────────────────────────────────────────── */}
        {results.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No listings found</h3>
            <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search terms.</p>
            <button
              onClick={clearFilters}
              className="bg-[#0052CC] text-white px-6 py-2.5 rounded-2xl text-sm font-semibold hover:bg-[#003E99] transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {results.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
