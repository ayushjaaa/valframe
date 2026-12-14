/* eslint-disable @next/next/no-img-element */
import { ContactButton } from "./contact";
import { Reveal, TextReveal } from "./motion";
import { ArrowButton, Section } from "./ui";
import { site } from "@/site";

// What happens after someone gets in touch — takes the guesswork out of reaching out.
const next = [
  { n: "01", title: "Tell us about your project", copy: "Fill in a short form — two minutes, no long brief needed." },
  { n: "02", title: "We reply within 24 hours", copy: "A real person reads it and books a time that suits you." },
  { n: "03", title: "Free call & proposal", copy: "We talk it through, then send a clear plan, timeline and price." },
];

export default function StartCta() {
  return (
    <Section id="start" className="lg:pt-0!">
      <Reveal className="relative overflow-hidden rounded-[20px] bg-black p-8 text-white md:p-[50px]">
        <img
          aria-hidden
          alt=""
          src="/img/asterisk.svg"
          width={220}
          height={220}
          className="pointer-events-none absolute -top-16 -right-16 size-[220px] animate-[spin_20s_linear_infinite] opacity-20"
        />
        <div className="relative flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="flex max-w-[520px] flex-col gap-6">
            <TextReveal
              parts={["Not sure where", { text: "to start?", className: "text-brand" }]}
              className="font-display text-[56px] leading-[1.05] uppercase md:text-[80px]"
            />
            <p className="text-[18px] leading-[1.35] text-white/70 md:text-[20px]">
              Book a free 15-minute call. No pressure — we’ll tell you honestly what you need, and whether we’re the
              right fit.
            </p>
            {site.generalBookingUrl ? (
              <ArrowButton
                variant="white"
                href={site.generalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start"
              >
                Book 15 Min Call With Us
              </ArrowButton>
            ) : (
              <ContactButton variant="white" className="self-start">
                Book 15 Min Call With Us
              </ContactButton>
            )}
          </div>

          <ol className="flex flex-col gap-4 lg:w-[480px] lg:shrink-0">
            {next.map((s, i) => (
              <Reveal as="li" key={s.n} delay={150 + i * 120}>
                <div className="group flex gap-5 rounded-[16px] border border-white/15 p-5 transition-colors duration-500 hover:border-brand hover:bg-brand">
                  <span className="font-display text-[32px] leading-none text-brand transition-colors duration-500 group-hover:text-white">{s.n}</span>
                  <div className="flex flex-col gap-1.5 leading-[1.25]">
                    <p className="text-[20px] font-medium">{s.title}</p>
                    <p className="text-[16px] text-white/65">{s.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}
