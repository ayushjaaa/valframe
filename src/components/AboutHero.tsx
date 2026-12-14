/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Reveal, TextReveal } from "./motion";
import { ContactButton } from "./contact";
import Nav from "./Nav";
import Parallax from "./Parallax";
import { ArrowButton } from "./ui";

/** About-page hero: full-bleed team photo with the headline overlaid directly on it. */
export default function AboutHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <Nav />

      <img alt="" src="/img/glow-l.svg" className="pointer-events-none absolute top-[10%] -left-[20%] w-[60%] max-w-none opacity-90" />
      <img alt="" src="/img/glow-br.svg" className="pointer-events-none absolute -right-[18%] bottom-[-25%] w-[55%] max-w-none" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-32 pb-10 md:px-10 lg:px-[81px] lg:pt-[110px] lg:pb-[60px]">
        <Reveal delay={750}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] uppercase">
            <Link href="/" className="text-black/60 transition-colors hover:text-black">
              Home
            </Link>
            <span className="text-brand">/</span>
            <span className="font-medium">About Us</span>
          </nav>
        </Reveal>

        <Reveal variant="clip" delay={1000} className="relative mt-6 h-[480px] overflow-hidden rounded-[20px] md:h-[520px] lg:mt-6 lg:h-[560px]">
          <div className="absolute inset-0">
            <Parallax speed={0.12} className="absolute inset-0">
              <img
                alt="The Valframe team holding a laptop that shows a wholesale ordering portal, a shipping box, and a tablet"
                src="/img/about-hero-team.webp"
                className="absolute inset-0 size-full scale-110 object-cover object-center"
              />
            </Parallax>
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.25)_42%,rgba(0,0,0,0)_68%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.75)_100%)]" />
          </div>

          <div className="relative flex h-full flex-col justify-between p-8 md:p-12 lg:p-16">
            <TextReveal
              as="h1"
              parts="Valframe"
              by="char"
              stagger={60}
              delay={1150}
              className="font-display text-[min(16vw,170px)] leading-[0.9] text-white uppercase"
            />

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <Reveal as="p" delay={1500} className="max-w-[420px] text-[18px] leading-[1.25] font-light text-white/85 lg:text-[20px]">
                Where modern creativity meets strategic direction to build iconic, future-ready brands.
              </Reveal>
              <Reveal delay={1650} className="flex flex-wrap gap-3">
                <ArrowButton href="/#works" variant="white">See Our Work</ArrowButton>
                <ContactButton variant="white">Start a Project</ContactButton>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
