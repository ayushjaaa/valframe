/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import CallGreeting from "@/components/CallGreeting";
import DemoVideo from "@/components/DemoVideo";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import PortalFeatures from "@/components/PortalFeatures";
import StickyBookBar from "@/components/StickyBookBar";
import TrackClicks from "@/components/TrackClicks";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { Reveal, TextReveal } from "@/components/motion";
import { Section, SectionIntro } from "@/components/ui";
import { site } from "@/site";

/*
 * B2B wholesale portal landing page — for vape & smoke-shop distributors
 * we've just cold-called. One goal: book a live demo.
 * Copy: copywriting pass 2026-12-03. Re-check FAQ + build claims once pricing scope is confirmed.
 */

export const metadata: Metadata = {
  title: "Wholesale Ordering Portal for Vape Distributors",
  description:
    "A private Shopify ordering portal where approved retailers pick their flavours and place wholesale orders any time. Book a free 15-minute demo.",
};

const BOOK = site.bookingUrl || "#book";
const bookProps = site.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};

const steps = [
  { n: "01", title: "15-minute demo", copy: "We walk you through the live portal and ask how orders come in today." },
  { n: "02", title: "We build your portal", copy: "We set it up on Shopify with your brands, flavours and prices." },
  { n: "03", title: "Retailers start ordering", copy: "Send your retailers the link. We keep the portal running and make small changes when you need them." },
];

const faqs = [
  {
    q: "We already have a portal or website. Can you help?",
    a: "Yes. Show us what you use today on the demo. We’ll compare it with this portal and tell you honestly whether switching is worth it. If it is, we’ll quote based on your current system.",
  },
  {
    q: "Will my retailers actually use it?",
    a: "Ordering online saves them a phone call, and they can do it whenever they restock. In the demo we’ll show you how retailers order on Gemini Distribution’s portal.",
  },
  {
    q: "Do I need to be on Shopify already?",
    a: "No. We set up Shopify and the portal for you. If you already sell on Shopify, we build on your existing store.",
  },
  {
    q: "What does the $200 a month cover?",
    a: "Support. We keep the portal running smoothly, fix anything that breaks and make small design changes when you ask.",
  },
  {
    q: "Can you add my existing product list?",
    a: "Yes, it’s included in the build. Send us your product sheet and we’ll add your brands, flavours and prices.",
  },
  {
    q: "Are there any other costs?",
    a: "Only the running costs, which you pay directly to each company: your Shopify plan (from $39 a month) and hosting on Vercel and Supabase (about $20–45 a month). You own those accounts.",
  },
  {
    q: "Is it only for vape distributors?",
    a: "It works for any wholesaler with approved trade customers and a large catalogue. We built it first for vape and smoke-shop distributors.",
  },
];

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function BookButton({
  children,
  where,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  /** Where on the page this button is — sent with the click event. */
  where: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <a
      href={BOOK}
      {...bookProps}
      data-track={where}
      className={`group inline-flex h-14 items-center justify-center gap-3 rounded-[8px] px-7 text-[17px] font-medium transition-colors ${
        light ? "bg-white text-black hover:bg-white/90" : "bg-brand text-white hover:bg-[#c91f1f]"
      } ${className}`}
    >
      {children}
      <svg viewBox="0 0 24 24" className="size-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <img alt="" src="/img/glow-l.svg" className="pointer-events-none absolute top-[10%] -left-[20%] w-[60%] max-w-none opacity-90" />
      <img alt="" src="/img/glow-br.svg" className="pointer-events-none absolute -right-[18%] bottom-[-25%] w-[55%] max-w-none" />

      {/* slim header — no menu, nothing to pull people away from booking */}
      <header className="relative mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:px-10 md:py-5 lg:px-[81px]">
        <span className="font-display text-[26px] leading-none uppercase md:text-[28px]">Valframe</span>
        <a href={BOOK} {...bookProps} data-track="header" className="rounded-[6px] bg-black px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-brand">
          Book a Demo
        </a>
      </header>

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-5 px-4 pt-3 pb-12 md:px-10 md:pt-8 md:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-14 lg:px-[81px] lg:pt-12 lg:pb-[100px]">
        <div className="flex flex-col gap-4 md:gap-6">
          <CallGreeting />
          <Reveal delay={800} className="flex w-fit items-center gap-2 rounded-[30px] border border-black/15 bg-white/60 px-3.5 py-1.5 text-[13px] font-medium backdrop-blur md:text-[14px]">
            <span className="size-2 rounded-full bg-green-500" />
            We built Gemini Distribution’s portal
          </Reveal>

          <TextReveal
            as="h1"
            delay={850}
            parts={["Stop taking wholesale orders on", { text: "WhatsApp.", className: "text-brand" }]}
            className="font-display text-[46px] leading-[0.98] uppercase sm:text-[64px] lg:text-[88px]"
          />

          <Reveal as="p" delay={1000} className="max-w-[540px] text-[17px] leading-[1.4] text-black/70 md:text-[20px]">
            Approved retailers log in, pick their flavours and order themselves, day or night. Built on Shopify for vape &amp; smoke-shop distributors.
          </Reveal>

          {/* desktop CTA sits under the copy; on phones it moves below the video */}
          <Reveal delay={1150} className="hidden flex-col gap-4 lg:flex">
            <BookButton where="hero" className="self-start">Book a Free 15-min Demo</BookButton>
            <Reassurance />
          </Reveal>
        </div>

        <Reveal variant="zoom" delay={950} className="flex flex-col gap-4">
          <DemoVideo src={site.demo.video} poster={site.demo.poster} label="Watch the portal · 90 sec" />
          <div className="flex flex-col gap-3 lg:hidden">
            <BookButton where="hero" className="w-full">Book a Free 15-min Demo</BookButton>
            <Reassurance />
          </div>
          {site.demo.portalUrl && (
            <a href={site.demo.portalUrl} target="_blank" rel="noopener noreferrer" className="self-center text-[15px] font-medium underline underline-offset-4 hover:text-brand lg:self-start">
              Or see the live portal →
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Reassurance() {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-black/60 max-lg:justify-center">
      {["Free", "15 minutes", "See the real portal"].map((t) => (
        <span key={t} className="flex items-center gap-1.5">
          <Check className="size-4 text-brand" />
          {t}
        </span>
      ))}
    </p>
  );
}

function Problems() {
  return (
    <Section id="problem" label="Sound Familiar?">
      <div className="flex flex-col gap-10 md:gap-[60px]">
        <SectionIntro
          copyClass="normal-case!"
          title="How do your retailers order today?"
          titleClass="lg:w-[640px]"
          copy="Pick the one that sounds like you, and see the same order on your new portal."
        />
        <BeforeAfter />
      </div>
    </Section>
  );
}

function Features() {
  return (
    <Section id="portal" label="What You Get">
      <div className="flex flex-col gap-10 md:gap-[60px]">
        <SectionIntro
          copyClass="normal-case!"
          title="A dashboard for them, and one for you."
          titleClass="lg:w-[700px]"
          copy="The same portal we built for Gemini Distribution. Your retailers order on their own, and you see every order, customer and sale."
        />
        <PortalFeatures />
        <InlineCta text="Want to see it with your own products?" where="after_portal" />
      </div>
    </Section>
  );
}

function InlineCta({ text, where }: { text: string; where: string }) {
  return (
    <Reveal className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-center md:gap-6">
      <p className="text-[18px] font-medium md:text-[20px]">{text}</p>
      <BookButton where={where}>Book a Free 15-min Demo</BookButton>
    </Reveal>
  );
}

function HowItWorks() {
  return (
    <Section id="how" label="How It Works">
      <div className="flex flex-col gap-10 md:gap-[60px]">
        <SectionIntro copyClass="normal-case!" title="From demo to first online order." titleClass="lg:w-[640px]" copy="We do the build. You tell your retailers where to log in." />
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 120} className="flex gap-5 rounded-[20px] bg-white p-5 md:flex-col md:gap-10 md:p-[30px]">
              <span className="font-display text-[44px] leading-none md:text-[64px]">{s.n}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-[20px] font-medium md:text-[24px]">{s.title}</h3>
                <p className="text-[16px] leading-[1.4] text-black/60 md:text-[17px]">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <Section id="pricing" label="Pricing">
      <div className="flex flex-col gap-10 md:gap-[60px]">
        <SectionIntro copyClass="normal-case!" title="What it costs." titleClass="lg:w-[600px]" copy="One build fee, then a monthly fee for support." />
        <Reveal className="grid grid-cols-1 overflow-hidden rounded-[20px] md:grid-cols-2">
          <div className="flex flex-col gap-4 bg-white p-6 md:p-10">
            <p className="text-[15px] font-medium tracking-wide text-black/50 uppercase">Flat portal build</p>
            <p className="flex items-baseline gap-2">
              <span className="font-display text-[72px] leading-none md:text-[96px]">$2,000</span>
              <span className="text-[17px] text-black/60">USD · one-time</span>
            </p>
            <p className="text-[16px] leading-[1.4] text-black/60 md:text-[17px]">
              Your wholesale portal on Shopify. We add your products, flavours and regional prices, and set up retailer approvals.
            </p>
          </div>
          <div className="flex flex-col gap-4 bg-brand p-6 text-white md:p-10">
            <p className="text-[15px] font-medium tracking-wide text-white/70 uppercase">Support</p>
            <p className="flex items-baseline gap-2">
              <span className="font-display text-[72px] leading-none md:text-[96px]">$200</span>
              <span className="text-[17px] text-white/80">/ month</span>
            </p>
            <p className="text-[16px] leading-[1.4] text-white/85 md:text-[17px]">
              We keep the portal running, fix problems and make small design changes when you ask.
            </p>
          </div>
        </Reveal>
        <p className="-mt-4 text-center text-[15px] text-black/55 md:-mt-8">
          Plus running costs you pay directly: your Shopify plan (from $39 a month) and hosting on Vercel and Supabase (about $20–45 a month).
        </p>
        <p className="-mt-4 text-center text-[15px] text-black/55 md:-mt-8">
          Already have a portal? The price depends on your current system. We’ll quote after the demo.
        </p>
        <InlineCta text="Questions about price? Ask us on the demo." where="after_pricing" />
      </div>
    </Section>
  );
}

function Book() {
  return (
    <Section id="book" className="lg:pt-0!">
      <Reveal className="relative overflow-hidden rounded-[20px] bg-black p-5 text-white md:p-[50px]">
        <img aria-hidden alt="" src="/img/glow-l.svg" className="pointer-events-none absolute -top-1/2 -left-1/3 w-[90%] max-w-none opacity-40" />
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-center lg:gap-16">
          <div className="flex flex-col gap-5">
            <TextReveal
              parts={["See the portal", { text: "live.", className: "text-brand" }]}
              className="font-display text-[52px] leading-[0.98] uppercase md:text-[96px]"
            />
            <p className="max-w-[460px] text-[17px] leading-[1.4] text-white/70 md:text-[20px]">
              Book a free 15-minute demo. We’ll walk through the real portal together and talk about how your orders come
              in today.
            </p>
            {site.bookingUrl && <BookButton where="book_section" light className="self-start">Pick a Time</BookButton>}
            {(site.whatsapp || site.email) && (
              <p className="text-[16px] text-white/60">
                Prefer to message?{" "}
                {site.whatsapp && (
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" data-track="whatsapp" className="font-medium text-white underline underline-offset-4 hover:text-brand">
                    WhatsApp us
                  </a>
                )}
                {site.whatsapp && site.email && " or "}
                {site.email && (
                  <a href={`mailto:${site.email}`} data-track="email" className="font-medium text-white underline underline-offset-4 hover:text-brand">
                    {site.email}
                  </a>
                )}
              </p>
            )}
          </div>
          {!site.bookingUrl && (
            <div className="rounded-[20px] bg-white p-5 md:p-8">
              <LeadForm
                cta="Book My Demo"
                needsLabel="What do you sell?"
                needs={["Vape & e-liquid", "Tobacco & smoke shop", "Convenience", "Food & beverage", "Other"]}
                tag="B2B portal page — demo request"
                emailLabel="Business email"
                business
                trust={["Free", "15 minutes", "We never share your details"]}
              />
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export default function StartPage() {
  return (
    <main id="main" className="pb-20 lg:pb-0">
      <Hero />
      <Problems />
      <Features />
      <HowItWorks />
      <Pricing />
      <Faq items={faqs} title="Before you book." copy="Questions you might have before the demo." />
      <Book />

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-black/[0.06] px-5 py-8 text-[14px] text-black/50 md:flex-row md:px-10 lg:px-[100px]">
        <span>© 2026 Valframe Web Solutions. All rights reserved.</span>
        <span className="flex gap-6">
          {site.email && <a href={`mailto:${site.email}`} className="hover:text-black">{site.email}</a>}
          <CookieSettingsLink className="hover:text-black" />
          <Link href="/" className="hover:text-black">Visit main site</Link>
        </span>
      </footer>

      <TrackClicks />
      <StickyBookBar href={BOOK} label="Book a Free Demo" hideOn={["top", "book"]} />
    </main>
  );
}
