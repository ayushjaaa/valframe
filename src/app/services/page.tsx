/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import StartCta from "@/components/StartCta";
import { Reveal, TextReveal } from "@/components/motion";
import { ContactButton } from "@/components/contact";
import { Section, SectionIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services — Valframe Web Solutions",
  description:
    "Websites, B2B ecommerce portals, UI/UX design and branding — built simply, so your business runs smoothly online.",
};

const services = [
  {
    n: "01",
    title: "Websites",
    copy: "A modern, fast business website built in Next.js — the kind of site that loads quickly and works on every screen.",
    items: ["Website design", "Website development", "Landing pages", "Hosting setup"],
    image: "/img/services-laptop.webp",
    alt: "Laptop on a desk showing a website",
  },
  {
    n: "02",
    title: "B2B Ecommerce Portals",
    copy: "A headless Shopify wholesale ordering portal, built for a distributor and the retailers who order from them.",
    items: ["Wholesale ordering", "Region pricing", "Retailer accounts", "Admin dashboard"],
    image: "/img/work-3.webp",
    alt: "Laptop showing a B2B ordering portal",
  },
  {
    n: "03",
    title: "UI/UX Design",
    copy: "The interface designed and tested before any code is written, so the final product is simple to use.",
    items: ["Wireframes", "Prototypes", "Design systems", "Usability review"],
    image: "/img/work-2.webp",
    alt: "Top-down view of a UI/UX design session at a desk",
  },
  {
    n: "04",
    title: "Branding",
    copy: "A logo and visual identity that looks consistent on your site, your packaging and everywhere else it shows up.",
    items: ["Logo design", "Visual identity", "Brand guidelines", "Social templates"],
    image: "/img/work-1.webp",
    alt: "Poster layouts being designed on a laptop",
  },
];

const plans = [
  {
    name: "Project",
    pitch: "A defined scope with a clear start and finish.",
    features: ["Fixed timeline & deliverables", "Dedicated project lead", "Two revision rounds", "Launch support"],
  },
  {
    name: "Retainer",
    pitch: "An embedded creative team, month after month.",
    features: ["Priority turnaround", "Monthly design & dev hours", "Ongoing optimisation", "Quarterly strategy reviews"],
    featured: true,
  },
  {
    name: "Partnership",
    pitch: "Long-term collaboration for ambitious brands.",
    features: ["Full studio access", "Strategy through execution", "Shared roadmap & KPIs", "Senior team on every call"],
  },
];

function ServiceDetails() {
  return (
    <Section id="what-we-do" label="What We Do">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="What we build for you."
            titleClass="lg:w-[720px] lg:text-[80px]!"
            copy="Four things, done simply: websites, B2B ordering portals, UI/UX design and branding."
            copyClass="lg:w-[415px] lg:text-right"
          />
        </div>

        <div className="flex flex-col gap-8">
          {services.map((s, i) => (
            <Reveal key={s.n} as="article" className="group grid grid-cols-1 gap-8 rounded-[20px] bg-white p-6 md:p-8 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className={`flex flex-col gap-8 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="flex items-start justify-between">
                  <span className="font-display text-[80px] leading-none text-brand md:text-[110px]">{s.n}</span>
                  <img loading="lazy" decoding="async"
                    alt=""
                    src="/img/asterisk.svg"
                    width={40}
                    height={40}
                    className="size-10 opacity-0 transition-all duration-700 group-hover:rotate-90 group-hover:opacity-100"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <TextReveal as="h3" parts={s.title} className="text-[32px] leading-[1.2] font-medium md:text-[40px]" />
                  <p className="text-[18px] leading-[1.35] text-black/60 md:text-[20px]">{s.copy}</p>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-[30px] border border-black/15 px-5 py-3 text-[15px] leading-none font-medium transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Reveal variant="clip" delay={150} className="relative h-[300px] overflow-hidden rounded-[20px] md:h-[420px]">
                <div className="absolute inset-0">
                  <img loading="lazy" decoding="async"
                    alt={s.alt}
                    src={s.image}
                    className="absolute inset-0 size-full object-cover transition-[scale] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
              </Reveal>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Engagement() {
  return (
    <Section id="engagement" label="Ways To Work">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Pick the model that fits."
            titleClass="lg:w-[560px]"
            copy="Whether you need a single launch or a long-term creative partner, we shape the engagement around you."
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 120}>
              <div
                className={`relative flex h-full flex-col gap-10 overflow-hidden rounded-[20px] p-[30px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 md:p-10 ${
                  p.featured ? "text-white" : "bg-white"
                }`}
              >
                {p.featured && (
                  <div aria-hidden className="pointer-events-none absolute inset-0">
                    <img loading="lazy" decoding="async" alt="" src="/img/about-card-bg.webp" className="absolute inset-0 size-full object-cover" />
                    <div className="absolute inset-0 bg-black/30" />
                  </div>
                )}
                <div className="relative flex items-start justify-between">
                  <div className="flex flex-col gap-3">
                    <p className="font-display text-[56px] leading-none uppercase">{p.name}</p>
                    <p className={`text-[18px] leading-[1.3] ${p.featured ? "text-white/80" : "text-black/60"}`}>{p.pitch}</p>
                  </div>
                  {p.featured && (
                    <span className="rounded-[30px] bg-white px-4 py-2.5 text-[14px] leading-none font-medium whitespace-nowrap text-black">
                      Most popular
                    </span>
                  )}
                </div>
                <ul className="relative flex flex-1 flex-col gap-4 text-[18px] leading-[1.2]">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className={`size-2 shrink-0 rounded-full ${p.featured ? "bg-white" : "bg-brand"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <ContactButton variant={p.featured ? "white" : "red"} className={`relative self-start ${p.featured ? "" : "text-black!"}`}>
                  Start a Project
                </ContactButton>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        title="Services"
        crumb="Services"
        copy="Websites, B2B ecommerce portals, UI/UX design and branding — everything your business needs online, in one place."
        image="/img/work-3.webp"
        imageAlt="Laptop showing a B2B ordering portal"
      />
      <ServiceDetails />
      <Process />
      <Engagement />
      <Faq />
      <StartCta />
      <Footer />
    </main>
  );
}
