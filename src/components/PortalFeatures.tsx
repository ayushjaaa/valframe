"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Feature = { icon: keyof typeof icons; title: string; copy: string };

// Simple line icons (24×24, stroke = currentColor)
const icons = {
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3",
  heart: "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z",
  file: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5",
  pin: "M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  truck: "M1 4h14v12H1zM15 9h4l3 3v4h-7M5.5 21a2 2 0 100-4 2 2 0 000 4zM18.5 21a2 2 0 100-4 2 2 0 000 4z",
  tag: "M20.6 13.4L13.4 20.6a2 2 0 01-2.8 0L2 12V2h10l8.6 8.6a2 2 0 010 2.8zM7 7h.01",
  card: "M2 5h20v14H2zM2 10h20M6 15h4",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  receipt: "M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-1 .7-3-2-3 2-3-2-3 2zM8 8h8M8 12h8M8 16h5",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  chart: "M3 3v18h18M7 16V11M12 16V7M17 16v-3",
  bell: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0",
  team: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  globe: "M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20",
  upload: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  layout: "M3 3h18v18H3zM3 9h18M9 21V9",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
} as const;

const tabs: { id: string; label: string; short: string; intro: string; features: Feature[] }[] = [
  {
    id: "retailers",
    label: "Your retailers’ dashboard",
    short: "For retailers",
    intro: "Each approved shop gets its own account to order, reorder and track everything themselves.",
    features: [
      { icon: "grid", title: "Every flavour on one page", copy: "Pick flavours and strengths from one product page instead of hunting through listings." },
      { icon: "repeat", title: "Repeat any order", copy: "Reorder a past order in one tap instead of building it again." },
      { icon: "heart", title: "Wishlists", copy: "Save products to order later." },
      { icon: "file", title: "Invoices any time", copy: "Download the invoice for every order, with the full price breakdown." },
      { icon: "pin", title: "Multiple store addresses", copy: "Shops with several locations choose where each order goes at checkout." },
      { icon: "truck", title: "Shipping worked out at checkout", copy: "Shipping is calculated before they place the order." },
      { icon: "tag", title: "Discount codes", copy: "They enter a code and the discount is applied automatically." },
      { icon: "card", title: "Pay online or manually", copy: "Card payment online, or manual payment that you collect." },
    ],
  },
  {
    id: "admin",
    label: "Your admin dashboard",
    short: "For you",
    intro: "Every order, customer and sales number in one place, so you spend less time answering questions.",
    features: [
      { icon: "receipt", title: "Every order, every price", copy: "See what each retailer ordered, when, and the exact price they paid." },
      { icon: "user", title: "Customer profile in one click", copy: "A retailer’s details, addresses and full order history on one screen." },
      { icon: "chart", title: "Sales by month, category and region", copy: "See what’s making money and where, so you can spot profit and loss early." },
      { icon: "bell", title: "Out-of-stock alerts", copy: "Get alerted when products run out of stock." },
      { icon: "team", title: "Sales reps per customer", copy: "Assign a sales rep to each retailer." },
      { icon: "eye", title: "Retailer activity", copy: "See where retailers spend their time on the portal." },
      { icon: "shield", title: "Approve retailers", copy: "Shops apply with their business licence number. You check it and approve." },
      { icon: "globe", title: "Prices by region", copy: "Each region sees its own catalogue and pricing." },
      { icon: "upload", title: "Bulk upload and edit", copy: "Add or update hundreds of products from a CSV file." },
      { icon: "layout", title: "Manage menus and content", copy: "Change menus, banners and pages yourself, from your dashboard or Shopify." },
    ],
  },
];

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={icons[name]} />
    </svg>
  );
}

/** Two-tab feature tour: what retailers get, and what the distributor gets. */
export default function PortalFeatures() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs[active];

  // arrow keys move between tabs (standard tab pattern)
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div role="tablist" aria-label="Portal features" onKeyDown={onKey} className="grid w-full grid-cols-2 gap-1 rounded-[14px] bg-black/[0.06] p-1 md:inline-grid md:w-auto md:self-start">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-[10px] px-4 py-3 text-[15px] font-medium transition-colors duration-300 md:px-6 md:text-[16px] ${
              active === i ? "bg-black text-white" : "text-black/60 hover:text-black"
            }`}
          >
            <span className="md:hidden">{t.short}</span>
            <span className="max-md:hidden">{t.label}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} key={tab.id} className="slide-preview flex flex-col gap-6">
        <p className="max-w-[640px] text-[17px] leading-[1.4] text-black/65 md:text-[19px]">{tab.intro}</p>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {tab.features.map((f) => (
            <li key={f.title} className="flex gap-4 rounded-[16px] bg-white p-4 md:p-5">
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] ${tab.id === "admin" ? "bg-black text-white" : "bg-brand/10 text-brand"}`}>
                <Icon name={f.icon} />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[17px] leading-[1.25] font-medium md:text-[18px]">{f.title}</h3>
                <p className="text-[15px] leading-[1.4] text-black/60">{f.copy}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-[14px] text-black/50">Runs on Shopify · Private login for approved retailers · Works on phone, tablet and desktop</p>
      </div>
    </div>
  );
}
