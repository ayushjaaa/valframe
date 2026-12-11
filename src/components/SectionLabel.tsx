/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "./motion";

/**
 * "ABOUT US" label with the grey rule. The red rule starts at the Figma's
 * partial width and fills to 100% as you scroll through the label's section.
 */
export default function SectionLabel({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // red rule's resting width from the design (372/838 and 270/580)
  const base = wide ? 0.444 : 0.4655;

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    let raf = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the section reaches the top quarter of the screen and
      // finishes as the section's end passes ~65% down the screen
      const p = Math.min(1, Math.max(0, (vh * 0.25 - rect.top) / Math.max(1, rect.height - vh * 0.4)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`flex w-full flex-col gap-5 ${wide ? "max-w-[838px]" : "max-w-[580px]"}`}
    >
      <Reveal as="p" variant="up" className="font-display text-[26px] leading-[1.2] uppercase">
        {children}
      </Reveal>
      <div className="relative h-0 w-full">
        <Reveal variant="line" className="absolute inset-0" delay={100}>
          <img
            alt=""
            src={wide ? "/img/line-838.svg" : "/img/line-580.svg"}
            className="absolute top-[-2px] left-0 block h-[2px] w-full max-w-none"
          />
          <img
            alt=""
            src={wide ? "/img/line-372-red.svg" : "/img/line-270-red.svg"}
            className="absolute top-[-2px] left-0 block h-[2px] w-full max-w-none origin-left"
            style={
              { transform: `scaleX(calc(${base} + ${1 - base} * var(--p, 0)))` } as CSSProperties
            }
          />
        </Reveal>
      </div>
    </div>
  );
}
