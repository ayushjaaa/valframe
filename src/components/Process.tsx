/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

const steps = [
  {
    n: "01",
    title: "Discover",
    time: "Week 1",
    copy: "A free call to understand your business, customers and goals — then we dig into your market.",
    get: ["Discovery call", "Competitor review", "Clear project brief"],
  },
  {
    n: "02",
    title: "Define",
    time: "Week 1–2",
    copy: "We agree on the strategy, scope and creative direction before a single pixel is designed.",
    get: ["Strategy & positioning", "Moodboard / direction", "Fixed timeline & price"],
  },
  {
    n: "03",
    title: "Design & Build",
    time: "Week 2–6",
    copy: "We design and build in rounds, sharing progress every week so you always know where things stand.",
    get: ["Designs to review", "Two revision rounds", "Weekly updates"],
  },
  {
    n: "04",
    title: "Launch & Grow",
    time: "Ongoing",
    copy: "We launch, measure what’s working and keep improving so the work grows with your brand.",
    get: ["Launch & handover", "Training for your team", "30 days of support"],
  },
];

const promises = ["One point of contact", "No hidden costs", "You own everything we make"];

/** Background tint for the whole section, one per stage — gets warmer as you near launch. */
const stageTints = ["#ffffff", "#fdf1ef", "#fbe2df", "#f7d1cc"];

export default function Process() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const mid = window.innerHeight * 0.45;
      let closest = 0;
      let minDist = Infinity;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - mid);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActive(closest);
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
      className="transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ backgroundColor: stageTints[active] }}
    >
      <Section id="process" label="How We Work">
        <div className="flex flex-col gap-[60px]">
          <div className="flex flex-col gap-10">
            <SectionIntro
              title="A clear process, bold results."
              titleClass="lg:w-[640px]"
              copy="Four simple stages — you’ll always know what’s happening, what’s next and what you’ll get."
            />
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
            {/* Sticky timeline rail (desktop only) — fills in and relabels as the matching card scrolls past centre. */}
            <div className="hidden lg:sticky lg:top-32 lg:block lg:h-fit lg:w-[220px] lg:shrink-0">
              <ol className="flex flex-col">
                {steps.map((s, i) => (
                  <li key={s.n} className="relative flex items-start gap-4 pb-14 last:pb-0">
                    {i < steps.length - 1 && (
                      <span className="absolute top-6 left-[11px] h-[calc(100%-24px)] w-[2px] bg-black/10">
                        <span
                          className="absolute inset-x-0 top-0 w-full bg-brand transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{ height: active > i ? "100%" : "0%" }}
                        />
                      </span>
                    )}
                    <span
                      className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-medium transition-colors duration-500 ${
                        active >= i ? "border-brand bg-brand text-white" : "border-black/20 bg-white text-black/40"
                      }`}
                    >
                      {active > i ? "✓" : i + 1}
                    </span>
                    <div className="flex flex-col pt-0.5">
                      <span
                        className={`text-[13px] leading-none font-medium tracking-wide uppercase transition-colors duration-500 ${
                          active === i ? "text-brand" : "text-black/40"
                        }`}
                      >
                        {s.time}
                      </span>
                      <span
                        className={`text-[20px] font-medium transition-colors duration-500 ${
                          active >= i ? "text-black" : "text-black/30"
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Mobile / tablet progress bar + stacked stage cards, sharing one column so the
                bar's sticky container spans the full scroll range instead of just its own height. */}
            <div className="flex-1">
              <div className="sticky top-20 z-10 mb-6 flex items-center gap-2 rounded-full bg-white/80 p-2 shadow-sm backdrop-blur lg:hidden">
                {steps.map((s, i) => (
                  <div key={s.n} className="flex flex-1 flex-col items-center gap-1.5">
                    <span
                      className={`h-1.5 w-full rounded-full transition-colors duration-500 ${
                        active >= i ? "bg-brand" : "bg-black/10"
                      }`}
                    />
                    <span
                      className={`text-[11px] leading-none font-medium transition-colors duration-500 ${
                        active === i ? "text-brand" : "text-black/40"
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                ))}
              </div>

              <ol className="flex flex-col gap-8">
              {steps.map((s, i) => (
                <li key={s.n} ref={(el) => { cardRefs.current[i] = el; }}>
                  <div
                    className={`flex min-h-[260px] flex-col gap-8 rounded-[20px] p-[30px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-[300px] lg:flex-row lg:items-start lg:gap-14 ${
                      active === i ? "bg-brand text-white" : "bg-white"
                    }`}
                  >
                    <span className="font-display text-[56px] leading-[1.15] tracking-[-1.12px] lg:w-[110px] lg:shrink-0">
                      {s.n}
                    </span>
                    <div className="flex max-w-[560px] flex-1 flex-col gap-3 leading-[1.2]">
                      <span
                        className={`self-start rounded-[30px] border px-3 py-1.5 text-[13px] leading-none font-medium transition-colors duration-500 ${
                          active === i ? "border-white/50" : "border-black/15"
                        }`}
                      >
                        {s.time}
                      </span>
                      <h3 className="text-[26px] font-medium">{s.title}</h3>
                      <p
                        className={`text-[18px] transition-colors duration-500 ${
                          active === i ? "text-white/80" : "text-black/60"
                        }`}
                      >
                        {s.copy}
                      </p>
                    </div>
                    <div
                      className={`flex max-w-[280px] flex-col gap-3 border-t pt-5 transition-colors duration-500 lg:max-w-none lg:flex-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14 ${
                        active === i ? "border-white/25" : "border-black/10"
                      }`}
                    >
                      <p
                        className={`text-[13px] leading-none font-medium tracking-wide uppercase transition-colors duration-500 ${
                          active === i ? "text-white/60" : "text-black/40"
                        }`}
                      >
                        You get
                      </p>
                      <ul className="flex flex-col gap-2 text-[16px] leading-[1.2]">
                        {s.get.map((g) => (
                          <li key={g} className="flex items-center gap-2.5">
                            <span
                              className={`size-1.5 shrink-0 rounded-full transition-colors duration-500 ${
                                active === i ? "bg-white" : "bg-brand"
                              }`}
                            />
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
              </ol>
            </div>
          </div>

          <Reveal as="ul" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[16px] font-medium md:text-[18px]">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <img alt="" src="/img/asterisk.svg" width={18} height={18} className="size-[18px]" />
                {p}
              </li>
            ))}
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
