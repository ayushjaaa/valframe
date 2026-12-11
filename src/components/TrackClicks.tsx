"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * One listener for the whole page: any element with data-track="<where>"
 * sends a `book_demo_click` event with that location. Also records when a
 * visitor arrived from a personalised call link (?for=...).
 */
export default function TrackClicks() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("for")) track("call_link_visit");
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (el) track("book_demo_click", { location: el.dataset.track ?? "" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
