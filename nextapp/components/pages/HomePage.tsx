"use client";

/**
 * HomePage.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Content section below the Hero on the homepage.
 * Sections:
 *   1. Category grid — 8 coloured icon tiles
 *   2. Featured / Promoted listings carousel
 *   3. Recent listings grid
 *   4. Safety tips banner
 *   5. "Sell faster" CTA block
 * ─────────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, MOCK_LISTINGS } from "@/lib/data";
import { ShieldCheck, Zap, TrendingUp, Star, ArrowRight, AlertTriangle } from "lucide-react";

const FEATURED  = MOCK_LISTINGS.filter((l) => l.promoted);
const RECENT    = MOCK_LISTINGS.slice(0, 8);

const SAFETY_TIPS = [
  "Meet in a safe, public place like a bank or market.",
  "Never pay in advance before inspecting the item.",
  "Be cautious of prices that seem too good to be true.",
  "Verify the seller's identity before sending money.",
];

export function HomePage() {
  return (
    <div className="bg-white">

      {/* ══════════════════════════════════════════════════════════════
          1. CATEGORIES GRID
          8 coloured tiles — easy thumb-tap on mobile.
          Uses #F3F4F6 section background offset per design spec.
          ══════════════════════════════════════════════════════════════ */}
      <section className="bg-[#F3F4F6] py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Browse Categories</h2>
            <Link href="/listings" className="text-sm text-[#0052CC] font-medium flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/listings?category=${cat.slug}`}
                className="flex flex-col items-center gap-2 bg-white rounded-2xl p-3 md:p-4 shadow-sm hover:shadow-md transition-all active:scale-95 border border-gray-100 hover:border-[#0052CC]/20"
              >
                <span className="text-2xl md:text-3xl">{cat.emoji}</span>
                <span className="text-[10px] md:text-xs font-medium text-gray-700 text-center leading-tight">
                  {cat.label.split(" ")[0]}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          2. FEATURED LISTINGS (promoted ads)
          ══════════════════════════════════════════════════════════════ */}
      {FEATURED.length > 0 && (
        <section className="py-8 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Star size={18} className="text-[#0052CC] fill-[#0052CC]" />
              <h2 className="text-lg font-bold text-gray-900">Featured Listings</h2>
              <span className="ml-auto text-xs bg-[#EBF2FF] text-[#0052CC] px-2 py-0.5 rounded-full font-medium">
                Promoted
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {FEATURED.map((listing) => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════
          3. RECENT LISTINGS
          ══════════════════════════════════════════════════════════════ */}
      <section className="py-8 px-4 bg-[#F3F4F6]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-[#0052CC]" />
              <h2 className="text-lg font-bold text-gray-900">Latest Listings</h2>
            </div>
            <Link
              href="/listings"
              className="text-sm text-[#0052CC] font-medium flex items-center gap-1 hover:underline"
            >
              See all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {RECENT.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 bg-[#0052CC] hover:bg-[#003E99] text-white font-semibold px-8 py-3 rounded-2xl transition-colors shadow-sm shadow-blue-200"
            >
              View All Listings <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          4. SAFETY TIPS BANNER
          ══════════════════════════════════════════════════════════════ */}
      <section className="py-8 px-4 bg-amber-50 border-y border-amber-100">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
              <AlertTriangle size={20} className="text-amber-600" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Safety Tips</h2>
              <p className="text-sm text-gray-600">Protect yourself from scams when buying or selling.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SAFETY_TIPS.map((tip, i) => (
              <div key={i} className="flex items-start gap-2 bg-white rounded-xl p-3 shadow-sm border border-amber-100">
                <ShieldCheck size={16} className="text-amber-600 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-700">{tip}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center">
            <Link href="/safety" className="text-sm text-amber-700 font-semibold hover:underline flex items-center justify-center gap-1">
              Read all safety tips <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          5. "SELL FASTER" CTA — promote ads upsell
          ══════════════════════════════════════════════════════════════ */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl p-8 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0041A8 0%, #0052CC 100%)" }}
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/10 rounded-full" />
            <div className="relative">
              <Zap size={32} className="text-yellow-300 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-white mb-2">Sell Faster with a Featured Ad</h2>
              <p className="text-blue-100 text-sm mb-6 max-w-md mx-auto">
                Get 10× more views by placing your ad at the top of search results. Starting from $2 / LRD 400.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/post-ad"
                  className="bg-white text-[#0052CC] font-bold px-8 py-3 rounded-2xl hover:bg-blue-50 transition-colors text-sm shadow"
                >
                  Post a Free Ad
                </Link>
                <Link
                  href="/post-ad?promote=true"
                  className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-3 rounded-2xl transition-colors text-sm shadow"
                >
                  ⭐ Promote My Ad
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════════════════ */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4 mt-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-[#0052CC] flex items-center justify-center">
                  <span className="text-white font-bold text-xs">LM</span>
                </div>
                <span className="text-white font-bold">LiberiaMarket</span>
              </div>
              <p className="text-xs leading-relaxed">
                Liberia&apos;s #1 online classifieds marketplace. Buy and sell safely across all 15 counties.
              </p>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="/listings" className="hover:text-white transition-colors">Browse Listings</Link></li>
                <li><Link href="/post-ad" className="hover:text-white transition-colors">Post an Ad</Link></li>
                <li><Link href="/auth" className="hover:text-white transition-colors">Sign In / Register</Link></li>
                <li><Link href="/safety" className="hover:text-white transition-colors">Safety Tips</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Categories</h4>
              <ul className="space-y-2 text-xs">
                {CATEGORIES.slice(0, 5).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/listings?category=${c.slug}`} className="hover:text-white transition-colors">
                      {c.emoji} {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">Top Locations</h4>
              <ul className="space-y-2 text-xs">
                {["Monrovia", "Paynesville", "Gbarnga", "Buchanan", "Ganta"].map((city) => (
                  <li key={city}>
                    <Link href={`/listings?q=${city}`} className="hover:text-white transition-colors">
                      📍 {city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <span>© 2025 LiberiaMarket. All rights reserved.</span>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white">Terms of Use</Link>
              <Link href="/contact" className="hover:text-white">Contact Us</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
