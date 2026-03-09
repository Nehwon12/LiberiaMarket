"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MOCK_LISTINGS } from "@/lib/data";
import { formatDualCurrency } from "@/lib/currency";
import { ArrowLeft, Send, Phone, ShieldCheck, MoreVertical } from "lucide-react";

interface Message {
  id: string;
  text: string;
  from: "me" | "them";
  time: string;
}

const INITIAL_MESSAGES: Message[] = [
  { id: "1", text: "Hello! I'm interested in your listing.",       from: "me",   time: "10:00" },
  { id: "2", text: "Hi! Yes it's still available. Are you in Monrovia?", from: "them", time: "10:02" },
  { id: "3", text: "Yes I am. Is the price negotiable?",           from: "me",   time: "10:05" },
  { id: "4", text: "We can discuss. When can you come see it?",    from: "them", time: "10:07" },
];

interface Props { threadId: string }

export function MessagesPage({ threadId }: Props) {
  const listing = MOCK_LISTINGS.find((l) => l.id === threadId) ?? MOCK_LISTINGS[0];
  const { usd, lrd } = formatDualCurrency(listing.priceUSD);

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input,    setInput]    = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    const text = input.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString("en-LR", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: Date.now().toString(), text, from: "me", time: now }]);
    setInput("");

    // Mock auto-reply after 1 second
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), text: "Thanks for your message! I'll get back to you shortly.", from: "them", time: now },
      ]);
    }, 1000);
  }

  const waMessage = encodeURIComponent(`Hi, I'm interested in your listing:\n*${listing.title}*\nPrice: ${usd} / ${lrd}`);
  const waHref = `https://wa.me/${listing.sellerPhone.replace(/\D/g, "")}?text=${waMessage}`;

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] bg-[#F3F4F6]">

      {/* ── Header ── */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        {/* Seller row */}
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/dashboard" className="p-1.5 rounded-xl hover:bg-gray-100 shrink-0">
            <ArrowLeft size={20} className="text-gray-700" />
          </Link>
          <div className="w-9 h-9 rounded-full bg-[#EBF2FF] flex items-center justify-center shrink-0">
            <span className="text-sm font-bold text-[#0052CC]">{listing.sellerName.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-gray-900 text-sm">{listing.sellerName}</span>
              {listing.sellerVerified && <ShieldCheck size={13} className="text-[#0052CC]" />}
            </div>
            <span className="text-xs text-green-500 font-medium">Online</span>
          </div>
          <a href={`tel:${listing.sellerPhone}`} className="p-2 rounded-xl hover:bg-gray-100">
            <Phone size={18} className="text-gray-600" />
          </a>
          <button className="p-2 rounded-xl hover:bg-gray-100">
            <MoreVertical size={18} className="text-gray-600" />
          </button>
        </div>

        {/* Listing preview strip */}
        <Link href={`/listings/${listing.id}`}>
          <div className="flex items-center gap-3 mx-4 mb-3 bg-[#EBF2FF] rounded-xl px-3 py-2 border border-blue-100">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
              <Image src={listing.imageUrl} alt={listing.title} fill className="object-cover" sizes="40px" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">{listing.title}</p>
              <p className="text-xs font-bold text-[#0052CC]">{usd} <span className="text-gray-400 font-normal">{lrd}</span></p>
            </div>
            <span className="text-[10px] text-[#0052CC] font-medium shrink-0">View →</span>
          </div>
        </Link>
      </div>

      {/* ── Message thread ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Date divider */}
        <div className="text-center">
          <span className="text-xs bg-white text-gray-400 px-3 py-1 rounded-full border border-gray-100 shadow-sm">
            Today
          </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[78%] ${msg.from === "me" ? "items-end" : "items-start"} flex flex-col gap-0.5`}>
              <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.from === "me"
                  ? "bg-[#0052CC] text-white rounded-br-md"
                  : "bg-white text-gray-800 border border-gray-100 rounded-bl-md"
              }`}>
                {msg.text}
              </div>
              <span className="text-[10px] text-gray-400 px-1">{msg.time}</span>
            </div>
          </div>
        ))}

        {/* WhatsApp suggestion */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 text-center">
          <p className="text-xs text-gray-500 mb-2">Continue on WhatsApp for faster replies</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-semibold px-4 py-2 rounded-xl"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Open WhatsApp
          </a>
        </div>

        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ── */}
      <div className="bg-white border-t border-gray-200 px-4 py-3 pb-safe">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center bg-gray-100 rounded-2xl px-4 py-2.5 gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message…"
              className="bg-transparent flex-1 text-sm outline-none"
            />
          </div>
          <button
            onClick={send}
            disabled={!input.trim()}
            className="w-11 h-11 rounded-full bg-[#0052CC] disabled:bg-gray-200 flex items-center justify-center transition-colors shadow-sm active:scale-90"
          >
            <Send size={16} className={input.trim() ? "text-white" : "text-gray-400"} />
          </button>
        </div>
      </div>
    </div>
  );
}
