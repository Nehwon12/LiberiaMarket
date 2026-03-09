"use client";

/**
 * DashboardPage.tsx
 * User dashboard — tabs: My Ads | Saved | Messages | Profile
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MOCK_LISTINGS } from "@/lib/data";
import { formatDualCurrency } from "@/lib/currency";
import {
  ClipboardList, Heart, MessageCircle, User,
  Plus, Eye, Edit3, Trash2, Zap, ShieldCheck, Bell,
  Star, TrendingUp, MapPin, Phone, Mail, Camera
} from "lucide-react";

type Tab = "ads" | "saved" | "messages" | "profile";

// Mock data for dashboard
const MY_ADS = MOCK_LISTINGS.slice(0, 3).map((l, i) => ({
  ...l,
  status: i === 0 ? "active" : i === 1 ? "pending" : "expired",
  views: [142, 28, 67][i],
  inquiries: [12, 3, 0][i],
}));

const SAVED_ADS = MOCK_LISTINGS.slice(2, 6);

const MESSAGES = [
  { id: "m1", listingTitle: "Toyota Corolla 2018", buyerName: "George Wesseh", buyerAvatar: "G", lastMsg: "Is the price negotiable?", time: "2h ago", unread: 2 },
  { id: "m2", listingTitle: "iPhone 15 Pro Max",   buyerName: "Alice Kollie",  buyerAvatar: "A", lastMsg: "Can I see it tomorrow?",    time: "5h ago", unread: 0 },
  { id: "m3", listingTitle: "3BR House Congo Town", buyerName: "John Nimely",  buyerAvatar: "J", lastMsg: "Send more photos please.",  time: "1d ago",  unread: 1 },
];

const STATS = [
  { label: "Active Ads",    value: "3",   icon: ClipboardList, color: "bg-blue-50  text-[#0052CC]" },
  { label: "Total Views",   value: "237", icon: Eye,           color: "bg-green-50 text-green-600" },
  { label: "Saved by Others", value: "41", icon: Heart,        color: "bg-pink-50  text-pink-600"  },
  { label: "Messages",      value: "3",   icon: MessageCircle, color: "bg-purple-50 text-purple-600" },
];

const STATUS_STYLE: Record<string, string> = {
  active:  "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  expired: "bg-gray-100 text-gray-500",
};

export function DashboardPage() {
  const [tab, setTab] = useState<Tab>("ads");

  return (
    <div className="min-h-screen bg-[#F3F4F6]">

      {/* ── Profile header banner ── */}
      <div
        className="relative px-4 pt-6 pb-16"
        style={{ background: "linear-gradient(135deg, #0041A8 0%, #0052CC 100%)" }}
      >
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white flex items-center justify-center">
              <span className="text-2xl font-bold text-white">J</span>
            </div>
            <button className="absolute bottom-0 right-0 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow">
              <Camera size={10} className="text-[#0052CC]" />
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-white font-bold text-lg">James Kollie</h1>
              <ShieldCheck size={16} className="text-yellow-300" aria-label="Verified seller" />
            </div>
            <p className="text-blue-100 text-sm">Member since Jan 2024 · Monrovia, Montserrado</p>
          </div>
          <Link href="/post-ad">
            <button className="flex items-center gap-1.5 bg-white text-[#0052CC] text-xs font-bold px-4 py-2 rounded-xl shadow hover:bg-blue-50 transition-colors">
              <Plus size={14} /> Post Ad
            </button>
          </Link>
        </div>

        {/* Stats row */}
        <div className="max-w-3xl mx-auto mt-4 grid grid-cols-4 gap-2">
          {STATS.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-xl p-2.5 text-center">
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-[10px] text-blue-100">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="sticky top-14 z-20 bg-white border-b border-gray-200 shadow-sm -mt-6">
        <div className="max-w-3xl mx-auto flex">
          {(["ads", "saved", "messages", "profile"] as Tab[]).map((t) => {
            const icons = { ads: ClipboardList, saved: Heart, messages: MessageCircle, profile: User };
            const labels = { ads: "My Ads", saved: "Saved", messages: "Messages", profile: "Profile" };
            const Icon = icons[t];
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-[11px] font-semibold border-b-2 transition-colors ${
                  tab === t ? "border-[#0052CC] text-[#0052CC]" : "border-transparent text-gray-400"
                }`}
              >
                <Icon size={18} />
                {labels[t]}
                {t === "messages" && MESSAGES.some(m => m.unread > 0) && (
                  <span className="absolute mt-0 ml-6 w-1.5 h-1.5 bg-red-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">

        {/* ══════════════════════════════════════════════════════════════
            TAB: MY ADS
            ══════════════════════════════════════════════════════════════ */}
        {tab === "ads" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">My Listings</h2>
              <Link
                href="/post-ad"
                className="flex items-center gap-1 text-xs bg-[#0052CC] text-white px-3 py-1.5 rounded-xl font-medium"
              >
                <Plus size={12} /> New Ad
              </Link>
            </div>

            {MY_ADS.map((ad) => {
              const { usd, lrd } = formatDualCurrency(ad.priceUSD);
              return (
                <div key={ad.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="flex gap-3 p-3">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <Image
                        src={ad.imageUrl}
                        alt={ad.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight">{ad.title}</h3>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${STATUS_STYLE[ad.status]}`}>
                          {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-sm font-bold text-[#0052CC]">{usd}</span>
                        <span className="text-xs text-gray-400">{lrd}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                        <span className="flex items-center gap-0.5"><Eye size={11} /> {ad.views}</span>
                        <span className="flex items-center gap-0.5"><MessageCircle size={11} /> {ad.inquiries}</span>
                        <span className="flex items-center gap-0.5"><MapPin size={11} /> {ad.city}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex border-t border-gray-50">
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs text-gray-500 hover:bg-gray-50 transition-colors">
                      <Edit3 size={12} /> Edit
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs text-[#0052CC] hover:bg-blue-50 transition-colors">
                      <Zap size={12} /> Boost
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs text-red-500 hover:bg-red-50 transition-colors">
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB: SAVED
            ══════════════════════════════════════════════════════════════ */}
        {tab === "saved" && (
          <div className="space-y-3">
            <h2 className="font-bold text-gray-900">Saved Listings</h2>
            {SAVED_ADS.length === 0 ? (
              <div className="text-center py-16">
                <Heart size={40} className="text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">No saved listings yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {SAVED_ADS.map((listing) => {
                  const { usd, lrd } = formatDualCurrency(listing.priceUSD);
                  return (
                    <Link key={listing.id} href={`/listings/${listing.id}`}>
                      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="relative aspect-[4/3] bg-gray-100">
                          <Image src={listing.imageUrl} alt={listing.title} fill className="object-cover" sizes="50vw" />
                        </div>
                        <div className="p-2.5">
                          <div className="text-sm font-bold text-[#0052CC]">{usd}</div>
                          <div className="text-xs text-gray-400">{lrd}</div>
                          <p className="text-xs font-medium text-gray-700 line-clamp-2 mt-1">{listing.title}</p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB: MESSAGES
            ══════════════════════════════════════════════════════════════ */}
        {tab === "messages" && (
          <div className="space-y-3">
            <h2 className="font-bold text-gray-900">Messages</h2>
            {MESSAGES.map((msg) => (
              <Link key={msg.id} href={`/messages/${msg.id}`}>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-[#EBF2FF] flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-[#0052CC]">{msg.buyerAvatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-900 truncate">{msg.buyerName}</span>
                      <span className="text-[10px] text-gray-400 shrink-0">{msg.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{msg.listingTitle}</p>
                    <p className="text-xs text-gray-600 truncate">{msg.lastMsg}</p>
                  </div>
                  {msg.unread > 0 && (
                    <div className="w-5 h-5 bg-[#0052CC] rounded-full flex items-center justify-center shrink-0">
                      <span className="text-[10px] text-white font-bold">{msg.unread}</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB: PROFILE
            ══════════════════════════════════════════════════════════════ */}
        {tab === "profile" && (
          <div className="space-y-4">
            <h2 className="font-bold text-gray-900">My Profile</h2>

            {/* Verification status */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={20} className="text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-sm">Verified Seller</h3>
                  <p className="text-xs text-gray-500">Your identity has been verified. Buyers trust verified sellers more.</p>
                </div>
              </div>
            </div>

            {/* Profile form */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Personal Information</h3>

              {[
                { label: "Full Name",    value: "James Kollie",           icon: User,  type: "text"  },
                { label: "Phone",        value: "+231 77 123 456",         icon: Phone, type: "tel"   },
                { label: "Email",        value: "james.kollie@email.com",  icon: Mail,  type: "email" },
                { label: "Location",     value: "Paynesville, Montserrado", icon: MapPin, type: "text" },
              ].map(({ label, value, icon: Icon, type }) => (
                <div key={label}>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">{label}</label>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-200">
                    <Icon size={14} className="text-gray-400 shrink-0" />
                    <input
                      type={type}
                      defaultValue={value}
                      className="bg-transparent flex-1 text-sm outline-none text-gray-700"
                    />
                  </div>
                </div>
              ))}

              <button className="w-full bg-[#0052CC] text-white py-3 rounded-2xl font-semibold text-sm hover:bg-[#003E99] transition-colors">
                Save Changes
              </button>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
              <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                <Bell size={16} /> Notifications
              </h3>
              {[
                { label: "New messages",        defaultChecked: true  },
                { label: "Ad views milestone",  defaultChecked: true  },
                { label: "Promotions & offers", defaultChecked: false },
              ].map(({ label, defaultChecked }) => (
                <label key={label} className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-gray-700">{label}</span>
                  <input
                    type="checkbox"
                    defaultChecked={defaultChecked}
                    className="w-4 h-4 accent-[#0052CC]"
                  />
                </label>
              ))}
            </div>

            {/* Danger zone */}
            <div className="bg-red-50 rounded-2xl border border-red-100 p-4">
              <h3 className="font-semibold text-red-700 text-sm mb-2">Account</h3>
              <button className="text-sm text-red-600 hover:text-red-800 font-medium">
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
