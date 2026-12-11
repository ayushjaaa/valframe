"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Company name from ?for=, limited to plain company-name characters. */
function readCompany() {
  const raw = new URLSearchParams(window.location.search).get("for") ?? "";
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/[^\p{L}\p{N} &.'-]/gu, "")
    .trim()
    .slice(0, 60);
}

/**
 * Personal line for prospects we've just called. Send them the link as
 * /start?for=Acme%20Vape and the hero greets them by company name.
 * Read on the client (empty on the server) so the page itself stays static.
 */
export default function CallGreeting() {
  const company = useSyncExternalStore(noop, readCompany, () => "");
  if (!company) return null;
  return (
    <p className="text-[16px] font-medium md:text-[18px]">
      Hi {company}, here’s the portal we talked about on the call.
    </p>
  );
}
