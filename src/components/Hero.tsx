/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Nav from "./Nav";
import { TextReveal } from "./motion";
import HeroCards from "./HeroCards";
import Parallax from "./Parallax";

/** Converts a px value on the 1440px design canvas into a fluid length. */
const u = (n: number) => `calc(var(--s) * ${n})`;
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const glows = [
  { src: "/img/glow-br.svg", left: 1033, top: 714, w: 484, h: 484, inset: "-29.59%" },
  { src: "/img/glow-r.svg", left: 1074, top: 116, w: 484, h: 678, inset: "-21.12% -29.59%" },
  { src: "/img/glow-bl.svg", left: -107, top: 714, w: 484, h: 484, inset: "-36.36%" },
  { src: "/img/glow-l.svg", left: -46, top: 331, w: 484, h: 608, inset: "-28.95% -36.36%" },
  { src: "/img/glow-top.svg", left: 151, top: -268, w: 1138, h: 484, inset: "-36.36% -15.47%" },
];

const avatars = [
  { src: "/img/clients/gemini-icon.png", alt: "Gemini Distribution", kind: "logo" as const },
  { src: "/img/clients/remidio.png", alt: "Remidio", kind: "logo" as const },
  { text: "Phimo", kind: "text" as const },
];

function Customers({ size }: { size: string }) {
  return (
    <>
      <div className="flex items-center">
        {avatars.map((a, i) => (
          <div
            key={"src" in a ? a.src : a.text}
            className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] ${a.kind === "logo" ? "p-1.5" : ""}`}
            style={{ width: size, height: size, marginRight: i < avatars.length - 1 ? `calc(${size} * -0.4167)` : 0 }}
          >
            {a.kind === "logo" ? (
              <img alt={a.alt} src={a.src} className="block max-h-full max-w-full object-contain" />
            ) : (
              <span className="font-display text-brand" style={{ fontSize: `calc(${size} * 0.26)` }}>
                {a.text}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="leading-[1.2] font-medium whitespace-nowrap text-black/60 capitalize">
        <span className="font-extrabold text-brand">20+</span> Customers Support
      </p>
    </>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero">
      <Nav />

      {/* Desktop: scaled 1440 × 1080 canvas */}
      <div className="canvas relative mx-auto hidden max-w-[1440px] lg:block" style={{ height: u(1080) }}>
        {/* parallax: photo + head cut-out share a speed so they stay locked;
            the headline drifts the other way, sliding behind the head */}
        <Parallax speed={0.14} className="pointer-events-none absolute inset-0">
          <img
            alt="Portrait of a creative developer in a burgundy outfit"
            src="/img/hero-bg.webp"
            fetchPriority="high"
            className="hero-photo absolute max-w-none"
            style={{ ...d(250), left: u(244.8), top: u(161.3), width: u(951.3) }}
          />
        </Parallax>
        <Parallax speed={0.3} className="pointer-events-none absolute inset-0">
        {glows.map((g) => (
          <div
            key={g.src}
            className="pointer-events-none absolute"
            style={{ left: u(g.left), top: u(g.top), width: u(g.w), height: u(g.h) }}
          >
            <div className="absolute" style={{ inset: g.inset }}>
              <img alt="" src={g.src} className="block size-full max-w-none" />
            </div>
          </div>
        ))}
        </Parallax>

        <div
          className="hero-in absolute flex flex-col items-end"
          style={{ ...d(900), left: u(1079), top: u(446), width: u(271), gap: u(27), fontSize: u(24) }}
        >
          <Customers size={u(60)} />
        </div>

        <Parallax speed={-0.08} className="pointer-events-none absolute inset-0">
          <TextReveal
            as="h1"
            parts="Momentum"
            by="char"
            stagger={70}
            delay={850}
            className="absolute font-display leading-[1.2] whitespace-nowrap text-brand uppercase"
            style={{ left: u(78), top: u(60), fontSize: u(360) }}
          />
        </Parallax>
        <p
          className="hero-in absolute leading-[1.2] font-light"
          style={{ ...d(700), left: u(81), top: u(436), width: u(365), fontSize: `max(16px, ${u(20)})` }}
        >
          Your wholesalers and e-commerce buyers are still ordering by email. We build a custom B2B portal on Shopify headless and CRM, built around how you actually sell.
        </p>

        {/* stacked feature cards */}
        <div
          className="absolute origin-top-left scale-[0.71] xl:scale-[0.89] min-[1440px]:scale-100"
          style={{ left: u(81), top: u(794) }}
        >
          <div className="hero-in" style={d(1000)}>
            <HeroCards />
          </div>
        </div>

        <a
          href="#about"
          className="hero-in absolute flex items-center gap-1.5 text-[16px] leading-none font-bold whitespace-nowrap text-white"
          style={{ ...d(1200), left: u(1193), top: u(988) }}
        >
          <img alt="" src="/img/scroll.svg" width={24} height={24} className="block size-6 max-w-none animate-bounce" />
          SCROLL DOWN
        </a>

        {/* head cut-out drawn over the headline for depth */}
        <Parallax speed={0.14} className="pointer-events-none absolute inset-0">
          <div
            className="absolute overflow-hidden"
            style={{ left: u(244), top: u(160), width: u(955), height: u(393) }}
          >
            <img alt="" src="/img/hero-head.webp" className="hero-photo absolute top-[-0.09%] left-0 w-full max-w-none" style={d(250)} />
          </div>
        </Parallax>
      </div>

      {/* Mobile / tablet */}
      <div className="relative overflow-hidden px-5 pt-24 pb-12 sm:px-8 md:px-10 lg:hidden">
        <div className="pointer-events-none absolute -bottom-40 -left-40 size-[420px] rounded-full bg-[#f5a524]/50 blur-[90px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 size-[420px] rounded-full bg-[#ef8b04]/60 blur-[90px]" />

        <TextReveal
          as="h1"
          parts="Momentum"
          by="char"
          stagger={70}
          delay={750}
          className="relative z-0 text-center font-display text-[22vw] leading-[1.05] text-brand uppercase sm:text-[19vw]"
        />

        <div className="relative z-10 mx-auto -mt-[13vw] w-full max-w-[420px] sm:-mt-[11vw]">
          <img
            alt="Portrait of a creative developer in a burgundy outfit"
            src="/img/hero-bg.webp"
            fetchPriority="high"
            style={d(250)}
            className="hero-photo block w-full"
          />
        </div>

        <div className="hero-in relative z-10 mt-7 flex flex-col gap-7" style={d(700)}>
          <p className="mx-auto max-w-[420px] text-center text-[17px] leading-[1.35] font-light sm:text-[18px]">
            Your wholesalers and e-commerce buyers are still ordering by email. We build a custom B2B portal on Shopify headless and CRM, built around how you actually sell.
          </p>
          <div className="flex flex-col items-center gap-4 text-[18px] sm:text-[20px]">
            <Customers size="44px" />
          </div>
          <div className="max-w-full origin-top-left scale-[0.92] sm:scale-100">
            <HeroCards />
          </div>
        </div>
      </div>
    </section>
  );
}
