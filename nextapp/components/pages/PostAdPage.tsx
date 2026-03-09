"use client";

/**
 * PostAdPage.tsx
 * Multi-step ad posting form.
 * Steps:
 *  1. Category selection
 *  2. Details (title, price, condition, description)
 *  3. Location (county + city)
 *  4. Images upload (up to 8 images)
 *  5. Contact info + promote option
 *  6. Preview & submit
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, LIBERIA_COUNTIES, LIBERIA_CITIES } from "@/lib/data";
import { formatDualCurrency } from "@/lib/currency";
import {
  ArrowLeft, ArrowRight, CheckCircle, Upload, X,
  Phone, Mail, Zap, ShieldCheck, ImageIcon
} from "lucide-react";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface AdDraft {
  category: string;
  title: string;
  priceUSD: string;
  condition: string;
  description: string;
  county: string;
  city: string;
  images: string[];   // object URLs for preview; replace with uploads in production
  phone: string;
  email: string;
  promote: boolean;
  promoteDays: number;
}

const INITIAL: AdDraft = {
  category: "", title: "", priceUSD: "", condition: "used",
  description: "", county: "Montserrado", city: "Monrovia",
  images: [], phone: "", email: "", promote: false, promoteDays: 7,
};

const STEPS = ["Category", "Details", "Location", "Photos", "Contact", "Preview"];

export function PostAdPage() {
  const [step,    setStep]    = useState<Step>(1);
  const [draft,   setDraft]   = useState<AdDraft>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  function patch(fields: Partial<AdDraft>) {
    setDraft((d) => ({ ...d, ...fields }));
  }

  function next() { if (step < 6) setStep((s) => (s + 1) as Step); }
  function back() { if (step > 1) setStep((s) => (s - 1) as Step); }

  function handleImageAdd(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const urls  = files.map((f) => URL.createObjectURL(f));
    patch({ images: [...draft.images, ...urls].slice(0, 8) });
  }

  function removeImage(i: number) {
    patch({ images: draft.images.filter((_, idx) => idx !== i) });
  }

  function handleSubmit() {
    // In production: POST /api/ads with FormData (images + fields)
    setSubmitted(true);
  }

  // ── Progress bar ────────────────────────────────────────────────────────────
  const progress = ((step - 1) / 5) * 100;

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Ad Submitted!</h1>
          <p className="text-gray-500 text-sm mb-6">
            Your ad is under review and will be published within 24 hours after admin approval.
          </p>
          {draft.promote && (
            <div className="bg-[#EBF2FF] rounded-xl p-3 mb-6 text-sm text-[#0052CC] font-medium">
              ⭐ Your ad will be featured for {draft.promoteDays} days.
            </div>
          )}
          <div className="flex flex-col gap-3">
            <Link
              href="/dashboard"
              className="bg-[#0052CC] text-white py-3 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors"
            >
              View My Ads
            </Link>
            <Link href="/" className="text-[#0052CC] text-sm font-medium hover:underline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">

      {/* ── Header ── */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-14 z-20">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            {step > 1 && (
              <button onClick={back} className="p-1.5 rounded-xl hover:bg-gray-100">
                <ArrowLeft size={18} className="text-gray-600" />
              </button>
            )}
            <div className="flex-1">
              <h1 className="font-bold text-gray-900 text-base">Post an Ad</h1>
              <p className="text-xs text-gray-500">Step {step} of 6 — {STEPS[step - 1]}</p>
            </div>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0052CC] rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          {/* Step pills */}
          <div className="flex justify-between mt-2">
            {STEPS.map((label, i) => (
              <span
                key={label}
                className={`text-[9px] font-medium ${
                  i + 1 === step ? "text-[#0052CC]" : i + 1 < step ? "text-green-600" : "text-gray-400"
                }`}
              >
                {i + 1 < step ? "✓" : i + 1}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">

        {/* ══════════════════════════════════════════════════════════════
            STEP 1 — CATEGORY
            ══════════════════════════════════════════════════════════════ */}
        {step === 1 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">Choose a Category</h2>
            <p className="text-sm text-gray-500 mb-4">Select the category that best describes your item.</p>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => { patch({ category: cat.slug }); next(); }}
                  className={`flex items-center gap-3 p-4 bg-white rounded-2xl border-2 transition-all text-left hover:border-[#0052CC] active:scale-95 ${
                    draft.category === cat.slug ? "border-[#0052CC] bg-[#EBF2FF]" : "border-gray-100"
                  }`}
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="text-sm font-semibold text-gray-800">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 2 — DETAILS
            ══════════════════════════════════════════════════════════════ */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Ad Details</h2>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Ad Title *</label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => patch({ title: e.target.value })}
                placeholder="e.g. Toyota Corolla 2018 — Excellent Condition"
                maxLength={100}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC] transition-colors"
              />
              <p className="text-xs text-gray-400 mt-1">{draft.title.length}/100 characters</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Price (USD) *</label>
              <div className="flex gap-3 items-center">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">$</span>
                  <input
                    type="number"
                    value={draft.priceUSD}
                    onChange={(e) => patch({ priceUSD: e.target.value })}
                    placeholder="0"
                    className="w-full bg-white border border-gray-200 rounded-xl pl-7 pr-4 py-3 text-sm outline-none focus:border-[#0052CC] transition-colors"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.priceUSD === "0"}
                    onChange={(e) => patch({ priceUSD: e.target.checked ? "0" : "" })}
                    className="w-4 h-4 accent-[#0052CC]"
                  />
                  Free
                </label>
              </div>
              {draft.priceUSD && Number(draft.priceUSD) > 0 && (
                <p className="text-xs text-[#0052CC] mt-1 font-medium">
                  ≈ {formatDualCurrency(Number(draft.priceUSD)).lrd}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Condition</label>
              <div className="flex gap-2">
                {["new", "used", "refurbished"].map((c) => (
                  <button
                    key={c}
                    onClick={() => patch({ condition: c })}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-medium border-2 transition-colors ${
                      draft.condition === c
                        ? "border-[#0052CC] bg-[#EBF2FF] text-[#0052CC]"
                        : "border-gray-100 bg-white text-gray-600"
                    }`}
                  >
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Description *</label>
              <textarea
                value={draft.description}
                onChange={(e) => patch({ description: e.target.value })}
                rows={5}
                placeholder="Describe your item — include details like brand, model, year, any defects, why you're selling, etc."
                maxLength={2000}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:border-[#0052CC] transition-colors"
              />
              <p className="text-xs text-gray-400 mt-1">{draft.description.length}/2000</p>
            </div>

            <button
              onClick={next}
              disabled={!draft.title.trim() || !draft.priceUSD.toString()}
              className="w-full bg-[#0052CC] disabled:opacity-50 text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors flex items-center justify-center gap-2"
            >
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 3 — LOCATION
            ══════════════════════════════════════════════════════════════ */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Location</h2>
            <p className="text-sm text-gray-500">Help buyers find you by setting your location.</p>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">County *</label>
              <select
                value={draft.county}
                onChange={(e) => { patch({ county: e.target.value, city: "" }); }}
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
              >
                {LIBERIA_COUNTIES.filter(c => c !== "All Liberia").map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">City / Area</label>
              {LIBERIA_CITIES[draft.county] ? (
                <select
                  value={draft.city}
                  onChange={(e) => patch({ city: e.target.value })}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
                >
                  <option value="">Select city…</option>
                  {LIBERIA_CITIES[draft.county].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={draft.city}
                  onChange={(e) => patch({ city: e.target.value })}
                  placeholder="Enter city or area name"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
                />
              )}
            </div>

            <button
              onClick={next}
              className="w-full bg-[#0052CC] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors flex items-center justify-center gap-2"
            >
              Continue <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 4 — IMAGES
            ══════════════════════════════════════════════════════════════ */}
        {step === 4 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Add Photos</h2>
              <p className="text-sm text-gray-500">
                Ads with photos get 5× more views. Add up to 8 photos.
                {/* Image optimisation note: In production, upload to Cloudinary / S3 and
                    serve via CDN with automatic resizing. Use Next/Image with sizes prop
                    to serve mobile-sized variants — saves ~60% bandwidth for mobile users. */}
              </p>
            </div>

            {/* Upload area */}
            <label className="flex flex-col items-center justify-center w-full h-36 bg-white border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-[#0052CC] hover:bg-[#EBF2FF]/30 transition-colors">
              <Upload size={24} className="text-gray-400 mb-2" />
              <span className="text-sm font-medium text-gray-600">Tap to add photos</span>
              <span className="text-xs text-gray-400 mt-1">JPG, PNG — max 5MB each</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageAdd}
                className="hidden"
              />
            </label>

            {/* Previews */}
            {draft.images.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {draft.images.map((src, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    {i === 0 && (
                      <span className="absolute bottom-1 left-1 bg-[#0052CC] text-white text-[9px] px-1.5 py-0.5 rounded font-bold">
                        Cover
                      </span>
                    )}
                    <button
                      onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                    >
                      <X size={10} className="text-white" />
                    </button>
                  </div>
                ))}
                {draft.images.length < 8 && (
                  <label className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-[#0052CC] transition-colors bg-white">
                    <ImageIcon size={20} className="text-gray-300" />
                    <span className="text-[10px] text-gray-400 mt-1">Add more</span>
                    <input type="file" multiple accept="image/*" onChange={handleImageAdd} className="hidden" />
                  </label>
                )}
              </div>
            )}

            <button
              onClick={next}
              className="w-full bg-[#0052CC] text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors flex items-center justify-center gap-2"
            >
              {draft.images.length === 0 ? "Skip Photos" : "Continue"}
              <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 5 — CONTACT + PROMOTE
            ══════════════════════════════════════════════════════════════ */}
        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Contact Information</h2>
            <p className="text-sm text-gray-500">Buyers will use this to reach you.</p>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block flex items-center gap-1.5">
                <Phone size={14} /> Phone Number (WhatsApp) *
              </label>
              <input
                type="tel"
                value={draft.phone}
                onChange={(e) => patch({ phone: e.target.value })}
                placeholder="+231 77 000 0000"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
              />
              <p className="text-xs text-gray-400 mt-1">Used for the "WhatsApp Seller" button.</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block flex items-center gap-1.5">
                <Mail size={14} /> Email Address (optional)
              </label>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => patch({ email: e.target.value })}
                placeholder="your@email.com"
                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0052CC]"
              />
            </div>

            {/* ── Promote upsell ───────────────────────────────────────────── */}
            <div className={`rounded-2xl p-4 border-2 transition-all ${
              draft.promote ? "border-[#0052CC] bg-[#EBF2FF]" : "border-gray-100 bg-white"
            }`}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center shrink-0">
                  <Zap size={20} className="text-yellow-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 text-sm">Boost Your Ad ⭐</h3>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft.promote}
                        onChange={(e) => patch({ promote: e.target.checked })}
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 bg-gray-200 peer-checked:bg-[#0052CC] rounded-full peer transition-colors" />
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Get 10× more views. Featured at the top of search results.
                  </p>
                  {draft.promote && (
                    <div className="mt-3">
                      <label className="text-xs font-medium text-gray-700 mb-1 block">Duration</label>
                      <div className="flex gap-2">
                        {[3, 7, 14, 30].map((d) => (
                          <button
                            key={d}
                            onClick={() => patch({ promoteDays: d })}
                            className={`flex-1 py-2 rounded-xl text-xs font-semibold border-2 transition-colors ${
                              draft.promoteDays === d
                                ? "border-[#0052CC] bg-[#0052CC] text-white"
                                : "border-gray-200 text-gray-600"
                            }`}
                          >
                            {d}d<br />
                            <span className="font-normal">${d === 3 ? 2 : d === 7 ? 4 : d === 14 ? 7 : 12}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={next}
              disabled={!draft.phone.trim()}
              className="w-full bg-[#0052CC] disabled:opacity-50 text-white py-3.5 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors flex items-center justify-center gap-2"
            >
              Preview Ad <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            STEP 6 — PREVIEW + SUBMIT
            ══════════════════════════════════════════════════════════════ */}
        {step === 6 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Preview & Submit</h2>
            <p className="text-sm text-gray-500">Review your ad before submitting for approval.</p>

            {/* Preview card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {draft.images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={draft.images[0]}
                  alt="Cover"
                  className="w-full aspect-[16/9] object-cover"
                />
              ) : (
                <div className="w-full aspect-[16/9] bg-gray-100 flex items-center justify-center">
                  <ImageIcon size={40} className="text-gray-300" />
                </div>
              )}
              <div className="p-4 space-y-2">
                {draft.promote && (
                  <span className="inline-flex items-center gap-1 bg-[#0052CC] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    ⭐ Featured
                  </span>
                )}
                <div className="flex gap-2 items-baseline">
                  <span className="text-xl font-bold text-[#0052CC]">
                    {draft.priceUSD === "0" ? "Free" : `$${Number(draft.priceUSD).toLocaleString()}`}
                  </span>
                  {Number(draft.priceUSD) > 0 && (
                    <span className="text-xs text-gray-400">
                      {formatDualCurrency(Number(draft.priceUSD)).lrd}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900">{draft.title || "No title"}</h3>
                <p className="text-xs text-gray-500">
                  📍 {[draft.city, draft.county].filter(Boolean).join(", ")} ·{" "}
                  {CATEGORIES.find(c => c.slug === draft.category)?.emoji}{" "}
                  {CATEGORIES.find(c => c.slug === draft.category)?.label}
                </p>
                <p className="text-sm text-gray-700 line-clamp-3">{draft.description}</p>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-50">
                  <ShieldCheck size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{draft.phone}</span>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-green-50 rounded-xl p-3 space-y-1.5">
              {[
                { label: "Category selected",  ok: !!draft.category },
                { label: "Title added",        ok: !!draft.title },
                { label: "Price set",          ok: !!draft.priceUSD },
                { label: "Description added",  ok: !!draft.description },
                { label: "Location set",       ok: !!draft.county },
                { label: "Photo added",        ok: draft.images.length > 0 },
                { label: "Phone number set",   ok: !!draft.phone },
              ].map(({ label, ok }) => (
                <div key={label} className="flex items-center gap-2">
                  <CheckCircle size={13} className={ok ? "text-green-600" : "text-gray-300"} />
                  <span className={`text-xs ${ok ? "text-green-700" : "text-gray-400"}`}>{label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-[#0052CC] text-white py-4 rounded-2xl font-bold text-sm hover:bg-[#003E99] transition-colors shadow-md shadow-blue-200 flex items-center justify-center gap-2"
            >
              <CheckCircle size={18} />
              Submit Ad for Approval
            </button>

            <p className="text-xs text-center text-gray-400">
              By submitting, you agree to our Terms of Service and Community Guidelines.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
