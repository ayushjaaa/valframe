import { sendGAEvent } from "@next/third-parties/google";
import { getConsent } from "./consent";

/** Google Analytics 4 measurement ID (G-XXXXXXX). Empty = no tracking at all. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

/** Sends a GA4 event; does nothing until NEXT_PUBLIC_GA_ID is set and the visitor accepted analytics cookies. */
export function track(event: string, params: Record<string, string | number | boolean> = {}) {
  if (!GA_ID || typeof window === "undefined" || getConsent() !== "granted") return;
  sendGAEvent("event", event, params);
}
