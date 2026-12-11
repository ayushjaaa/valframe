"use client";

import { useState } from "react";
import { Reveal } from "./motion";

/*
 * "Today vs. with your portal". The visitor picks how they take orders today
 * (WhatsApp, or an old portal) and sees the same order in the new portal.
 * Illustrations, not real data.
 */

type Msg = { from: string; text?: string; voice?: string; time: string };

const chat: Msg[] = [
  { from: "Mike · Smoke Hub", text: "hey need 2 boxes mango ice 5000, 3 blue razz and the new grape one??", time: "11:42 PM" },
  { from: "Mike · Smoke Hub", text: "also 1 more case of the 50mg salts", time: "11:43 PM" },
  { from: "Sara · Vape Corner", voice: "0:47", time: "11:51 PM" },
  { from: "Mike · Smoke Hub", text: "wait make the grape 2 not 1", time: "12:06 AM" },
  { from: "Dev · Cloud 9", text: "did u get my order from yesterday?? still not here", time: "7:58 AM" },
];

const order = [
  { item: "Mango Ice · 5000 puffs", qty: "2 boxes" },
  { item: "Blue Razz · 5000 puffs", qty: "3 boxes" },
  { item: "Grape Ice · 5000 puffs", qty: "2 boxes" },
  { item: "Nic Salt 50mg", qty: "1 case" },
];

// listings on a typical basic store: one product per flavour and pack size
const oldListings = [
  "Mango Ice 5000 Puffs – Single",
  "Mango Ice 5000 Puffs – Box of 10",
  "Blue Razz 5000 Puffs – Single",
  "Blue Razz 5000 Puffs – Box of 10",
  "Grape Ice 5000 Puffs – Single",
];

const modes = {
  whatsapp: {
    tab: "On WhatsApp / phone",
    beforeTitle: "Orders on WhatsApp",
    afterTag: "With your portal",
    before: ["Orders spread across chats, calls and voice notes", "Someone re-types every order by hand", "One typo and the wrong flavour ships"],
    after: ["Every order arrives typed and complete", "Exact flavours, strengths and quantities", "Placed any time, even at 11:42 PM"],
  },
  portal: {
    tab: "Already have a portal",
    beforeTitle: "A basic online store",
    afterTag: "After the upgrade",
    before: [
      "Every flavour is its own listing, so retailers scroll page after page",
      "No reorder or invoices, so retailers still message you",
      "Same prices for everyone, with no approvals or regional pricing",
    ],
    after: ["Every flavour on one page", "Repeat past orders and download invoices", "Approved accounts with regional prices"],
  },
} as const;
type Mode = keyof typeof modes;

function Points({ items, good }: { items: string[]; good?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-[16px] leading-[1.35] md:text-[17px]">
          <span
            aria-hidden
            className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[12px] font-bold text-white ${
              good ? "bg-[#16a34a]" : "bg-brand"
            }`}
          >
            {good ? "✓" : "✕"}
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

function ChatMock() {
  return (
    <div
      role="img"
      aria-label="A WhatsApp chat full of late-night orders from different retailers, including a voice note and a correction"
      className="overflow-hidden rounded-[24px] border-[6px] border-black bg-[#efeae2] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
    >
      <div aria-hidden className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3 text-white">
        <span className="flex size-9 items-center justify-center rounded-full bg-[#25d366] text-[15px] font-bold text-[#1f2c34]">W</span>
        <div className="flex flex-col leading-tight">
          <span className="text-[15px] font-medium">Orders</span>
          <span className="text-[12px] text-white/60">23 unread messages</span>
        </div>
        <span className="ml-auto rounded-full bg-[#25d366] px-2 py-0.5 text-[12px] font-bold text-[#1f2c34]">23</span>
      </div>
      <div aria-hidden className="flex flex-col gap-2 p-3 md:p-4">
        {chat.map((m, i) => (
          <Reveal key={i} delay={150 + i * 140} className="max-w-[88%] self-start rounded-[12px] rounded-tl-[4px] bg-white px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
            <p className="text-[12px] font-medium text-[#0f766e]">{m.from}</p>
            {m.text && <p className="text-[14px] leading-[1.3] text-black/85">{m.text}</p>}
            {m.voice && (
              <p className="flex items-center gap-2 py-1 text-[13px] text-black/60">
                <span className="flex size-7 items-center justify-center rounded-full bg-[#25d366] text-[11px] text-white">▶</span>
                <span className="h-[3px] w-28 rounded-full bg-black/15" />
                {m.voice}
              </p>
            )}
            <p className="text-right text-[11px] text-black/40">{m.time}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function OldPortalMock() {
  return (
    <div
      role="img"
      aria-label="A basic wholesale store: page 7 of 42, every flavour and pack size listed as a separate product, and a note saying to contact a rep for wholesale prices"
      className="overflow-hidden rounded-[14px] border border-black/15 bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
    >
      <div aria-hidden className="flex items-center gap-2 border-b border-black/10 bg-[#e9e9e9] px-3 py-2.5">
        {[0, 1, 2].map((d) => (
          <span key={d} className="size-2.5 rounded-full bg-black/20" />
        ))}
        <span className="ml-2 truncate rounded-[4px] bg-white px-2 py-0.5 text-[12px] text-black/50">yourstore.com/products?page=7</span>
      </div>
      <div aria-hidden className="bg-[#2c4f8c] px-4 py-2.5 text-[13px] font-bold tracking-wide text-white">WHOLESALE STORE</div>
      <p aria-hidden className="bg-[#fff6d6] px-4 py-2 text-[12px] text-[#7a5b00]">Prices shown are retail. Contact your rep for wholesale pricing.</p>
      <ul aria-hidden className="flex flex-col px-4 py-1">
        {oldListings.map((l, i) => (
          <Reveal as="li" key={l} delay={150 + i * 110} className="flex items-center justify-between gap-3 border-b border-black/[0.07] py-2.5 text-[13px] last:border-0">
            <span className="flex items-center gap-2.5">
              <span className="size-8 shrink-0 rounded-[4px] bg-black/[0.07]" />
              {l}
            </span>
            <span className="rounded-[3px] bg-[#2c4f8c] px-2 py-1 text-[11px] font-bold text-white">ADD</span>
          </Reveal>
        ))}
      </ul>
      <div aria-hidden className="flex items-center justify-between border-t border-black/10 px-4 py-2.5 text-[12px] text-black/50">
        <span>‹ Prev</span>
        <span>Page 7 of 42</span>
        <span>Next ›</span>
      </div>
    </div>
  );
}

function OrderMock({ reorder = false }: { reorder?: boolean }) {
  return (
    <div
      role="img"
      aria-label="The same order in the portal: order 1042 from Smoke Hub, Dallas, licence verified, Texas pricing, four line items matching the chat: 2 boxes mango ice, 3 boxes blue razz, 2 boxes grape ice and 1 case of 50mg salts, ready to pack"
      className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
    >
      <div aria-hidden className="flex items-start justify-between gap-4 border-b border-black/[0.07] px-5 py-4 md:px-6">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-medium tracking-wide text-black/45 uppercase">{reorder ? "Reordered in one tap · 9:15 AM" : "New order · 11:42 PM"}</span>
          <span className="text-[20px] font-medium">#1042 · Smoke Hub</span>
          <span className="text-[14px] text-black/55">Dallas, TX</span>
        </div>
        <span className="rounded-full bg-[#16a34a]/10 px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-[#15803d]">Ready to pack</span>
      </div>
      <div aria-hidden className="flex flex-wrap gap-2 px-5 pt-4 md:px-6">
        <span className="rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium">✓ Licence verified</span>
        <span className="rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium">Texas pricing</span>
        {reorder && <span className="rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium">Repeat of #0987</span>}
        {reorder && <span className="rounded-full border border-black/10 px-3 py-1 text-[12px] font-medium">Invoice ready</span>}
      </div>
      <ul aria-hidden className="flex flex-col px-5 py-3 md:px-6">
        {order.map((o, i) => (
          <Reveal as="li" key={o.item} delay={250 + i * 120} className="flex items-center justify-between border-b border-black/[0.06] py-3 text-[15px] last:border-0">
            <span>{o.item}</span>
            <span className="rounded-[6px] bg-black/[0.05] px-2.5 py-1 font-medium whitespace-nowrap tabular-nums">{o.qty}</span>
          </Reveal>
        ))}
      </ul>
      <div aria-hidden className="flex items-center justify-between bg-black/[0.03] px-5 py-3.5 text-[13px] text-black/55 md:px-6">
        <span>{reorder ? "Same items as last month, one tap" : "Placed by the retailer · no re-typing"}</span>
        <span className="font-medium text-black">4 items</span>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [mode, setMode] = useState<Mode>("whatsapp");
  const m = modes[mode];

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <div className="flex">
        <div role="radiogroup" aria-label="How do you take orders today?" className="grid w-full grid-cols-2 gap-1 rounded-[14px] bg-black/[0.06] p-1 md:inline-grid md:w-auto">
          {(Object.keys(modes) as Mode[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={mode === k}
              onClick={() => setMode(k)}
              className={`cursor-pointer rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors duration-300 md:px-5 md:text-[15px] ${
                mode === k ? "bg-black text-white" : "text-black/60 hover:text-black"
              }`}
            >
              {modes[k].tab}
            </button>
          ))}
        </div>
      </div>

      <div key={mode} className="slide-preview grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] lg:gap-8">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-3 font-display text-[28px] leading-none uppercase md:text-[32px]">
            <span className="rounded-full bg-brand px-3 py-1.5 text-[16px] leading-none text-white">Today</span>
            {m.beforeTitle}
          </p>
          <div className="mx-auto w-full max-w-[400px] lg:mx-0">{mode === "whatsapp" ? <ChatMock /> : <OldPortalMock />}</div>
          <Points items={[...m.before]} />
        </div>

        <div aria-hidden className="flex items-center justify-center lg:h-full lg:pt-40">
          <span className="flex size-14 items-center justify-center rounded-full bg-black text-white max-lg:rotate-90">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-3 font-display text-[28px] leading-none uppercase md:text-[32px]">
            <span className="rounded-full bg-[#16a34a] px-3 py-1.5 text-[16px] leading-none text-white">{m.afterTag}</span>
            Same order
          </p>
          <OrderMock reorder={mode === "portal"} />
          <Points items={[...m.after]} good />
        </div>
      </div>
    </div>
  );
}
