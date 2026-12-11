/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  photo: string;
  alt: string;
  /** "cutout" = transparent PNG that breaks out of the card; "photo" = framed image */
  kind: "cutout" | "photo";
};

// The second entry is placeholder copy — replace with a real client quote.
const testimonials: Testimonial[] = [
  {
    quote: "Every creative detail was handled with immense care, resulting in something truly gorgeous.",
    name: "Katherine H.",
    role: "Product Team Lead",
    photo: "/img/testimonial-katherine.webp",
    alt: "Katherine H., smiling in a striped sweater",
    kind: "cutout",
  },
  {
    quote: "They turned a rough idea into a brand our customers recognise instantly — fast, thoughtful and fun to work with.",
    name: "Marcus O.",
    role: "Startup Founder",
    photo: "/img/testimonial-2.webp",
    alt: "Marcus O., smiling in glasses against an orange background",
    kind: "photo",
  },
];

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length),
    [],
  );

  // gentle autoplay; stops on hover/focus and for reduced-motion users
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  const current = testimonials[index];
  const next = testimonials[(index + 1) % testimonials.length];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Section id="testimonial" label="Testimonial">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Words From Our Partners"
            titleClass="lg:w-[477px]"
            copy="Discover how our collaborative design process and dedication to cultural resonance make a real difference."
          />
        </div>

        <div
          ref={regionRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!regionRef.current?.contains(e.relatedTarget as Node)) setPaused(false);
          }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end"
        >
          <Reveal variant="left" className="relative h-[600px] w-full sm:h-[700px] lg:w-[604px] lg:shrink-0">
            <figure
              key={index}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${testimonials.length}`}
              className="slide absolute inset-0"
            >
              <div className="absolute inset-x-0 top-[50px] bottom-0 overflow-clip rounded-[20px] bg-white">
                <span className="absolute top-[30px] right-[30px] font-display text-[22px] text-black/45">
                  {pad(index + 1)} / {pad(testimonials.length)}
                </span>
                <blockquote className="slide-text absolute top-[30px] left-[30px] w-[42%] text-[18px] leading-[1.2] text-black/60 capitalize sm:w-[262px] sm:text-[20px]">
                  {current.quote}
                </blockquote>
                <figcaption className="slide-text absolute bottom-[30px] left-[30px] z-10 flex flex-col gap-3.5 leading-[1.2] whitespace-nowrap capitalize [--slide-delay:120ms]">
                  <span className="text-[28px] font-medium">{current.name}</span>
                  <span className="text-[18px] text-black/60">{current.role}</span>
                </figcaption>
                {current.kind === "photo" && (
                  <div className="slide-photo absolute right-0 bottom-0 h-[72%] w-[56%] overflow-hidden rounded-tl-[20px]">
                    <img alt={current.alt} src={current.photo} className="size-full object-cover object-[50%_30%]" />
                  </div>
                )}
              </div>
              {current.kind === "cutout" && (
                <div className="slide-photo pointer-events-none absolute right-0 bottom-0 h-[calc(100%+15px)] w-[67%] overflow-hidden">
                  <img
                    alt={current.alt}
                    src={current.photo}
                    className="absolute top-[-24.76%] left-[-31.55%] h-[124.73%] w-[176.16%] max-w-none"
                  />
                </div>
              )}
            </figure>
          </Reveal>

          <Reveal variant="right" delay={150} className="flex w-full flex-col gap-8 lg:w-[604px] lg:pt-[50px]">
            <div className="flex items-start gap-4 sm:gap-8">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex-1 cursor-pointer transition-[opacity,transform] duration-300 hover:opacity-70 active:scale-[0.98]"
              >
                <img alt="" src="/img/btn-prev.svg" width={286} height={97} className="block h-auto w-full" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex-1 cursor-pointer transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.98]"
              >
                <img alt="" src="/img/btn-next.svg" width={286} height={102} className="block h-auto w-full" />
              </button>
            </div>

            {/* preview of the next testimonial — click to jump to it */}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Show testimonial from ${next.name}`}
              className="group relative h-[400px] w-full cursor-pointer overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#f9f9f9_0%,#fbdfdf_141.94%)] text-left sm:h-[516px]"
            >
              <img
                key={next.photo}
                alt=""
                src={next.photo}
                className={`slide-preview absolute transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                  next.kind === "photo"
                    ? "inset-0 size-full object-cover object-[50%_30%]"
                    : "bottom-0 left-1/2 h-[105%] w-auto max-w-none -translate-x-1/2 object-contain"
                }`}
              />
              <span className="absolute bottom-5 left-5 flex items-center gap-3 rounded-[30px] bg-white px-5 py-3 text-[15px] leading-none font-medium text-black">
                Up next: {next.name}
                <img alt="" src="/img/arrow-right-black.svg" width={20} height={20} className="size-5 transition-transform group-hover:translate-x-0.5" />
              </span>
              {!paused && (
                <span
                  key={`bar-${index}`}
                  aria-hidden
                  className="autoplay-bar absolute inset-x-0 top-0 h-[3px] origin-left bg-brand"
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              )}
            </button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
