/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

const cards = [
  { title: "Featured Work", image: "/img/hero-card.webp" },
  { title: "Brand Systems", image: "/img/work-1.webp" },
  { title: "Field Structure", image: "/img/work-2.webp" },
  { title: "Chat Genius AI", image: "/img/work-3.webp" },
];

const INTERVAL_MS = 3200;

/**
 * Where a card sits in the deck, by its distance from the front.
 * 0 = front, 1 = peeking card behind (the Figma's faded back card),
 * the rest wait invisibly behind that one.
 */
function placement(pos: number): CSSProperties {
  if (pos === 0) return { transform: "none", opacity: 1, zIndex: 30 };
  if (pos === 1)
    return {
      transform: "translate(13px, 25px) rotate(-1.17deg) scale(0.97)",
      opacity: 0.2,
      zIndex: 20,
    };
  return {
    transform: "translate(26px, 48px) rotate(-2.4deg) scale(0.93)",
    opacity: 0,
    zIndex: 10,
  };
}

function Card({ title, image, front }: { title: string; image: string; front: boolean }) {
  return (
    <div className="flex items-center gap-[13px] rounded-[20px] bg-white p-2.5 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.35)]">
      <div className="h-[197px] w-[205px] shrink-0 overflow-hidden rounded-[20px]">
        <img alt="" src={image} className="size-full object-cover" />
      </div>
      <div className="flex w-[147px] flex-col items-start gap-[91px]">
        <p className="w-[111px] font-display text-[26px] leading-[1.2] uppercase">{title}</p>
        <Link
          href="/#works"
          tabIndex={front ? 0 : -1}
          className="relative flex h-[39.79px] items-center px-[14px] transition-transform hover:scale-[1.04]"
        >
          <span className="absolute top-1/2 left-[calc(50%-0.87px)] h-[39.79px] w-[136.23px] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-[-19.12%_-6.87%_-27.91%_-6.87%]">
              <img alt="" src="/img/pill.svg" className="block size-full max-w-none" />
            </span>
          </span>
          <span className="relative text-[14px] leading-[1.2] font-medium whitespace-nowrap">
            View More Details
          </span>
        </Link>
      </div>
    </div>
  );
}

/** Hero card deck: the front card slips to the back and the next one rises, on a loop. */
export default function HeroCards() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % cards.length), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  return (
    <div
      className="relative h-[234px] w-[408px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      {cards.map((c, i) => {
        const pos = (i - active + cards.length) % cards.length;
        const leaving = pos === cards.length - 1; // the card that just left the front
        return (
          <div
            key={c.title}
            aria-hidden={pos !== 0}
            className="absolute top-0 left-0 origin-bottom-left transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              ...placement(pos),
              // the outgoing card dips down as it tucks behind the deck
              ...(leaving ? { transform: "translate(18px, 70px) rotate(-3deg) scale(0.9)" } : null),
            }}
          >
            <Card title={c.title} image={c.image} front={pos === 0} />
          </div>
        );
      })}

      {/* progress dots */}
      <div className="absolute right-3 -bottom-7 flex gap-1.5" aria-hidden>
        {cards.map((c, i) => (
          <span
            key={c.title}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? "w-5 bg-brand" : "w-1.5 bg-black/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
