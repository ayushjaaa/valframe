/* eslint-disable @next/next/no-img-element */
import { Reveal, TextReveal } from "./motion";
import { ContactButton } from "./contact";
import { Section } from "./ui";

const team = [
  { src: "/img/clients/gemini-icon.png", alt: "Gemini Distribution", kind: "logo" as const },
  { src: "/img/clients/remidio.png", alt: "Remidio", kind: "logo" as const },
  { text: "Phimo", kind: "text" as const },
];

export default function About() {
  return (
    <Section id="about" label="About Us" wideLabel>
      <div className="flex flex-col gap-[50px]">
        <div className="flex max-w-[994px] flex-col gap-10">
          <div className="relative">
            <TextReveal
              parts={[
                "Where Wholesale Ordering Meets",
                { text: "Modern Shopify Portals Built Around You", className: "text-black/45" },
              ]}
              lead={<span aria-hidden className="inline-block w-[1.31em]" />}
              className="pt-[8.86px] font-display text-[48px] leading-[1.1] uppercase md:text-[72px] lg:text-[90px]"
            />
            <Reveal variant="fade" className="float absolute top-1 left-[0.139em] flex h-[1.036em] w-[0.989em] items-center justify-center text-[48px] md:text-[72px] lg:text-[90px]">
              <div className="relative h-[0.848em] w-[0.778em] rotate-[16.78deg] overflow-hidden">
                <img loading="lazy" decoding="async"
                  alt=""
                  src="/img/about-cube.webp"
                  className="absolute top-[-19.22%] left-[-28.21%] h-[141.96%] w-[154.7%] max-w-none"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <Reveal variant="up" className="flex flex-1 flex-col gap-16 overflow-clip rounded-[20px] bg-white p-8 md:p-[50px] lg:gap-[124px]">
            <div className="flex flex-col gap-5 text-center leading-[1.3] capitalize">
              <p className="text-[26px] font-medium md:text-[34px]">
                Every portal we build is shaped around how your wholesalers and e-commerce buyers actually order.
              </p>
              <p className="text-[18px] text-black/50 md:text-[20px]">
                No generic templates — every build fits your product catalogue, pricing rules,
                and workflow from day one.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-center lg:justify-between lg:text-left">
              <div className="flex w-[222px] flex-col items-center gap-3.5 lg:items-start">
                <div className="flex items-center">
                  {[0, 1, 2, 3].map((i) => (
                    <img loading="lazy" decoding="async" key={i} alt="" src="/img/star.svg" width={24} height={24} className="block size-6" />
                  ))}
                  <img loading="lazy" decoding="async" alt="" src="/img/star-empty.svg" width={24} height={24} className="block size-6" />
                </div>
                <p className="text-[14px] leading-[1.2] capitalize">
                  Designing moments that live beyond the screen.
                </p>
              </div>
              <div className="flex items-center">
                {team.map((a, i) => (
                  <div
                    key={"src" in a ? a.src : a.text}
                    className={`flex size-[80px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-2 ${a.kind === "logo" ? "p-2.5" : ""} ${i < 2 ? "-mr-4" : ""}`}
                  >
                    {a.kind === "logo" ? (
                      <img loading="lazy" decoding="async" alt={a.alt} src={a.src} className="block max-h-full max-w-full object-contain" />
                    ) : (
                      <span className="font-display text-[22px] text-brand">{a.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={150} className="group relative flex min-h-[534px] flex-1 flex-col overflow-clip rounded-[20px] p-8 md:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <img loading="lazy" decoding="async"
                alt=""
                src="/img/about-card-bg.webp"
                className="absolute top-[-39.45%] left-[-18.8%] h-[203.43%] w-[119.07%] max-w-none transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(178.31deg,rgba(0,0,0,0)_62.81%,rgba(0,0,0,0.5)_110.5%)]" />
            </div>
            <div className="relative flex flex-1 flex-col justify-between gap-[120px]">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-2.5 leading-[1.2] whitespace-nowrap">
                  <p className="text-[60px] font-bold text-white uppercase">
                    $2,000 <span className="text-[24px] align-top text-white/70">USD</span>
                  </p>
                  <p className="text-[16px] text-white/80 capitalize">flat portal build</p>
                </div>
                <img loading="lazy" decoding="async" alt="" src="/img/asterisk.svg" width={50} height={50} className="block size-[50px] animate-[spin_10s_linear_infinite]" />
              </div>
              <div className="flex flex-col gap-[27px]">
                <p className="max-w-[494px] text-[38px] leading-[1.2] text-white capitalize md:text-[50px]">
                  Ready to Give Your Wholesalers a Real Portal?
                </p>
                <ContactButton variant="white" className="self-start">
                  Start a Project
                </ContactButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
