"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { getConsent, subscribeConsent } from "@/lib/consent";
import { GA_ID } from "@/lib/track";
import { site } from "@/site";

const useConsent = () => useSyncExternalStore(subscribeConsent, getConsent, () => "loading" as const);

export default function WhatsAppButton() {
  const pathname = usePathname();
  const consent = useConsent();
  if (!site.whatsapp) return null;

  // Same visibility rule as CookieConsent: shown only once a GA id exists and no choice has been made yet.
  const cookieBannerShowing = Boolean(GA_ID) && consent === null;
  // /start has its own phone-only sticky booking bar at the bottom — sit above it there.
  const clearsStickyBar = pathname?.startsWith("/start");

  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_float"
      aria-label="Chat with us on WhatsApp"
      className={`whatsapp-fab group fixed right-5 z-60 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_18px_rgba(0,0,0,0.25)] transition-[transform,bottom,opacity] hover:scale-105 md:right-7 md:bottom-7 ${
        cookieBannerShowing ? "bottom-[148px] md:bottom-5" : clearsStickyBar ? "bottom-24 lg:bottom-5" : "bottom-5"
      }`}
    >
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#25D366]/60" />
      <svg viewBox="0 0 32 32" aria-hidden className="relative size-7 fill-white">
        <path d="M16.004 3c-7.18 0-13 5.82-13 13 0 2.3.6 4.46 1.7 6.36L3 29l6.86-1.8a12.93 12.93 0 0 0 6.14 1.56h.01c7.18 0 13-5.82 13-13s-5.82-12.76-13.01-12.76Zm0 23.78h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-4.08 1.07 1.09-3.98-.26-.41a10.76 10.76 0 0 1-1.65-5.74c0-5.96 4.85-10.81 10.82-10.81 2.89 0 5.6 1.13 7.64 3.17a10.73 10.73 0 0 1 3.17 7.65c0 5.96-4.86 10.8-10.82 10.8Zm5.93-8.1c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.25-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.08 1.3 3.3c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.6-.37Z" />
      </svg>
    </a>
  );
}
