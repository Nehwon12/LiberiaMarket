"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MOCK_LISTINGS, CATEGORIES } from "@/lib/data";
import { formatDualCurrency } from "@/lib/currency";
import { ProductCard } from "@/components/ProductCard";
import {
  ArrowLeft, Heart, Share2, MapPin, ShieldCheck, Clock,
  Eye, ChevronLeft, ChevronRight, Flag, Star, MessageCircle,
  Phone
} from "lucide-react";

interface Props { id: string; }

export function ListingDetailPage({ id }: Props) {
  const listing = MOCK_LISTINGS.find((l) => l.id === id) ?? MOCK_LISTINGS[0];
  const related  = MOCK_LISTINGS.filter((l) => l.category === listing.category && l.id !== listing.id).slice(0, 4);

  const { usd, lrd } = formatDualCurrency(listing.priceUSD);
  const cat = CATEGORIES.find((c) => c.slug === listing.category);

  // Mock gallery — real implementation would pull all uploaded images
  const GALLERY = [listing.imageUrl, listing.imageUrl, listing.imageUrl];
  const [imgIdx, setImgIdx] = useState(0);
  const [saved,  setSaved]  = useState(false);

  const waMessage = encodeURIComponent(
    `Hi, I'm interested in your listing:\n*${listing.title}*\nPrice: ${usd} / ${lrd}\n\nhttps://liberiamarket.lr/listings/${listing.id}`
  );
  const waHref = `https://wa.me/${listing.sellerPhone.replace(/\D/g, "")}?text=${waMessage}`;

  function postedAgo(iso?: string) {
    if (!iso) return "";
    const diff = Date.now() - new Date(iso).getTime();
    const h = Math.floor(diff / 3600000);
    if (h < 1)  return "Just now";
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">

      {/* ── Top bar (mobile only) ── */}
      <div className="md:hidden sticky top-14 z-20 bg-white border-b border-gray-100 px-4 py-2 flex items-center gap-2">
        <Link href="/listings" className="p-1.5 rounded-xl hover:bg-gray-100">
          <ArrowLeft size={20} className="text-gray-700" />
        </Link>
        <span className="flex-1 text-sm font-semibold text-gray-900 truncate">{listing.title}</span>
        <button onClick={() => setSaved(!saved)} className="p-1.5 rounded-xl hover:bg-gray-100">
          <Heart size={20} className={saved ? "fill-red-500 text-red-500" : "text-gray-500"} />
        </button>
        <button className="p-1.5 rounded-xl hover:bg-gray-100">
          <Share2 size={20} className="text-gray-500" />
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-4 md:py-8">
        {/* Desktop breadcrumb */}
        <div className="hidden md:flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#0052CC]">Home</Link>
          <span>/</span>
          <Link href="/listings" className="hover:text-[#0052CC]">Listings</Link>
          <span>/</span>
          <Link href={`/listings?category=${listing.category}`} className="hover:text-[#0052CC]">{cat?.label}</Link>
          <span>/</span>
          <span className="text-gray-800 truncate max-w-xs">{listing.title}</span>
        </div>

        <div className="grid md:grid-cols-[1fr_360px] gap-5">

          {/* ── LEFT COLUMN ─────────────────────────────────────────── */}
          <div className="space-y-4">

            {/* Image gallery */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              {/* Main image */}
              <div className="relative aspect-[4/3] bg-gray-100">
                {/*
                  IMAGE OPTIMISATION NOTE:
                  Next/Image with priority=true on the hero image prevents LCP penalty.
                  For the gallery thumbnails below, loading="lazy" saves bandwidth.
                  In production, store images in Cloudinary with auto quality/format:
                    src="https://res.cloudinary.com/.../q_auto,f_auto/listing.jpg"
                  This alone saves 40-60% bandwidth compared to raw uploads.
                */}
                <Image
                  src={GALLERY[imgIdx]}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                />
                {listing.promoted && (
                  <div className="absolute top-3 left-3 bg-[#0052CC] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                    ⭐ Featured
                  </div>
                )}
                {/* Gallery nav arrows */}
                {GALLERY.length > 1 && (
                  <>
                    <button
                      onClick={() => setImgIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length)}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center"
                    >
                      <ChevronLeft size={18} className="text-gray-700" />
                    </button>
                    <button
                      onClick={() => setImgIdx((i) => (i + 1) % GALLERY.length)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full shadow flex items-center justify-center"
                    >
                      <ChevronRight size={18} className="text-gray-700" />
                    </button>
                    {/* Dot indicators */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {GALLERY.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIdx(i)}
                          className={`w-2 h-2 rounded-full transition-all ${i === imgIdx ? "bg-white w-4" : "bg-white/60"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {GALLERY.length > 1 && (
                <div className="flex gap-2 p-3">
                  {GALLERY.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        i === imgIdx ? "border-[#0052CC]" : "border-gray-100"
                      }`}
                    >
                      <Image src={src} alt="" fill className="object-cover" sizes="64px" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Listing details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-[#0052CC]">{usd}</span>
                    <span className="text-sm text-gray-400 font-medium">{lrd}</span>
                  </div>
                  {listing.condition && (
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${
                      (listing.condition as string) === "new" ? "bg-green-100 text-green-700"
                      : (listing.condition as string) === "refurbished" ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                    }`}>
                      {listing.condition.charAt(0).toUpperCase() + listing.condition.slice(1)}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSaved(!saved)}
                    className="hidden md:flex items-center gap-1.5 border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-500 px-3 py-2 rounded-xl text-sm transition-colors"
                  >
                    <Heart size={15} className={saved ? "fill-red-500 text-red-500" : ""} />
                    {saved ? "Saved" : "Save"}
                  </button>
                  <button className="hidden md:flex items-center gap-1.5 border border-gray-200 text-gray-600 hover:border-gray-300 px-3 py-2 rounded-xl text-sm transition-colors">
                    <Share2 size={15} /> Share
                  </button>
                </div>
              </div>

              <h1 className="text-lg font-bold text-gray-900 leading-snug mb-3">{listing.title}</h1>

              <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#0052CC]" />
                  {[listing.city, listing.county].filter(Boolean).join(", ")}
                </span>
                <span className="flex items-center gap-1.5">
                  <span>{cat?.emoji}</span> {cat?.label}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {postedAgo(listing.postedAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye size={14} /> {Math.floor(Math.random() * 200) + 50} views
                </span>
              </div>

              <div className="border-t border-gray-50 pt-4">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Description</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  This is a quality {listing.title} available in {listing.city ?? listing.county}.
                  The item is in {listing.condition ?? "good"} condition. Contact the seller
                  for more details or to arrange a viewing. Price is {listing.priceUSD === 0 ? "free" : "negotiable"}.
                  Serious buyers only — please do not lowball.
                </p>
              </div>

              <button className="flex items-center gap-1.5 text-red-400 hover:text-red-600 text-xs mt-4 font-medium">
                <Flag size={12} /> Report this listing
              </button>
            </div>

            {/* Related listings */}
            {related.length > 0 && (
              <div>
                <h2 className="font-bold text-gray-900 mb-3">Similar Listings</h2>
                <div className="grid grid-cols-2 gap-3">
                  {related.map((l) => <ProductCard key={l.id} listing={l} compact />)}
                </div>
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN — seller card + CTAs ───────────────────── */}
          <div className="space-y-4">

            {/* Seller card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-semibold text-gray-900 mb-4 text-sm">Seller Information</h3>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#EBF2FF] flex items-center justify-center">
                  <span className="text-lg font-bold text-[#0052CC]">
                    {listing.sellerName.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-gray-900">{listing.sellerName}</span>
                    {listing.sellerVerified && (
                      <ShieldCheck size={15} className="text-[#0052CC]" aria-label="Verified seller" />
                    )}
                  </div>
                  {listing.sellerVerified && (
                    <span className="text-xs text-[#0052CC] font-medium">✓ Verified Seller</span>
                  )}
                  <div className="flex items-center gap-1 mt-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={10} className={s <= 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                    ))}
                    <span className="text-xs text-gray-400 ml-1">4.0 · 12 reviews</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA — primary, WhatsApp Green */}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] active:scale-95 text-white font-bold py-3.5 rounded-2xl transition-all text-sm shadow-md shadow-green-200 mb-3"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Seller
              </a>

              {/* Call CTA */}
              <a
                href={`tel:${listing.sellerPhone}`}
                className="flex items-center justify-center gap-2 border-2 border-[#0052CC] text-[#0052CC] hover:bg-[#EBF2FF] font-semibold py-3 rounded-2xl transition-colors text-sm mb-3"
              >
                <Phone size={15} /> Call Seller
              </a>

              {/* In-app chat */}
              <Link
                href={`/messages/${listing.id}`}
                className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 rounded-2xl transition-colors text-sm"
              >
                <MessageCircle size={15} /> Chat on App
              </Link>

              <p className="text-[11px] text-gray-400 text-center mt-3 leading-relaxed">
                💡 Tip: Meet in a public place and inspect before paying.{" "}
                <Link href="/safety" className="text-[#0052CC] hover:underline">Safety tips →</Link>
              </p>
            </div>

            {/* Location card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <MapPin size={15} className="text-[#0052CC]" /> Location
              </h3>
              {/* Map placeholder — replace with Google Maps embed in production */}
              <div className="w-full h-32 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100 mb-2">
                <div className="text-center">
                  <MapPin size={24} className="text-[#0052CC] mx-auto mb-1" />
                  <span className="text-sm font-medium text-[#0052CC]">
                    {[listing.city, listing.county].filter(Boolean).join(", ")}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Exact location shared by seller upon contact.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile sticky bottom CTA ── */}
      <div className="md:hidden fixed bottom-20 left-0 right-0 px-4 pb-2 z-30 pointer-events-none">
        <div className="flex gap-2 pointer-events-auto">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-green-300 text-sm active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp Seller
          </a>
          <a
            href={`tel:${listing.sellerPhone}`}
            className="w-14 flex items-center justify-center bg-white border-2 border-[#0052CC] text-[#0052CC] rounded-2xl shadow-lg"
          >
            <Phone size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}
