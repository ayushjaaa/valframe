/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import AboutHero from "@/components/AboutHero";
import Footer from "@/components/Footer";
import Process from "@/components/Process";
import StartCta from "@/components/StartCta";
import Stats from "@/components/Stats";
import Trusted from "@/components/Trusted";
import { CountUp, Reveal, TextReveal } from "@/components/motion";
import { ContactButton } from "@/components/contact";
import { Section, SectionIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Valframe is a creative studio where modern creativity meets strategic direction to build iconic brands.",
};

const values = [
  {
    tag: "Culture First",
    title: "Made to resonate",
    copy: "Every idea starts with the people it’s for, so the work feels true to them.",
  },
  {
    tag: "Craft",
    title: "Detail is the design",
    copy: "We sweat the small things — type, motion, pixels — until it feels effortless.",
  },
  {
    tag: "Scale",
    title: "Built to grow",
    copy: "Structured, scalable systems that stay solid as your brand expands.",
  },
  {
    tag: "Partnership",
    title: "One team, one goal",
    copy: "We work alongside you, sharing progress openly from kickoff to launch.",
  },
];

// Placeholder team — swap in real names, roles and photos.
const team = [
  { name: "Ayush Jaiswal", role: "Founder", photo: "/img/alex-carter-full.webp" },
  { name: "Monika Sharma", role: "Head of Design", photo: "/img/about-avatar-2.webp" },
  { name: "Harshit Kumar", role: "Technology Lead", photo: "/img/about-avatar-3.webp" },
];

function Story() {
  return (
    <Section id="story" label="Our Story" wideLabel>
      <div className="flex flex-col gap-[50px]">
        <div className="flex flex-col gap-10">
          <TextReveal
            parts={[
              "A creative studio built to turn bold ideas into",
              { text: "brands people remember.", className: "text-black/45" },
            ]}
            className="max-w-[994px] font-display text-[48px] leading-[1.1] uppercase md:text-[72px] lg:text-[90px]"
          />
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <Reveal variant="clip" className="flex flex-1 flex-col justify-between gap-12 overflow-hidden rounded-[20px] bg-white p-8 md:p-[50px]">
            <div className="flex flex-col gap-6 text-[18px] leading-[1.4] text-black/60 md:text-[20px]">
              <p className="text-[26px] leading-[1.3] font-medium text-black capitalize md:text-[34px]">
                We started Valframe to close the gap between beautiful and effective.
              </p>
              <p>
                What began as a small team of designers and developers has grown into a studio that
                partners with startups and global brands alike. We blend strategy, design and
                technology to build digital experiences that move audiences — and move the numbers.
              </p>
              <p>
                Every project is intentionally crafted for cultural resonance, designed not just to
                catch the eye but to last beyond the screen.
              </p>
            </div>
            <ContactButton className="self-start text-black!">
              Let’s Connect
            </ContactButton>
          </Reveal>

          <Reveal variant="clip" delay={200} className="group relative flex min-h-[480px] flex-1 flex-col justify-between overflow-hidden rounded-[20px] p-8 text-white md:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <img loading="lazy" decoding="async"
                alt=""
                src="/img/about-card-bg.webp"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(178deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.55)_110%)]" />
            </div>
            <div className="relative flex items-start justify-between">
              <div className="flex flex-col gap-2.5 leading-[1.2]">
                <p className="text-[60px] font-bold">
                  <CountUp value="20+" />
                </p>
                <p className="text-[16px] text-white/80 capitalize">brands worldwide</p>
              </div>
              <img loading="lazy" decoding="async" alt="" src="/img/asterisk.svg" width={50} height={50} className="block size-[50px] animate-[spin_10s_linear_infinite]" />
            </div>
            <p className="relative max-w-[460px] text-[38px] leading-[1.2] capitalize md:text-[50px]">
              Designing moments that live beyond the screen.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Values() {
  return (
    <Section id="values" label="Our Values">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="What drives every decision."
            titleClass="lg:w-[580px]"
            copy="The principles behind how we think, design and partner — on every project, big or small."
          />
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.tag} variant="blur" delay={i * 120}>
              <div
                className={`flex h-full min-h-[360px] flex-col items-start justify-between rounded-[20px] p-[30px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 ${
                  i === 1 ? "bg-[linear-gradient(180deg,#f9f9f9_0%,#fbdfdf_141.94%)]" : "border border-black/[0.06] bg-[#f2f2f2]"
                }`}
              >
                <span className="inline-flex items-center justify-center rounded-[30px] border border-black/15 px-5 py-4 text-[16px] leading-none font-medium whitespace-nowrap">
                  {v.tag}
                </span>
                <div className="flex flex-col gap-4 leading-[1.2] capitalize">
                  <p className="font-display text-[56px] leading-none text-brand">0{i + 1}</p>
                  <p className="text-[22px] font-medium">{v.title}</p>
                  <p className="text-[18px] text-black/60">{v.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Team() {
  return (
    <Section id="team" label="The Team">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="The people behind the work."
            titleClass="lg:w-[600px]"
            copy="Designers, strategists and engineers who care deeply about craft — and about your goals."
          />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 120}>
              <div className="group flex flex-col items-start gap-[60px] rounded-[20px] bg-white p-[30px] transition-colors duration-500 hover:bg-brand hover:text-white">
                <div className="flex w-full items-start justify-between">
                  <img loading="lazy" decoding="async"
                    alt={`${m.name}, ${m.role}`}
                    src={m.photo}
                    width={120}
                    height={120}
                    className="size-[120px] rounded-full bg-[#f2f2f2] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="font-display text-[26px] text-black/30 transition-colors duration-500 group-hover:text-white/60">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-col gap-2 leading-[1.2]">
                  <p className="text-[28px] font-medium">{m.name}</p>
                  <p className="text-[18px] text-black/60 transition-colors duration-500 group-hover:text-white/80">
                    {m.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

const spokes = [
  { tag: "Canada", flag: "🇨🇦" },
  { tag: "United States", flag: "🇺🇸" },
] as const;

const mapFlags = [
  { tag: "Canada", flag: "🇨🇦", left: "25.5%", top: "30%" },
  { tag: "United States", flag: "🇺🇸", left: "22.8%", top: "36.5%" },
] as const;

const partnerPoints = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 stroke-brand" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
    label: "Aligned Working Hours",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 stroke-brand" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    ),
    label: "Direct Communication",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 stroke-brand" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 2 8l10 5 10-5-10-5Z" />
        <path d="M2 13l10 5 10-5" />
      </svg>
    ),
    label: "Dedicated Delivery",
  },
] as const;

function Coverage() {
  return (
    <Section id="coverage">
      <div className="flex flex-col items-center gap-[60px]">
        <div className="flex flex-col items-center gap-6 text-center">
          <Reveal className="flex items-center gap-4">
            <span className="h-px w-10 bg-brand" />
            <span className="text-[14px] leading-none font-medium tracking-wide uppercase">How We Partner</span>
            <span className="h-px w-10 bg-brand" />
          </Reveal>

          <TextReveal
            parts={[
              "Built here. Connected",
              { text: "everywhere.", className: "text-brand" },
            ]}
            className="font-display text-[42px] leading-[1.05] uppercase md:text-[64px] lg:text-[76px]"
          />

          <Reveal as="p" delay={150} className="max-w-[640px] text-[18px] leading-[1.4] text-black/60 md:text-[20px]">
            From India to international markets, we build digital platforms around your business, with
            direct communication and aligned working hours.
          </Reveal>
        </div>

        {/* Below md the image gets too small to read — swapped for a plain stacked list. */}
        <Reveal variant="blur" className="relative hidden w-full overflow-hidden rounded-[20px] md:block">
          <img
            alt="World map connecting Canada and the United States to Valframe's team in India"
            src="/img/partner-map.png"
            className="block w-full"
          />
          {mapFlags.map((m) => (
            <span
              key={m.tag}
              className="absolute flex -translate-x-1/2 -translate-y-[calc(100%+10px)] items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[13px] leading-none font-medium whitespace-nowrap shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
              style={{ left: m.left, top: m.top }}
            >
              <span className="text-[16px] leading-none">{m.flag}</span>
              {m.tag}
            </span>
          ))}
        </Reveal>

        <Reveal variant="blur" className="flex w-full flex-col gap-3 rounded-[20px] bg-[#f6f6f4] p-4 md:hidden">
          <div className="flex items-center gap-3 rounded-[14px] bg-white p-4">
            <span className="flex size-8 items-center justify-center rounded-full bg-brand font-display text-[16px] text-white">
              V
            </span>
            <span className="text-[20px] leading-none">🇮🇳</span>
            <div className="flex flex-col leading-[1.2]">
              <span className="text-[15px] font-medium">India</span>
              <span className="text-[12px] text-black/50">Valframe HQ</span>
            </div>
          </div>
          {spokes.map((s) => (
            <div key={s.tag} className="flex items-center gap-3 rounded-[14px] bg-white p-4">
              <span className="text-[22px] leading-none">{s.flag}</span>
              <span className="text-[15px] font-medium">{s.tag}</span>
              <span className="relative ml-auto flex size-2.5 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
              </span>
            </div>
          ))}
        </Reveal>

        <Reveal className="flex w-full flex-col items-center gap-10 border-t border-black/10 pt-10 sm:flex-row sm:justify-center sm:gap-0">
          {partnerPoints.map((p, i) => (
            <div
              key={p.label}
              className={`flex items-center gap-3 px-10 ${i > 0 ? "sm:border-l sm:border-black/10" : ""}`}
            >
              {p.icon}
              <span className="text-[15px] leading-tight font-medium whitespace-nowrap uppercase">{p.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export default function AboutPage() {
  return (
    <main id="main">
      <div className="sticky top-0 z-0">
        <AboutHero />
      </div>
      <div className="relative z-10 -mt-6 rounded-t-[32px] bg-[var(--color-page)] md:-mt-8">
        <Story />
        <Stats />
        <Values />
        <Process />
        <Team />
        <Coverage />
        <Trusted />
        <StartCta />
        <Footer />
      </div>
    </main>
  );
}
