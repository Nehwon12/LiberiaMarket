"use client";

import Link from "next/link";
import {
  ShieldCheck, AlertTriangle, MapPin, CreditCard,
  MessageCircle, Phone, Eye, UserCheck, ArrowLeft
} from "lucide-react";

const BUYER_TIPS = [
  {
    icon: MapPin,
    color: "bg-blue-50 text-[#0052CC]",
    title: "Meet in a public place",
    body: "Always inspect items before paying. Meet at a busy market, bank branch, or police station. Avoid isolated locations, especially at night.",
  },
  {
    icon: Eye,
    color: "bg-green-50 text-green-600",
    title: "Inspect before you pay",
    body: "Test electronics, check vehicle documents, and verify item condition in person. Never send money before seeing the item.",
  },
  {
    icon: CreditCard,
    color: "bg-purple-50 text-purple-600",
    title: "Be wary of upfront payments",
    body: "Scammers often ask for a 'deposit' before you see the item. Legitimate sellers won't ask for payment before an in-person meeting.",
  },
  {
    icon: AlertTriangle,
    color: "bg-amber-50 text-amber-600",
    title: "Prices too good to be true",
    body: "If a brand-new iPhone is being sold for $50, it's almost certainly a scam. Compare prices with similar listings.",
  },
  {
    icon: UserCheck,
    color: "bg-teal-50 text-teal-600",
    title: "Verify the seller",
    body: "Look for the blue ✓ Verified badge. Verified sellers have had their identity confirmed by LiberiaMarket. Always check seller ratings.",
  },
  {
    icon: MessageCircle,
    color: "bg-pink-50 text-pink-600",
    title: "Use in-app messaging",
    body: "Keep conversations on the platform or WhatsApp so there is a record. Avoid switching to untraceable apps when dealing with strangers.",
  },
];

const SELLER_TIPS = [
  {
    icon: Phone,
    color: "bg-blue-50 text-[#0052CC]",
    title: "Don't share sensitive info",
    body: "Never share your National ID number, bank account details, or mobile money PIN with a potential buyer.",
  },
  {
    icon: CreditCard,
    color: "bg-green-50 text-green-600",
    title: "Confirm payment before handover",
    body: "For mobile money (Orange Money, MTN), confirm the SMS notification in your own app before releasing the item — not on the buyer's phone.",
  },
  {
    icon: AlertTriangle,
    color: "bg-amber-50 text-amber-600",
    title: "Fake payment screenshots",
    body: "Scammers send fake mobile money screenshots. Always verify in your own mobile money app, not from a screenshot sent by the buyer.",
  },
  {
    icon: Eye,
    color: "bg-red-50 text-red-600",
    title: "Watch for overpayment scams",
    body: "If someone 'accidentally' sends you more than the price and asks for a refund, it's a scam. The original payment will be reversed.",
  },
];

const EMERGENCY = [
  { label: "Liberia National Police",         number: "911" },
  { label: "LiberiaMarket Support (WhatsApp)", number: "+231 77 000 0000" },
  { label: "Anti-Corruption Commission",       number: "1400" },
];

export function SafetyPage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6]">

      {/* Hero */}
      <div
        className="px-4 py-10 text-center"
        style={{ background: "linear-gradient(135deg, #0041A8 0%, #0052CC 100%)" }}
      >
        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Stay Safe on LiberiaMarket</h1>
        <p className="text-blue-100 text-sm max-w-md mx-auto">
          We&apos;re committed to keeping our community safe. Follow these tips to protect
          yourself from scams when buying or selling.
        </p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">

        {/* Buyer tips */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            🛒 Tips for Buyers
          </h2>
          <div className="space-y-3">
            {BUYER_TIPS.map(({ icon: Icon, color, title, body }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seller tips */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            🏷️ Tips for Sellers
          </h2>
          <div className="space-y-3">
            {SELLER_TIPS.map(({ icon: Icon, color, title, body }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Red flags */}
        <section className="bg-red-50 rounded-2xl border border-red-100 p-5">
          <h2 className="text-base font-bold text-red-800 mb-3 flex items-center gap-2">
            🚨 Immediate Red Flags — Walk Away If You See These
          </h2>
          <ul className="space-y-2">
            {[
              "Seller refuses to meet in person and only communicates online",
              "Asks you to pay via gift cards (iTunes, Google Play, Amazon)",
              "Price dropped dramatically right before payment",
              "Seller claims to be abroad and will 'ship' the item",
              "Buyer sends more money than agreed and asks for a refund",
              "Request to use an unfamiliar third-party escrow website",
            ].map((flag) => (
              <li key={flag} className="flex items-start gap-2 text-sm text-red-700">
                <span className="text-red-400 mt-0.5 shrink-0">✕</span>
                {flag}
              </li>
            ))}
          </ul>
        </section>

        {/* Emergency contacts */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
            📞 Emergency Contacts
          </h2>
          <div className="space-y-3">
            {EMERGENCY.map(({ label, number }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{label}</span>
                <a
                  href={`tel:${number.replace(/\s/g, "")}`}
                  className="text-sm font-bold text-[#0052CC] hover:underline"
                >
                  {number}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Report CTA */}
        <section
          className="rounded-2xl p-6 text-center"
          style={{ background: "linear-gradient(135deg, #0041A8 0%, #0052CC 100%)" }}
        >
          <ShieldCheck size={28} className="text-white mx-auto mb-2" />
          <h2 className="text-white font-bold mb-1">Seen Something Suspicious?</h2>
          <p className="text-blue-100 text-sm mb-4">
            Report scam listings directly from the listing page, or contact our support team.
          </p>
          <a
            href="https://wa.me/2317700000000?text=I%20want%20to%20report%20a%20suspicious%20listing%20on%20LiberiaMarket"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold px-6 py-3 rounded-2xl transition-colors text-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp Support
          </a>
        </section>

        <div className="text-center pb-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-[#0052CC] font-medium hover:underline">
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
