/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import StartCta from "@/components/StartCta";
import { ContactButton } from "@/components/contact";
import { Reveal, TextReveal } from "@/components/motion";
import { Section, SectionIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gemini Distribution Case Study | Valframe",
  description:
    "How Valframe built Gemini Distribution a headless Shopify wholesale portal with per-category menu depth, tiered pricing, and bulk-flavour ordering for B2B buyers.",
};

const highlights = [
  { value: "2,048", label: "Max variants/product — Shopify's own platform ceiling" },
  { value: "7-Step", label: "Licence-verified wholesale approval flow" },
  { value: "Aug 2026", label: "Live since — still shipping new features monthly" },
  { value: "2 Systems", label: "Storefront + admin panel, on separate API credentials" },
];

const timeline = [
  { date: "Aug 18, 2026", event: "Admin panel repo kicked off." },
  { date: "Aug 22, 2026", event: "Flavour-as-variant catalogue model built." },
  { date: "Aug 27, 2026", event: "Storefront repo started." },
  { date: "Sep 18, 2026", event: "Live-stock fix shipped — bypassing Shopify's edge cache via Supabase." },
  { date: "Oct 12, 2026", event: "Admin API validation hardened." },
  { date: "Nov 14–19, 2026", event: "Sanity CMS integrated; glass & accessories catalogue migrated." },
  { date: "Nov 30, 2026", event: "Most recent commit — actively maintained, not a one-and-done build." },
];

const problems = [
  {
    title: "One catalogue, two shopping habits",
    copy: "A retailer buying vapes thinks in brands. A retailer buying smoking accessories or cannabis gear thinks in categories. A single fixed menu structure forces one of those buyers into the wrong mental model — the bigger the catalogue, the worse that gets.",
  },
  {
    title: "Pricing that isn't one price",
    copy: "This is wholesale: price depends on account type, availability depends on province, and a standard Shopify theme has no safe, built-in way to show the right number to the right buyer — let alone hide it from the wrong one.",
  },
  {
    title: "Orders that span a dozen variants",
    copy: "A single product can carry dozens of flavour and strength combinations. A B2C size/colour dropdown breaks down fast when a buyer is placing one order across six flavours at once.",
  },
  {
    title: "No real compliance check at signup",
    copy: "Wholesale accounts need a licence on file before they can see wholesale pricing at all — and a checkbox or a file-extension check doesn't actually verify anything.",
  },
];

const built = [
  {
    n: "01",
    title: "Menu Depth That Matches How They Shop",
    copy: "Each top-level category can independently run 2 levels (Category → Brand) or 3 levels (Category → Sub-category → Brand). Gemini's own team sets this per category from Shopify's admin — no code change, no redeploy. Vape & e-Juices runs brand-first; Smoking and Cannabis Accessories run category-first. The brand panel shows a rounded-square logo chip for every brand, falling back to a colour-gradient monogram tile when there's no logo yet — so nothing ever shows as a broken image.",
  },
  {
    n: "02",
    title: "Pricing That Disappears For The Wrong Audience",
    copy: "An unapproved visitor sees the full catalogue with price fields zeroed out server-side, before the page's data ever reaches the browser — not hidden with CSS. Approved wholesale and retail accounts each see their own tier automatically, and the catalogue itself is filtered by the customer's selected province (region-<province> tagging), so nobody sees stock or pricing that doesn't apply to them.",
    image: "/img/work/gemini-listing.webp",
    alt: "Gemini Distribution category listing page showing a province badge and a 'Login to View' price gate",
  },
  {
    n: "03",
    title: "A Product Page Built For Bulk Ordering",
    copy: "Rather than a size/colour dropdown built for a single purchase, each product page splits into product information up top and a dedicated flavour grid below — every flavour gets its own row with its own quantity counter, so a buyer places a multi-flavour order in one pass instead of bouncing between separate product pages.",
    image: "/img/work/gemini-product.webp",
    alt: "Gemini Distribution product page with a per-flavour quantity counter grid",
  },
  {
    n: "04",
    title: "A Real Compliance Check, Not A Checkbox",
    copy: "New wholesale accounts go through a 7-step application, including a business licence upload that's verified by sniffing the file's actual byte signature — not just its extension or MIME type — closing a spoofing gap a renamed fake file would slip through on most forms.",
    image: "/img/work/gemini-signup.webp",
    alt: "Gemini Distribution 7-step wholesale sign-up wizard, step 1 of 7",
  },
  {
    n: "05",
    title: "One-Click Reorder",
    copy: "Most of this store's buyers are repeat wholesale accounts, not first-time shoppers. Every past order carries a Reorder button that adds every still-available line item straight back to cart — skipping anything discontinued since, and telling the buyer exactly what was skipped — turning a repeat order into a few-second action.",
  },
  {
    n: "06",
    title: "Stock Numbers That Are Actually Current",
    copy: "Shopify's own Storefront API caches product reads across its edge network, which meant stock could read as available moments after it sold out elsewhere. Live stock is routed through a separate Supabase pipeline, fed directly by Shopify's inventory webhooks — the number on the page is the real number.",
  },
];

function Scale() {
  return (
    <Section id="scale" className="bg-white/60">
      <Reveal className="flex flex-col gap-5 rounded-[20px] bg-black p-8 text-white md:p-12">
        <p className="text-[14px] font-medium tracking-wide text-brand uppercase">Built To Scale Past Shopify&apos;s Own Limits</p>
        <h3 className="font-display text-[32px] leading-[1.15] uppercase md:text-[44px] lg:w-[820px]">
          2,048 variants per product. 200 flavours × 6 provinces × 2 strengths alone is 2,400.
        </h3>
        <p className="max-w-[720px] text-[17px] leading-[1.45] text-white/70 md:text-[18px]">
          Shopify caps every product at 2,048 variants. A catalogue with flavour, strength and province-level pricing can hit that ceiling fast. Instead of cramming every combination into one product&apos;s variant table, we modelled each province as its own linked sibling product — so the catalogue scales by province without ever touching Shopify&apos;s limit.
        </p>
      </Reveal>
    </Section>
  );
}

const stack = [
  { label: "Next.js 16", copy: "React 19 on both the customer storefront and the internal admin panel." },
  { label: "Shopify — two credentials", copy: "Storefront API (public, customer-facing) and Admin API (internal panel) kept on separate, least-privilege clients." },
  { label: "Supabase", copy: "Live inventory sync, wishlist folders, and customer account data." },
  { label: "Sanity CMS", copy: "Marketing copy, banners and FAQ — Gemini's own team edits content without waiting on a developer or a deploy." },
];

function Timeline() {
  return (
    <Section id="timeline" label="The Build">
      <div className="flex flex-col gap-10">
        <SectionIntro
          title="Shipped, and still shipping."
          titleClass="lg:w-[560px]"
          copy="From kickoff to the most recent commit — this wasn't a one-time handoff."
        />
        <div className="flex flex-col divide-y divide-black/10 rounded-[20px] bg-white">
          {timeline.map((t, i) => (
            <Reveal
              key={t.date}
              delay={i * 60}
              className="flex flex-col gap-1 px-6 py-5 md:flex-row md:items-baseline md:gap-8 md:px-8"
            >
              <span className="text-[14px] font-medium whitespace-nowrap text-brand uppercase md:w-[150px] md:shrink-0">{t.date}</span>
              <span className="text-[16px] leading-[1.4] text-black/70 md:text-[17px]">{t.event}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CaseHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <Nav />
      <img alt="" src="/img/glow-l.svg" className="pointer-events-none absolute top-[10%] -left-[20%] w-[60%] max-w-none opacity-90" />
      <img alt="" src="/img/glow-br.svg" className="pointer-events-none absolute -right-[18%] bottom-[-25%] w-[55%] max-w-none" />

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pt-32 pb-16 md:px-10 lg:px-0 lg:pt-[140px] lg:pb-[100px]">
        <Reveal delay={100}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] uppercase">
            <Link href="/#works" className="text-black/60 transition-colors hover:text-black">
              Our Works
            </Link>
            <span className="text-brand">/</span>
            <span className="font-medium">Gemini Distribution</span>
          </nav>
        </Reveal>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <Reveal delay={200} className="flex size-16 items-center justify-center rounded-[16px] bg-white p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)]">
              <img alt="Gemini Distribution" src="/img/clients/gemini-icon.png" className="size-full object-contain" />
            </Reveal>
            <TextReveal
              as="h1"
              parts="A Wholesale Portal Built For How B2B Buyers Actually Shop"
              by="word"
              delay={350}
              className="font-display text-[36px] leading-[1.1] uppercase md:text-[56px] lg:w-[820px] lg:text-[64px]"
            />
          </div>
          <Reveal as="p" delay={650} className="max-w-[380px] text-[18px] leading-[1.3] font-light lg:text-[20px]">
            Gemini Distribution sells vape, smoking and cannabis-accessory lines to retailers across Canada. We built them a headless storefront and admin system where pricing, catalogue depth and ordering all adapt to a wholesale buyer&apos;s real workflow — not a retail one, with a login screen bolted on.
          </Reveal>
        </div>

        <Reveal variant="clip" delay={800} className="relative mt-4 h-[280px] overflow-hidden rounded-[20px] md:h-[420px] lg:h-[520px]">
          <div className="absolute inset-0">
            <img alt="Gemini Distribution wholesale storefront homepage" src="/img/work/gemini-hero.webp" className="absolute inset-0 size-full object-cover object-top" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.45)_100%)]" />
          </div>
        </Reveal>

        <Reveal delay={950} className="grid grid-cols-2 gap-6 border-t border-black/10 pt-8 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col gap-1.5">
              <span className="font-display text-[28px] leading-none uppercase md:text-[36px]">{h.value}</span>
              <span className="text-[14px] leading-[1.3] text-black/60 md:text-[15px]">{h.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" label="About Gemini Distribution">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
        <Reveal variant="left" className="h-fit rounded-[20px] bg-brand/[0.06] p-8 lg:sticky lg:top-28">
          <p className="font-display text-[28px] leading-[1.15] uppercase">
            Got a catalogue like this one?
          </p>
          <p className="mt-4 text-[16px] leading-[1.4] text-black/60">
            If your products get shopped differently depending on who&apos;s buying and what they&apos;re buying, a generic theme will always fight you. Tell us what your catalogue looks like.
          </p>
          <ContactButton className="mt-6">Start The Conversation</ContactButton>
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-6 text-[18px] leading-[1.5] text-black/70 md:text-[19px]">
          <p>
            Gemini Distribution is a Canadian wholesaler supplying vape, smoking accessory and cannabis-accessory lines to retailers across multiple provinces. Their catalogue spans very different product lines, shopped in very different ways.
          </p>
          <p>
            Gemini brought us the full build: a headless Next.js storefront talking directly to Shopify&apos;s APIs, and a separate internal admin panel — no theme, no app-marketplace stack, two systems built and still being extended since kickoff in August 2026.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

function Challenge() {
  return (
    <Section id="challenge" className="bg-white/60" label="The Problem">
      <div className="flex flex-col gap-[60px]">
        <SectionIntro
          title="A big catalogue creates two problems at once."
          titleClass="lg:w-[620px]"
          copy="Different product lines get shopped differently, and this is wholesale — pricing, availability and order size all work differently than retail."
          copyClass="lg:w-[360px]"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {problems.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="flex h-full flex-col gap-3 rounded-[20px] bg-white p-7 md:p-8">
              <h3 className="text-[20px] font-medium">{c.title}</h3>
              <p className="text-[16px] leading-[1.4] text-black/60">{c.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Built() {
  return (
    <Section id="built" label="What We Built">
      <div className="flex flex-col gap-[60px]">
        <SectionIntro
          title="A storefront that knows the difference."
          titleClass="lg:w-[700px]"
          copy="Fully custom Next.js storefront and internal admin panel, both talking to Shopify's APIs directly."
        />
        <div className="flex flex-col gap-6">
          {built.map((s, i) =>
            s.image ? (
              <Reveal
                key={s.n}
                as="article"
                className={`group grid grid-cols-1 gap-8 rounded-[20px] border border-black/[0.07] bg-white p-6 md:p-8 lg:grid-cols-2 lg:items-center lg:gap-16`}
              >
                <div className={`flex flex-col gap-4 ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="font-display text-[56px] leading-none text-brand md:text-[64px]">{s.n}</span>
                  <h3 className="text-[20px] font-medium md:text-[22px]">{s.title}</h3>
                  <p className="text-[16px] leading-[1.45] text-black/60 md:text-[17px]">{s.copy}</p>
                </div>
                <Reveal variant="clip" delay={150} className="relative h-[240px] overflow-hidden rounded-[14px] border border-black/10 md:h-[340px]">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt={s.alt}
                    src={s.image}
                    className="absolute inset-0 size-full object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </Reveal>
              </Reveal>
            ) : (
              <Reveal
                key={s.n}
                as="article"
                className="group flex flex-col gap-4 rounded-[20px] border border-black/[0.07] bg-white p-7 md:flex-row md:gap-10 md:p-9"
              >
                <span className="font-display text-[56px] leading-none text-brand md:w-[110px] md:shrink-0 md:text-[64px]">{s.n}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] font-medium md:text-[22px]">{s.title}</h3>
                  <p className="text-[16px] leading-[1.45] text-black/60 md:text-[17px]">{s.copy}</p>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </Section>
  );
}

function Stack() {
  return (
    <Section id="stack" className="bg-white/60" label="The Stack">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="flex h-full flex-col gap-2 rounded-[20px] bg-white p-7">
            <h3 className="text-[18px] font-medium text-brand">{s.label}</h3>
            <p className="text-[15px] leading-[1.4] text-black/60">{s.copy}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Result() {
  return (
    <Section id="result" label="Where It Stands">
      <div className="flex flex-col gap-10">
        <TextReveal
          as="h2"
          parts="Live since August 2026 — and still shipping."
          className="font-display text-[36px] leading-[1.2] uppercase md:text-[56px] lg:w-[900px]"
        />
        <Reveal as="p" delay={250} className="max-w-[640px] text-[18px] leading-[1.4] text-black/60">
          Retailers apply, get approved, and order through the portal today. New catalogue work and admin-panel features are still shipping monthly — this wasn&apos;t a one-time handoff.
        </Reveal>
      </div>
    </Section>
  );
}

export default function GeminiCaseStudy() {
  return (
    <main id="main">
      <CaseHero />
      <About />
      <Challenge />
      <Built />
      <Scale />
      <Stack />
      <Timeline />
      <Result />
      <Faq />
      <StartCta />
      <Footer />
    </main>
  );
}
