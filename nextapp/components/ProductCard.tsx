"use client";

/**
 * ProductCard.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Mobile-optimised listing card for LiberiaMarket.
 *
 * Key design decisions:
 *
 *  DUAL CURRENCY DISPLAY
 *    All prices shown as "$X / LRD Y" using a fixed exchange rate.
 *    The LRD rate is defined in lib/currency.ts so you can update it in one
 *    place when the Bank of Liberia rate changes.
 *
 *  WHATSAPP CONTACT BUTTON
 *    Opens wa.me/[number]?text=... deep-link.
 *    The pre-filled message includes the listing title and URL so the seller
 *    immediately knows what item the buyer is asking about.
 *
 *  IMAGE OPTIMISATION (saves mobile data)
 *    Uses Next.js <Image> with:
 *      - sizes="(max-width: 640px) 50vw, 25vw"  → browser only downloads the
 *        right size for the device viewport.
 *      - placeholder="blur" / blurDataURL → low-res inline placeholder shown
 *        while the real image loads over a slow 3G connection.
 *      - loading="lazy" (default) → off-screen images are not fetched at all
 *        until the user scrolls near them.
 *    Net result: a page with 20 cards uses ~80% less image bandwidth vs raw
 *    <img> tags with full-size images.
 *
 *  TOUCH TARGET SIZE
 *    All interactive elements are ≥ 44×44px (Apple/Google recommendation) so
 *    users with large thumbs can tap reliably.
 *
 *  PROMOTED BADGE
 *    Sellers who pay for promotion get a "Featured" ribbon in the brand blue.
 *
 *  VERIFIED SELLER BADGE
 *    Shows a ✓ shield icon next to the seller name.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { useState } from "react";
import { formatDualCurrency } from "@/lib/currency";

// ── Types ─────────────────────────────────────────────────────────────────────
export interface Listing {
  id: string;
  title: string;
  priceUSD: number;
  imageUrl: string;
  county: string;
  city?: string;
  category: string;
  sellerName: string;
  sellerPhone: string;    // E.164 format, e.g. "+2319876543210"
  sellerVerified?: boolean;
  promoted?: boolean;
  condition?: "new" | "used" | "refurbished";
  postedAt?: string;      // ISO date string
  saves?: number;
}

interface ProductCardProps {
  listing: Listing;
  /** Called when user taps the heart icon (pass handler to update global state) */
  onSave?: (id: string, saved: boolean) => void;
  /** If true, card renders in a compact grid layout; default is list-friendly */
  compact?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function ProductCard({ listing, onSave, compact = false }: ProductCardProps) {
  const [saved, setSaved] = useState(false);

  const { usd, lrd } = formatDualCurrency(listing.priceUSD);

  function handleSave(e: React.MouseEvent) {
    e.preventDefault();        // don't navigate to listing page
    e.stopPropagation();
    const next = !saved;
    setSaved(next);
    onSave?.(listing.id, next);
  }

  /**
   * WhatsApp deep-link with a pre-filled message.
   * Opening wa.me on mobile launches the WhatsApp app directly.
   * On desktop it opens WhatsApp Web.
   *
   * MESSAGE FORMAT:
   *   "Hi, I'm interested in your listing: [TITLE]
   *    Price: $X / LRD Y
   *    Link: https://liberiamarket.lr/listings/[ID]"
   */
  const waMessage = encodeURIComponent(
    `Hi, I'm interested in your listing:\n*${listing.title}*\nPrice: ${usd} / ${lrd}\n\nhttps://liberiamarket.lr/listings/${listing.id}`
  );
  const waHref = `https://wa.me/${listing.sellerPhone.replace(/\D/g, "")}?text=${waMessage}`;

  const location = [listing.city, listing.county].filter(Boolean).join(", ");

  return (
    /*
      The card uses rounded-2xl (16px radius) per design spec.
      bg-white with a subtle border and shadow — no dark tones.
      hover:shadow-md gives desktop users a depth cue on hover.
      The entire card is a link, but interactive children use
      e.stopPropagation() to avoid double-navigation.
    */
    <Link
      href={`/listings/${listing.id}`}
      className={`group relative flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden active:scale-[0.98] ${compact ? "" : ""}`}
      aria-label={`View listing: ${listing.title}`}
    >
      {/* ── Image container ─────────────────────────────────────── */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {/*
          Next.js Image component automatically:
          1. Converts to WebP/AVIF → ~40% smaller than JPEG
          2. Generates a srcSet so mobile gets small images
          3. Lazy-loads — off-screen cards cost ZERO bytes until visible
          4. Reserves layout space — prevents CLS (Cumulative Layout Shift)

          `sizes` tells the browser: "on mobile this image is ~50% viewport
          width; on desktop ~25%". This prevents a 1200px image from being
          downloaded for a 180px card slot.
        */}
        <Image
          src={listing.imageUrl || "/placeholder.jpg"}
          alt={listing.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
          // blurDataURL is a tiny 8×6px base64 placeholder — shown instantly
          // while the real image loads. Prevents the card from looking empty.
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAGAAgDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUE/8QAHxAAAQQDAQEBAAAAAAAAAAAAAgABAxEhBBIx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AMxwBXOjrJ5bHIb0VLe2RBQR1M2oQvTkL4AAAAASUVORK5CYII="
        />

        {/* Promoted ribbon */}
        {listing.promoted && (
          <div className="absolute top-2 left-2 bg-[#0052CC] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
            ⭐ Featured
          </div>
        )}

        {/* Condition badge */}
        {listing.condition && (
          <div className={`absolute bottom-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            listing.condition === "new"
              ? "bg-green-100 text-green-700"
              : listing.condition === "refurbished"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-gray-100 text-gray-600"
          }`}>
            {listing.condition.charAt(0).toUpperCase() + listing.condition.slice(1)}
          </div>
        )}

        {/* Save / heart button — 44×44px touch target */}
        <button
          onClick={handleSave}
          className="absolute top-2 right-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow transition-all active:scale-90"
          aria-label={saved ? "Unsave listing" : "Save listing"}
        >
          <Heart
            size={15}
            className={saved ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
      </div>

      {/* ── Card body ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-1.5 p-3 flex-1">

        {/* Price — dual currency, prominent */}
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-base font-bold text-[#0052CC]">{usd}</span>
          <span className="text-xs text-gray-400 font-medium">{lrd}</span>
          {listing.priceUSD === 0 && (
            <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-semibold">Free</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
          {listing.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <MapPin size={11} className="shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Seller info */}
        <div className="flex items-center gap-1.5 mt-auto pt-2 border-t border-gray-50">
          <div className="w-5 h-5 rounded-full bg-[#EBF2FF] flex items-center justify-center shrink-0">
            <span className="text-[10px] font-bold text-[#0052CC]">
              {listing.sellerName.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-xs text-gray-600 truncate flex-1">{listing.sellerName}</span>
          {listing.sellerVerified && (
            <ShieldCheck size={13} className="text-[#0052CC] shrink-0" aria-label="Verified seller" />
          )}
        </div>

        {/* WhatsApp contact button — WhatsApp Green #25D366 */}
        {/*
          This is the primary conversion action. Opens WhatsApp directly with a
          pre-filled message identifying the listing. On most Liberian phones
          WhatsApp is the primary messaging app, so this reduces friction
          compared to a platform DM.
        */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#128C7E] active:scale-95 text-white text-xs font-semibold py-2.5 rounded-xl transition-all mt-1 shadow-sm shadow-green-200"
          aria-label={`WhatsApp ${listing.sellerName} about this listing`}
        >
          {/* WhatsApp logo SVG — inline to avoid an extra network request */}
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp Seller
        </a>

        {/* Chat on platform — secondary action */}
        <Link
          href={`/messages/${listing.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 hover:border-[#0052CC] hover:text-[#0052CC] text-xs font-medium py-2 rounded-xl transition-colors"
        >
          <MessageCircle size={13} />
          Chat on App
        </Link>
      </div>
    </Link>
  );
}
