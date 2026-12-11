/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Reveal, TextReveal } from "./motion";
import Nav from "./Nav";

/** Inner-page hero: same warm ground, glows and red Bebas headline as the home hero. */
export default function PageHero({
  title,
  crumb,
  copy,
  image,
  imageAlt,
}: {
  title: string;
  crumb: string;
  copy: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <Nav />

      <img alt="" src="/img/glow-l.svg" className="pointer-events-none absolute top-[10%] -left-[20%] w-[60%] max-w-none opacity-90" />
      <img alt="" src="/img/glow-br.svg" className="pointer-events-none absolute -right-[18%] bottom-[-25%] w-[55%] max-w-none" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-32 pb-16 md:px-10 lg:px-[81px] lg:pt-[140px] lg:pb-[100px]">
        <TextReveal
          as="h1"
          parts={title}
          by="char"
          stagger={60}
          delay={750}
          className="font-display text-[min(24vw,320px)] leading-[0.95] whitespace-nowrap text-brand uppercase"
        />

        <div className="mt-6 flex flex-col gap-6 lg:mt-2 lg:flex-row lg:items-end lg:justify-between">
          <Reveal as="p" delay={1250} className="max-w-[420px] text-[18px] leading-[1.25] font-light lg:text-[20px]">
            {copy}
          </Reveal>
          <Reveal delay={1400}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] uppercase">
            <Link href="/" className="text-black/60 transition-colors hover:text-black">
              Home
            </Link>
            <span className="text-brand">/</span>
            <span className="font-medium">{crumb}</span>
            </nav>
          </Reveal>
        </div>

        <Reveal variant="clip" delay={1050} className="relative mt-10 h-[280px] overflow-hidden rounded-[20px] md:h-[420px] lg:mt-14 lg:h-[520px]">
          <div className="absolute inset-0">
            <img alt={imageAlt} src={image} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.45)_100%)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
