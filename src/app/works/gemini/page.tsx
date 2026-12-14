/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import StartCta from "@/components/StartCta";
import { Reveal, TextReveal } from "@/components/motion";
import { Section, SectionIntro } from "@/components/ui";
import WorkflowSection from "@/components/WorkflowSection/WorkflowSection";
import ProjectOverview from "@/components/ProjectOverview/ProjectOverview";
import ProjectStats from "@/components/ProjectStats/ProjectStats";
import DefiningSuccess from "@/components/DefiningSuccess/DefiningSuccess";
import ProjectChallenges from "@/components/ProjectChallenges/ProjectChallenges";
import ProjectBuilt from "@/components/ProjectBuilt/ProjectBuilt";
import UserJourney from "@/components/UserJourney/UserJourney";
import InformationArchitecture from "@/components/InformationArchitecture/InformationArchitecture";
import DynamicCatalogue from "@/components/DynamicCatalogue/DynamicCatalogue";
import MultiVariantSection from "@/components/MultiVariantSection/MultiVariantSection";
import ComplianceCheck from "@/components/ComplianceCheck/ComplianceCheck";
import PostOrderExperience from "@/components/PostOrderExperience/PostOrderExperience";
import GeminiHero from "@/components/GeminiHero/GeminiHero";

export const metadata: Metadata = {
  title: "Gemini Distribution Case Study",
  description:
    "How Valframe built Gemini Distribution a headless Shopify wholesale portal with per-category menu depth, tiered pricing, and bulk-flavour ordering for B2B buyers.",
};

const timeline = [
  { date: "Aug 18, 2026", event: "Admin panel repo kicked off." },
  { date: "Aug 22, 2026", event: "Flavour-as-variant catalogue model built." },
  { date: "Aug 27, 2026", event: "Storefront repo started." },
  { date: "Sep 18, 2026", event: "Live-stock fix shipped — bypassing Shopify's edge cache via Supabase." },
  { date: "Oct 12, 2026", event: "Admin API validation hardened." },
  { date: "Nov 14–19, 2026", event: "Sanity CMS integrated; glass & accessories catalogue migrated." },
  { date: "Nov 30, 2026", event: "Most recent commit — actively maintained, not a one-and-done build." },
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
      <GeminiHero />
      <ProjectStats />
      <ProjectOverview />
      <WorkflowSection />
      <DefiningSuccess />
      <ProjectChallenges />
      <ProjectBuilt />
      <UserJourney />
      <InformationArchitecture />
      <DynamicCatalogue />
      <MultiVariantSection />
      <ComplianceCheck />
      <PostOrderExperience />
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
