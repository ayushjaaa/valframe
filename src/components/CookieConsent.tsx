"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getConsent, resetConsent, setConsent, subscribeConsent } from "@/lib/consent";
import { GA_ID } from "@/lib/track";

// "loading" on the server and first paint, so the banner never flashes for people who already chose
const useConsent = () => useSyncExternalStore(subscribeConsent, getConsent, () => "loading" as const);

/** Cookie banner + Google Analytics, which only loads after "Accept". Renders nothing without a GA ID. */
export default function CookieConsent() {
  const consent = useConsent();
  if (!GA_ID || consent === "loading") return null;
  if (consent === "granted") return <GoogleAnalytics gaId={GA_ID} />;
  if (consent === "denied") return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie choice"
      className="fixed inset-x-3 bottom-3 z-50 flex flex-col gap-4 rounded-[16px] bg-black p-5 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] md:right-auto md:left-6 md:bottom-6 md:max-w-[420px]"
    >
      <p className="text-[15px] leading-[1.4] text-white/85">
        We’d like to use analytics cookies to see how people use this site. They’re only set if you accept.
        See our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      {/* equal buttons: declining must be as easy as accepting (UK ICO guidance) */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setConsent("granted", GA_ID)}
          className="h-11 flex-1 cursor-pointer rounded-[8px] border border-white/30 px-4 text-[15px] font-medium transition-colors hover:bg-white/10"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => setConsent("denied", GA_ID)}
          className="h-11 flex-1 cursor-pointer rounded-[8px] border border-white/30 px-4 text-[15px] font-medium transition-colors hover:bg-white/10"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Footer link that lets visitors change their mind. Hidden when analytics is off. */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={resetConsent} className={`cursor-pointer hover:underline ${className}`}>
      Cookie settings
    </button>
  );
}
