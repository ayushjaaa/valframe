/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useState } from "react";
import DesignTour, { type FocusPoint } from "./DesignTour";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

type Category = "UI/UX Design" | "Branding" | "Ecommerce";

const categories: Category[] = ["UI/UX Design", "Branding", "Ecommerce"];

type WorkItem = {
  title: string;
  category: Category;
  copy: string;
  image: string;
  href?: string;
  /** Figma-design walkthrough: shows a zoom-pan tour instead of/before a live link */
  tour?: FocusPoint[];
  /** Full-page screenshot the tour pans over, if different from the grid thumbnail */
  tourImage?: string;
};

// TODO: swap `image` for real screenshots as they're ready, and replace the
// "UI/UX Design — Project N" placeholders with real project titles.
const works: WorkItem[] = [
  {
    title: "B2B Ecommerce Portal — Gemini Distribution",
    category: "Ecommerce",
    copy: "A headless Shopify wholesale ordering portal for a vape wholesaler, with region pricing and a full admin dashboard.",
    image: "/img/work/gemini-hero.webp",
    href: "/works/gemini",
  },
  {
    title: "Branding & Visual Identity",
    category: "Branding",
    copy: "Logos, color systems and brand guidelines that give a business a consistent look everywhere it shows up.",
    image: "/img/work-1.webp",
  },
  {
    title: "UI/UX Design — Fashion Storefront Concept",
    category: "UI/UX Design",
    copy: "From Figma concept to a navigable, zoomable design walkthrough — tap the preview to see how we present every detail before a single line of code is written.",
    image: "/img/work/demo-aura-hero.png",
    tourImage: "/img/work/demo-aura-full.webp",
    href: "/works/aura-fashion",
    tour: [
      { y: 0, label: "Hero — Express Yourself" },
      { y: 13.1, label: "New Arrivals" },
      { y: 31.3, label: "Promo banner" },
      { y: 37.3, label: "Lifestyle showcase" },
      { y: 52.4, label: "New In Dresses & Jumpsuits" },
      { y: 67.1, label: "Labor Day Sale" },
      { y: 75.8, label: "Customer testimonials" },
      { y: 83, label: "Latest news" },
      { y: 93.3, label: "Newsletter & footer" },
    ],
  },
  {
    title: "UI/UX Design — Kiddos Education Platform",
    category: "UI/UX Design",
    copy: "A playful, full-page design for a kids' learning platform — warm sunset palette, built to feel fun without losing clarity.",
    image: "/img/work/education-orange-hero.webp",
    tourImage: "/img/work/education-orange-full.webp",
    tour: [
      { y: 0, label: "Hero — Play, Learn & Thrive" },
      { y: 13, label: "Learn Through Play" },
      { y: 27, label: "Quick & Easy Steps" },
      { y: 36, label: "Loved By 50K+ Families" },
      { y: 43, label: "Exciting Subjects" },
      { y: 54, label: "Beyond Learning, It's An Experience" },
      { y: 64, label: "Parent Control & Insights" },
      { y: 75, label: "Trusted By Parents, Loved By Kids" },
      { y: 85, label: "The Joy of Learning — footer" },
    ],
  },
  {
    title: "UI/UX Design — Kiddos Education Platform (Alt Theme)",
    category: "UI/UX Design",
    copy: "Same layout, re-themed in a calmer green palette — a quick look at how the design adapts to a different brand mood.",
    image: "/img/work/education-green-hero.webp",
    tourImage: "/img/work/education-green-full.webp",
    tour: [
      { y: 0, label: "Hero — Play, Learn & Thrive" },
      { y: 13, label: "Learn Through Play" },
      { y: 27, label: "Quick & Easy Steps" },
      { y: 36, label: "Loved By 50K+ Families" },
      { y: 43, label: "Exciting Subjects" },
      { y: 54, label: "Beyond Learning, It's An Experience" },
      { y: 64, label: "Parent Control & Insights" },
      { y: 75, label: "Trusted By Parents, Loved By Kids" },
      { y: 85, label: "The Joy of Learning — footer" },
    ],
  },
  {
    title: "UI/UX Design — Project 4",
    category: "UI/UX Design",
    copy: "Interfaces designed for clarity and conversion, from wireframes to polished, ready-to-build screens.",
    image: "/img/work-3.webp",
  },
  {
    title: "UI/UX Design — Project 5",
    category: "UI/UX Design",
    copy: "Interfaces designed for clarity and conversion, from wireframes to polished, ready-to-build screens.",
    image: "/img/work-2.webp",
  },
  {
    title: "UI/UX Design — Project 6",
    category: "UI/UX Design",
    copy: "Interfaces designed for clarity and conversion, from wireframes to polished, ready-to-build screens.",
    image: "/img/work-1.webp",
  },
  {
    title: "UI/UX Design — Project 7",
    category: "UI/UX Design",
    copy: "Interfaces designed for clarity and conversion, from wireframes to polished, ready-to-build screens.",
    image: "/img/work-3.webp",
  },
  {
    title: "UI/UX Design — Project 8",
    category: "UI/UX Design",
    copy: "Interfaces designed for clarity and conversion, from wireframes to polished, ready-to-build screens.",
    image: "/img/work-2.webp",
  },
];

function WorkCard({ item, delay }: { item: WorkItem; delay: number }) {
  const [tourOpen, setTourOpen] = useState(false);
  const clickable = Boolean(item.href || item.tour);

  return (
    <Reveal
      as="article"
      delay={delay}
      className={`group relative flex flex-col gap-5 rounded-[20px] bg-white p-6 md:p-8 ${clickable ? "transition-transform duration-500 hover:-translate-y-1" : ""}`}
    >
      {item.href && !item.tour && (
        <Link href={item.href} className="absolute inset-0 z-10 rounded-[20px]" aria-label={item.title} />
      )}
      {item.tour && (
        <button
          type="button"
          onClick={() => setTourOpen(true)}
          aria-label={`Open design walkthrough: ${item.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[20px]"
        />
      )}
      <div className="relative h-[220px] w-full overflow-hidden rounded-[14px] border-2 border-black/10">
        <img
          loading="lazy"
          decoding="async"
          alt={item.title}
          src={item.image}
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {item.tour && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">
            <span className="flex size-14 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
              <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
                <path d="M10 4a6 6 0 0 1 4.74 9.68l5.29 5.28-1.41 1.42-5.28-5.29A6 6 0 1 1 10 4Zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
              </svg>
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-col gap-3 leading-[1.2]">
        <p className="text-[14px] font-medium tracking-wide text-brand uppercase">{item.category}</p>
        <h3 className="text-[20px] font-bold">{item.title}</h3>
        <p className="text-[16px] text-black/60">{item.copy}</p>
      </div>

      {item.tour && tourOpen && (
        <DesignTour
          image={item.tourImage || item.image}
          alt={item.title}
          points={item.tour}
          liveHref={item.href}
          onClose={() => setTourOpen(false)}
        />
      )}
    </Reveal>
  );
}

export default function Works() {
  const [active, setActive] = useState<"All" | Category>("All");
  const filtered = active === "All" ? works : works.filter((w) => w.category === active);

  return (
    <Section id="works" label="Our Works">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Transforming brands with purpose."
            titleClass="lg:w-[665px]"
            copy="Transforming brands with purposeful execution that bridges the gap between aesthetics and growth."
          />
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap gap-2">
            {(["All", ...categories] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActive(tab)}
                aria-pressed={active === tab}
                className={`cursor-pointer rounded-[6px] border px-4 py-2 text-[14px] leading-[1.2] transition-colors ${
                  active === tab
                    ? "border-brand bg-brand text-white"
                    : "border-black/10 text-black/60 hover:border-black/30 hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <WorkCard key={item.title} item={item} delay={(i % 3) * 100} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
