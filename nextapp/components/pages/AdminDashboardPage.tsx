"use client";

/**
 * AdminDashboardPage.tsx
 * Full admin control panel:
 *  - Stats overview
 *  - Pending ads queue (approve/reject)
 *  - All listings management (remove)
 *  - Users management (verify/ban)
 *  - Reports queue
 */

import Image from "next/image";
import { useState } from "react";
import { MOCK_LISTINGS } from "@/lib/data";
import { formatDualCurrency } from "@/lib/currency";
import {
  LayoutDashboard, ClipboardList, Users, Flag, Settings,
  CheckCircle, XCircle, Trash2, ShieldCheck, ShieldOff,
  Eye, TrendingUp, AlertTriangle, Search, ChevronDown,
  BarChart2, UserCheck, Star, Bell
} from "lucide-react";

type AdminTab = "overview" | "pending" | "listings" | "users" | "reports";

// Mock pending ads
const PENDING_ADS = MOCK_LISTINGS.slice(0, 3).map((l) => ({
  ...l,
  status: "pending",
  submittedAt: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString(),
}));

// Mock all ads (approved)
const ALL_ADS = MOCK_LISTINGS.map((l, i) => ({
  ...l,
  status: i % 4 === 0 ? "pending" : "active",
  views: Math.floor(Math.random() * 200),
  flagged: i === 3,
}));

// Mock users
const MOCK_USERS = [
  { id: "u1", name: "James Kollie",   phone: "+231 77 123 456", ads: 5, verified: true,  joined: "Jan 2024", banned: false },
  { id: "u2", name: "Mary Konneh",    phone: "+231 77 654 321", ads: 3, verified: true,  joined: "Feb 2024", banned: false },
  { id: "u3", name: "David Freeman",  phone: "+231 76 111 222", ads: 1, verified: false, joined: "Mar 2024", banned: false },
  { id: "u4", name: "Rachel Toe",     phone: "+231 75 987 654", ads: 2, verified: false, joined: "Apr 2024", banned: false },
  { id: "u5", name: "Peter Mulbah",   phone: "+231 74 555 333", ads: 4, verified: false, joined: "Jan 2024", banned: true  },
];

// Mock reports
const REPORTS = [
  { id: "r1", listingTitle: "Suspicious Iphone deal", reporterName: "Alice K.", reason: "Possible scam", listingId: "2", createdAt: "2h ago" },
  { id: "r2", listingTitle: "Commercial Driver Job", reporterName: "Bob T.",   reason: "Spam / duplicate", listingId: "6", createdAt: "1d ago" },
];

const OVERVIEW_STATS = [
  { label: "Total Listings", value: "12,456", change: "+124 today",   icon: ClipboardList, color: "text-[#0052CC] bg-[#EBF2FF]" },
  { label: "Active Users",   value: "8,241",  change: "+38 today",    icon: Users,         color: "text-green-600 bg-green-50" },
  { label: "Pending Review", value: "34",     change: "Needs action", icon: AlertTriangle, color: "text-yellow-600 bg-yellow-50" },
  { label: "Reports",        value: "7",      change: "Open",         icon: Flag,          color: "text-red-600 bg-red-50" },
];

const ADMIN_TABS: { key: AdminTab; label: string; icon: React.ElementType }[] = [
  { key: "overview",  label: "Overview",   icon: LayoutDashboard },
  { key: "pending",   label: "Pending",    icon: AlertTriangle   },
  { key: "listings",  label: "Listings",   icon: ClipboardList   },
  { key: "users",     label: "Users",      icon: Users           },
  { key: "reports",   label: "Reports",    icon: Flag            },
];

export function AdminDashboardPage() {
  const [tab,         setTab]         = useState<AdminTab>("overview");
  const [pendingAds,  setPendingAds]  = useState(PENDING_ADS);
  const [allAds,      setAllAds]      = useState(ALL_ADS);
  const [users,       setUsers]       = useState(MOCK_USERS);
  const [reports,     setReports]     = useState(REPORTS);
  const [search,      setSearch]      = useState("");

  function approveAd(id: string) {
    setPendingAds((prev) => prev.filter((a) => a.id !== id));
    setAllAds((prev) => prev.map((a) => a.id === id ? { ...a, status: "active" } : a));
  }
  function rejectAd(id: string) {
    setPendingAds((prev) => prev.filter((a) => a.id !== id));
    setAllAds((prev) => prev.filter((a) => a.id !== id));
  }
  function removeAd(id: string) {
    setAllAds((prev) => prev.filter((a) => a.id !== id));
  }
  function toggleVerify(id: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, verified: !u.verified } : u));
  }
  function toggleBan(id: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, banned: !u.banned } : u));
  }
  function dismissReport(id: string) {
    setReports((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6]">

      {/* ── Admin header ── */}
      <div className="bg-gray-900 px-4 py-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#0052CC] flex items-center justify-center">
          <span className="text-white font-bold text-xs">LM</span>
        </div>
        <div className="flex-1">
          <h1 className="text-white font-bold text-sm">LiberiaMarket Admin</h1>
          <p className="text-gray-400 text-xs">Control Panel</p>
        </div>
        <button className="relative p-2 text-gray-400 hover:text-white">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
          <span className="text-gray-300 text-xs font-bold">A</span>
        </div>
      </div>

      {/* ── Tab navigation ── */}
      <div className="bg-white border-b border-gray-200 sticky top-14 z-20">
        <div className="max-w-7xl mx-auto flex overflow-x-auto">
          {ADMIN_TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                tab === key
                  ? "border-[#0052CC] text-[#0052CC]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={15} />
              {label}
              {key === "pending" && pendingAds.length > 0 && (
                <span className="ml-1 bg-yellow-100 text-yellow-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {pendingAds.length}
                </span>
              )}
              {key === "reports" && reports.length > 0 && (
                <span className="ml-1 bg-red-100 text-red-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {reports.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">

        {/* ══════════════════════════════════════════════════════════════
            OVERVIEW
            ══════════════════════════════════════════════════════════════ */}
        {tab === "overview" && (
          <div className="space-y-5">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {OVERVIEW_STATS.map(({ label, value, change, icon: Icon, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{value}</div>
                  <div className="text-sm text-gray-500">{label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{change}</div>
                </div>
              ))}
            </div>

            {/* Recent activity */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <TrendingUp size={16} className="text-[#0052CC]" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {[
                  { icon: "🆕", text: "New ad posted: 'Samsung Galaxy A54'", time: "2 min ago" },
                  { icon: "✅", text: "Ad approved: 'Toyota Corolla 2018'",  time: "15 min ago" },
                  { icon: "👤", text: "New user registered: Rachel Toe",       time: "1 h ago" },
                  { icon: "🚨", text: "Ad reported: 'Suspicious iPhone deal'", time: "2 h ago" },
                  { icon: "⭐", text: "Ad promoted: '3BR House Congo Town'",   time: "3 h ago" },
                ].map(({ icon, text, time }, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="text-base">{icon}</span>
                    <span className="flex-1 text-gray-700">{text}</span>
                    <span className="text-xs text-gray-400 shrink-0">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Review Pending",  icon: AlertTriangle, href: "#",  color: "bg-yellow-500" },
                { label: "Manage Users",    icon: Users,         href: "#",  color: "bg-[#0052CC]"  },
                { label: "View Reports",    icon: Flag,          href: "#",  color: "bg-red-500"    },
                { label: "Settings",        icon: Settings,      href: "#",  color: "bg-gray-600"   },
              ].map(({ label, icon: Icon, color }) => (
                <button
                  key={label}
                  onClick={() => {
                    if (label === "Review Pending") setTab("pending");
                    if (label === "Manage Users") setTab("users");
                    if (label === "View Reports") setTab("reports");
                  }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow active:scale-95"
                >
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            PENDING ADS
            ══════════════════════════════════════════════════════════════ */}
        {tab === "pending" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">Pending Review</h2>
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">
                {pendingAds.length} pending
              </span>
            </div>

            {pendingAds.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <CheckCircle size={40} className="text-green-400 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">All caught up! No pending ads.</p>
              </div>
            ) : (
              pendingAds.map((ad) => {
                const { usd, lrd } = formatDualCurrency(ad.priceUSD);
                return (
                  <div key={ad.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="flex gap-3 p-4">
                      <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        <Image src={ad.imageUrl} alt={ad.title} fill className="object-cover" sizes="96px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{ad.title}</h3>
                        <div className="flex gap-1.5 mt-1 items-baseline">
                          <span className="text-sm font-bold text-[#0052CC]">{usd}</span>
                          <span className="text-xs text-gray-400">{lrd}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          📍 {ad.city ?? ad.county} · {ad.sellerName}
                          {ad.sellerVerified && <ShieldCheck size={11} className="inline ml-1 text-[#0052CC]" />}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          Submitted {new Date(ad.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex border-t border-gray-50">
                      <button
                        onClick={() => approveAd(ad.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-green-700 bg-green-50 hover:bg-green-100 transition-colors"
                      >
                        <CheckCircle size={15} /> Approve
                      </button>
                      <button
                        onClick={() => rejectAd(ad.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                      >
                        <XCircle size={15} /> Reject
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            ALL LISTINGS
            ══════════════════════════════════════════════════════════════ */}
        {tab === "listings" && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-gray-200">
                <Search size={14} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search listings…"
                  className="bg-transparent text-sm flex-1 outline-none"
                />
              </div>
            </div>

            {allAds
              .filter((a) => !search || a.title.toLowerCase().includes(search.toLowerCase()))
              .map((ad) => {
                const { usd } = formatDualCurrency(ad.priceUSD);
                return (
                  <div
                    key={ad.id}
                    className={`bg-white rounded-2xl border shadow-sm p-3 flex items-center gap-3 ${
                      ad.flagged ? "border-red-200 bg-red-50" : "border-gray-100"
                    }`}
                  >
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <Image src={ad.imageUrl} alt={ad.title} fill className="object-cover" sizes="56px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900 truncate">{ad.title}</h3>
                        {ad.flagged && <Flag size={12} className="text-red-500 shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-[#0052CC]">{usd}</span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                          ad.status === "active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {ad.status}
                        </span>
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                          <Eye size={10} /> {ad.views}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{ad.sellerName} · {ad.city ?? ad.county}</p>
                    </div>
                    <button
                      onClick={() => removeAd(ad.id)}
                      className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                );
              })}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            USERS
            ══════════════════════════════════════════════════════════════ */}
        {tab === "users" && (
          <div className="space-y-3">
            <h2 className="font-bold text-gray-900">User Management</h2>
            {users.map((user) => (
              <div
                key={user.id}
                className={`bg-white rounded-2xl border shadow-sm p-4 ${
                  user.banned ? "opacity-60 border-red-200" : "border-gray-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EBF2FF] flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-[#0052CC]">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-gray-900 text-sm">{user.name}</span>
                      {user.verified && <ShieldCheck size={13} className="text-[#0052CC]" />}
                      {user.banned && <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-bold">Banned</span>}
                    </div>
                    <p className="text-xs text-gray-500">{user.phone} · {user.ads} ads · Since {user.joined}</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                  <button
                    onClick={() => toggleVerify(user.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                      user.verified
                        ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        : "bg-[#EBF2FF] text-[#0052CC] hover:bg-blue-100"
                    }`}
                  >
                    {user.verified ? <ShieldOff size={12} /> : <ShieldCheck size={12} />}
                    {user.verified ? "Unverify" : "Verify"}
                  </button>
                  <button
                    onClick={() => toggleBan(user.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                      user.banned
                        ? "bg-green-50 text-green-700 hover:bg-green-100"
                        : "bg-red-50 text-red-600 hover:bg-red-100"
                    }`}
                  >
                    <UserCheck size={12} />
                    {user.banned ? "Unban" : "Ban"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            REPORTS
            ══════════════════════════════════════════════════════════════ */}
        {tab === "reports" && (
          <div className="space-y-3">
            <h2 className="font-bold text-gray-900">Reports Queue</h2>
            {reports.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                <CheckCircle size={40} className="text-green-400 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No open reports.</p>
              </div>
            ) : (
              reports.map((report) => (
                <div key={report.id} className="bg-white rounded-2xl border border-red-100 shadow-sm p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                      <Flag size={16} className="text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{report.listingTitle}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Reported by <strong>{report.reporterName}</strong> · {report.createdAt}
                      </p>
                      <p className="text-xs text-red-600 mt-1 font-medium">Reason: {report.reason}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                    <button
                      onClick={() => { removeAd(report.listingId); dismissReport(report.id); }}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={12} /> Remove Ad
                    </button>
                    <button
                      onClick={() => dismissReport(report.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <CheckCircle size={12} /> Dismiss
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
