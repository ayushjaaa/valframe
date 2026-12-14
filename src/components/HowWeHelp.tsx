"use client";

import { useState } from "react";
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

const audiences = ["Startups", "Small Businesses", "Growing Brands", "E-commerce", "Personal Brands"];

// The problems clients come to us with, and what we do about each one.
const problems = [
  {
    problem: "Our website looks outdated and barely brings in enquiries.",
    outcome: "A fast, modern website built to turn visitors into leads — and easy for you to update.",
    tag: "Website",
  },
  {
    problem: "People don’t remember us, and we look like everyone else.",
    outcome: "A clear brand identity — logo, colours and type — that people recognise and trust.",
    tag: "Branding",
  },
  {
    problem: "We’re not sure how to explain what we do or who it’s for.",
    outcome: "Sharp positioning and messaging, so the right customers get it in seconds.",
    tag: "Strategy",
  },
  {
    problem: "We post and run ads, but nothing really lands.",
    outcome: "Campaigns, social content and motion designed around one idea that actually performs.",
    tag: "Content",
  },
];

export default function HowWeHelp() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="how-we-help" label="Who We Help">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Sound familiar? We fix that."
            titleClass="lg:w-[640px]"
            copy="We partner with ambitious businesses that know they should look better online — and want it to bring in real customers."
          />
          <Reveal as="ul" delay={200} className="flex flex-wrap gap-2.5">
            {audiences.map((a) => (
              <li
                key={a}
                className="rounded-[30px] border border-black/15 px-5 py-3 text-[15px] leading-none font-medium"
              >
                {a}
              </li>
            ))}
          </Reveal>
        </div>

        <ul className="flex flex-col gap-4">
          {problems.map((p, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={p.tag} delay={i * 100}>
                <div
                  className={`overflow-hidden rounded-[20px] transition-colors duration-500 ${
                    isOpen ? "bg-brand text-white" : "bg-white text-black"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`problem-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 p-6 text-left md:p-[30px]"
                  >
                    <div className="flex flex-col gap-3">
                      <span
                        className={`text-[14px] leading-none font-medium tracking-wide uppercase transition-colors duration-500 ${
                          isOpen ? "text-white/60" : "text-black/40"
                        }`}
                      >
                        The problem
                      </span>
                      <p
                        className={`text-[20px] leading-[1.3] transition-colors duration-500 md:text-[24px] ${
                          isOpen ? "text-white" : "text-black/70"
                        }`}
                      >
                        “{p.problem}”
                      </p>
                    </div>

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
                    id={`problem-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-3 px-6 pb-6 md:px-[30px] md:pb-[30px]">
                        <span className="flex items-center gap-3 text-[14px] leading-none font-medium tracking-wide uppercase">
                          <span className="text-white/70">What we do</span>
                          <span className="rounded-[30px] border border-white/40 px-3 py-1.5 text-[12px]">
                            {p.tag}
                          </span>
                        </span>
                        <p className="max-w-[760px] text-[20px] leading-[1.3] font-medium text-white md:text-[24px]">
                          {p.outcome}
                        </p>
                      </div>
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
