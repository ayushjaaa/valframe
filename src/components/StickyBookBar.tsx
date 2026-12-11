"use client";

import { useEffect, useState } from "react";

/**
 * Phone-only bottom bar with the main CTA. Hidden while any of the `hideOn`
 * sections is on screen (e.g. the hero, which has its own button, and the booking form).
 */
export default function StickyBookBar({ href, label, hideOn }: { href: string; label: string; hideOn: string[] }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHidden(visible.size > 0);
      },
      { threshold: 0.15 },
    );
    hideOn.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hideOn.join()]);

  const external = href.startsWith("http");
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/90 p-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        tabIndex={hidden ? -1 : undefined}
        data-track="sticky_bar"
        className="flex h-12 items-center justify-center rounded-[8px] bg-brand text-[16px] font-medium text-white"
      >
        {label}
      </a>
    </div>
  );
}
