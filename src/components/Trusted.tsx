/* eslint-disable @next/next/no-img-element */
import { Reveal, TextReveal } from "./motion";
import { Section } from "./ui";

type Tech = { file: string; label: string };

const TECHS: Tech[] = [
  { file: "react", label: "React" },
  { file: "react", label: "React Native" },
  { file: "nextdotjs", label: "Next.js" },
  { file: "mongodb", label: "MongoDB" },
  { file: "supabase", label: "Supabase" },
  { file: "express", label: "Express" },
  { file: "javascript", label: "JavaScript" },
  { file: "postgresql", label: "SQL" },
];

function TechCard({ tech }: { tech: Tech }) {
  return (
    <div className="flex h-[170px] flex-col items-center justify-center gap-4 overflow-clip rounded-[20px] bg-white transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.15)]">
      <span
        role="img"
        aria-label={tech.label}
        className="h-12 w-12 bg-black/70"
        style={{
          maskImage: `url(/img/tech/${tech.file}.svg)`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskImage: `url(/img/tech/${tech.file}.svg)`,
          WebkitMaskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
        }}
      />
      <span className="text-[15px] font-medium text-black/60">{tech.label}</span>
    </div>
  );
}

/** Endless logo strip — two identical sets slide by half their width, so the loop is seamless. */
function LogoRow({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
            {TECHS.map((tech, i) => (
              <li key={i} className="w-[220px] shrink-0 md:w-[260px]">
                <TechCard tech={tech} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Trusted() {
  return (
    <Section>
      <div className="flex flex-col gap-[50px]">
        <div className="relative flex flex-col gap-4 capitalize lg:block lg:h-[201px] lg:w-[666px]">
          <h2 className="font-display text-[64px] leading-[1.2] md:text-[90px] lg:absolute lg:top-0 lg:left-0 lg:whitespace-nowrap">
            <TextReveal as="span" parts="Built" className="block" />
            <TextReveal
              as="span"
              parts="with modern tech."
              delay={150}
              className="block lg:absolute lg:top-[93px] lg:left-[14px] lg:w-[652px]"
            />
          </h2>
          <Reveal as="p" delay={300} className="w-[220px] text-[20px] leading-[1.2] text-black/60 lg:absolute lg:top-[14px] lg:left-[263px]">
            The tools and platforms behind every project we ship.
          </Reveal>
        </div>

        <Reveal variant="zoom" className="pointer-events-none absolute -top-5 right-0 hidden lg:block">
          <img
            loading="lazy"
            decoding="async"
            alt=""
            src="/img/trusted-3d.webp"
            className="float aspect-square w-[min(260px,20vw)] object-cover blur-[2.5px]"
          />
        </Reveal>

        <Reveal variant="fade" className="flex flex-col gap-5">
          <LogoRow />
          <LogoRow reverse />
        </Reveal>
      </div>
    </Section>
  );
}
