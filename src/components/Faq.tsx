"use client";

import { useState } from "react";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most brand identity projects take 4–6 weeks and websites 6–10 weeks. We share a detailed timeline after our discovery call.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes. We love building brands from the ground up and shape our process to fit the stage and budget you are at.",
  },
  {
    q: "What do you need from us to get started?",
    a: "A short brief, access to any existing brand material, and one decision-maker who can join our key reviews.",
  },
  {
    q: "Can you support us after launch?",
    a: "Absolutely. Many clients keep us on a monthly retainer for new campaigns, design updates and site improvements.",
  },
  {
    q: "Do you work with clients outside your city?",
    a: "We work with brands worldwide — everything runs smoothly over video calls and shared workspaces.",
  },
];

export default function Faq({
  items = faqs,
  title = "Questions, answered.",
  copy = "Everything you need to know before we start building something amazing together.",
}: {
  items?: { q: string; a: string }[];
  title?: string;
  copy?: string;
} = {}) {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" label="FAQ">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title={title}
            titleClass="lg:w-[580px]"
            copy={copy}
          />
        </div>

        <ul className="flex flex-col gap-4">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q} delay={i * 80}>
                <div
                  className={`overflow-hidden rounded-[20px] transition-colors duration-500 ${
                    isOpen ? "bg-brand text-white" : "bg-white text-black"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 p-6 text-left md:px-[30px]"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="text-[20px] font-medium">{String(i + 1).padStart(2, "0")}.</span>
                      <span className="text-[20px] leading-[1.2] font-medium md:text-[26px]">{f.q}</span>
                    </span>
                    <span
                      aria-hidden
                      className={`relative flex size-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-500 ${
                        isOpen ? "rotate-45 border-white" : "border-black/20"
                      }`}
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <span className="absolute h-4 w-px bg-current" />
                    </span>
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[760px] px-6 pb-6 text-[18px] leading-[1.3] text-white/85 md:px-[30px] md:pl-[72px]">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
