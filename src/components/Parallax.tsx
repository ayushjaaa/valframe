"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Shifts its layer vertically by `speed` × scroll distance. Desktop only and
 * off for reduced-motion users. Layers with the same speed stay locked together.
 */
export default function Parallax({
  speed,
  className = "",
  style,
  children,
}: {
  speed: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      const y = window.scrollY;
      // only while the hero is roughly on screen
      if (y > window.innerHeight * 1.5) return;
      el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const sync = () => {
      window.removeEventListener("scroll", onScroll);
      if (desktop.matches && !reduced.matches) {
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
      } else {
        el.style.transform = "";
      }
    };
    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`} style={style}>
      {children}
    </div>
  );
}
