/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { ContactButton } from "@/components/contact";
import DesktopShowcase from "@/components/DesktopShowcase/DesktopShowcase";
import { Reveal, TextReveal } from "@/components/motion";
import { site } from "@/site";
import ProblemSolution from "./ProblemSolution";
import OurProgram from "./OurProgram";

// The actual typeface used across the Kiddos design (per its Figma file:
// headings in Plus Jakarta Sans ExtraBold, supporting copy in SemiBold) —
// used only on Kiddos-related headings, not the page's own Helvetica body font.
const kiddosSans = Plus_Jakarta_Sans({ weight: ["600", "800"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Case Study — Valframe Web Solutions",
  description: "Websites and digital experiences designed and built to bring businesses more clients — the price, the process, and the work.",
};

const included = ["Custom Design", "Next.js Build", "Mobile-Optimized", "Two Revision Rounds", "Weekly Updates", "30 Days of Support"];

const process = [
  "1. Discover — A free call to understand your business, customers and goals.",
  "2. Design & Build — We design and build in rounds, sharing progress every week.",
  "3. Launch & Grow — We launch, hand over training, then keep improving with you.",
];

const trustPoints = [
  {
    n: "01",
    title: "Speaks to two audiences at once",
    copy: "Parents decide, kids need to be excited. The layout puts clear, trustworthy information — real numbers, parent controls, reviews — right alongside bright, playful visuals that keep kids engaged, so neither audience feels like an afterthought.",
  },
  {
    n: "02",
    title: "Trust signals before the ask",
    copy: "Real numbers (\"50k Active Students\", \"4.9/5 Parent Score\") and a parent's own testimonial appear before any sign-up prompt — so a visiting parent feels reassured this is a real, loved product before they're asked to commit to anything.",
  },
  {
    n: "03",
    title: "Calm structure under a playful style",
    copy: "Behind the illustrated characters and rounded cards, every section follows the same quiet rhythm — a heading, one line of support copy, the next idea. It reads as fun, never chaotic, so a busy parent can still scan it in seconds.",
  },
];

const clients = [
  { name: "Gemini Distribution", logo: "/img/clients/gemini-distribution.png" },
  { name: "Remidio", logo: "/img/clients/remidio.png" },
];

export default function CaseStudyPage() {
  return (
    <div className="bg-[#0b2e22] font-sans text-[#f7f3e6]">
      {/* ============ HERO ============ */}
      {/* Sticky + full-screen: stays pinned at the top while the page content
          below (which sits right after it in normal flow) scrolls up and
          covers it — a classic pinned-hero reveal, no extra spacer needed. */}
      <header className="sticky top-0 z-0 h-screen overflow-hidden">
        <Reveal variant="zoom" className="absolute inset-0">
          <img
            alt="A designer's monitor showing a website mockup, lit by an orange-to-teal gradient"
            src="/img/case-study-hero.webp"
            className="size-full object-cover"
          />
        </Reveal>
        <Reveal variant="fade" className="absolute top-[25px] left-[26px] z-[2] text-[14px] leading-6">
          VALFRAME
        </Reveal>
        <Reveal
          variant="fade"
          delay={200}
          className="absolute right-[26px] bottom-[230px] z-[2] text-[11px] leading-6 whitespace-nowrap lg:bottom-[301px] lg:text-[14px]"
        >
          DESIGN &amp; DEVELOPMENT BY VALFRAME
        </Reveal>
      </header>

      <main className="relative z-10 mx-auto w-[calc(100%-36px)] max-w-[1110px] rounded-t-[28px] border-x border-[#1d4a37] bg-[#0b2e22] lg:w-[calc(100%-70px)] lg:rounded-t-[36px]">
        {/* ============ INTRO ============ */}
        <section className="border-b border-[#1d4a37] px-[18px] py-20 text-center lg:px-5 lg:py-[124px] lg:pb-[164px]">
          <TextReveal
            as="p"
            by="word"
            stagger={18}
            parts={[
              "Websites and digital experiences designed and built for brands that want kids to",
              { text: "smile", className: "font-display text-brand uppercase" },
              { text: "🙂", className: "inline-block -translate-y-1 rotate-[-12deg] text-[0.75em] align-middle" },
              "and parents to",
              { text: "trust", className: "font-display text-brand uppercase" },
              { text: "🤝", className: "inline-block -translate-y-1 rotate-[10deg] text-[0.75em] align-middle" },
              "them instantly.",
            ]}
            className="mx-auto block max-w-[860px] text-[35px] leading-[40px] tracking-[-1px] lg:text-[56px] lg:leading-[58px] lg:tracking-[-2px]"
          />
        </section>


        {/* ============ DESKTOP & TABLET SHOWCASE ============ */}
        <Reveal variant="fade" className="border-b border-[#1d4a37]">
          <DesktopShowcase
            leftLayout={
              <div style={{ position: "relative", width: "100%", height: "100%", background: "#080808" }}>
                <Image
                  src="/img/work/education-green-full.webp"
                  alt="Kiddos Education Platform — green theme"
                  fill
                  sizes="(max-width: 700px) 65vw, 42vw"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </div>
            }
            rightLayout={
              <div style={{ position: "relative", width: "100%", height: "100%", background: "#ffffff" }}>
                <Image
                  src="/img/work/education-orange-full.webp"
                  alt="Kiddos Education Platform — orange theme"
                  fill
                  sizes="(max-width: 700px) 65vw, 42vw"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </div>
            }
            labelFontClassName={kiddosSans.className}
          />
        </Reveal>

        {/* ============ BEYOND THE SCREEN (BILLBOARD MOCKUPS) ============ */}
        <section className="border-b border-[#1d4a37] pt-[90px] lg:pt-[125px]">
          <div className="px-[26px] text-center">
            <span className="text-[12px] leading-4 text-[#9db8a8]">Beyond The Screen</span>
            <h2 className={`mx-auto mt-5 max-w-[700px] text-[30px] leading-[34px] tracking-[-1.5px] lg:text-[40px] lg:leading-[44px] ${kiddosSans.className}`}>
              Branding that shows up everywhere — not just in a browser tab.
            </h2>
          </div>

          {/* Full-bleed breakout: these billboards read bigger than the page's text column */}
          <div className="relative left-1/2 mt-16 w-screen -translate-x-1/2 lg:mt-20">
            <Reveal variant="fade" delay={0} className="border-t border-b border-[#1d4a37]">
              <img
                alt="Kiddos Learning Studio branding mocked up on a street-side billboard"
                src="/img/work/kiddos-billboard-street.webp"
                className="aspect-[16/9] w-full object-cover lg:aspect-[21/9]"
              />
            </Reveal>
          </div>
        </section>

        {/* ============ BILLBOARD → OUR PROGRAM (PINNED REVEAL) ============ */}
        {/* Same pinned-hero trick as the top of the page: the billboard image
            sticks in place while Our Program scrolls up and covers it. */}
        <div className="relative left-1/2 w-screen -translate-x-1/2">
          <div className="sticky top-0 z-0 h-screen overflow-hidden bg-[#0b2e22]">
            <img
              alt="A student walking past the Kiddos Learning Studio hoarding"
              src="/img/work/kiddos-billboard-hedge.webp"
              className="size-full object-contain"
            />
          </div>
        </div>
        <Reveal variant="fade" className="relative left-1/2 z-10 w-screen -translate-x-1/2">
          <OurProgram />
        </Reveal>

        {/* ============ PROBLEM & SOLUTION ============ */}
        <ProblemSolution />

        {/* ============ FACTS GRID ============ */}
        <section className="grid grid-cols-1 gap-[3px] bg-[#1d4a37] p-[3px] md:grid-cols-2">
          <Reveal
            variant="up"
            delay={0}
            className="flex h-[250px] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#e32828] to-[#7a1414] p-[26px] text-white md:h-[380px]"
          >
            <span className="text-[12px] leading-4 text-white/70">Built For</span>
            <div className="font-display text-[40px] leading-[46px] tracking-[-1px] lg:text-[56px] lg:leading-[60px]">Parents &amp; Kids</div>
          </Reveal>
          <Reveal
            variant="up"
            delay={100}
            className="flex h-[250px] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#0d8a68] to-[#06301f] p-[26px] text-white md:h-[380px]"
          >
            <span className="text-[12px] leading-4 text-white/70">Delivery Time</span>
            <div className="font-display text-[48px] leading-[52px] tracking-[-1px] lg:text-[64px] lg:leading-[68px]">2 Weeks</div>
          </Reveal>
          <Reveal
            variant="up"
            delay={200}
            className="flex h-[250px] flex-col rounded-[18px] bg-[#0b2e22] p-[26px] md:h-[380px]"
          >
            <span className="text-[12px] leading-4 text-[#9db8a8]">What&apos;s Included</span>
            <ul className="mt-5 list-disc pl-[22px] text-[17px] leading-[22px] lg:text-[20px] lg:leading-6">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            variant="up"
            delay={300}
            className="flex h-[250px] flex-col rounded-[18px] bg-[#0b2e22] p-[26px] md:h-[380px]"
          >
            <span className="text-[12px] leading-4 text-[#9db8a8]">Process</span>
            <div className="mt-5 flex flex-col gap-5">
              {process.map((p) => (
                <p key={p} className="text-[17px] leading-[22px] text-[#b7c9bd] lg:text-[20px] lg:leading-6">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ============ WHY IT WORKS ============ */}
        <section className="border-b border-[#1d4a37] px-[18px] py-[90px] lg:px-[26px] lg:py-[125px]">
          <div className="text-center">
            <span className="text-[12px] leading-4 text-[#9db8a8]">Design Rationale</span>
            <h2 className={`mx-auto mt-5 inline-block max-w-[640px] text-[30px] leading-[34px] tracking-[-1px] lg:text-[40px] lg:leading-[44px] ${kiddosSans.className}`}>
              Why the layout works.
            </h2>
            <svg viewBox="0 0 220 16" fill="none" className="mx-auto mt-1.5 h-3 w-[160px] text-[#f2c14c] lg:w-[200px]" aria-hidden>
              <path
                d="M2 10c18-9 36-9 54 0s36 9 54 0 36-9 54 0 36 9 54 0"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-6 text-[#b7c9bd] lg:text-[16px]">
              A parent searching for a learning platform isn&apos;t scanning for features — they&apos;re looking for a feeling: that their kid will be happy and safe here. This is why the layout gives them that feeling before they&apos;ve read a single word.
            </p>
          </div>

          <div className="mx-auto mt-[52px] grid max-w-[1000px] grid-cols-1 gap-7 lg:mt-16 lg:grid-cols-3">
            {trustPoints.map((t, i) => (
              <Reveal key={t.n} variant="up" delay={i * 100} className="relative">
                <article className="relative h-full rounded-[20px] border border-[#1d4a37] bg-[#0f3326] px-6 pt-9 pb-7 lg:px-7">
                  <span className="absolute -top-3.5 left-5 rounded-[10px] bg-[#f2c14c] px-3 py-1 text-[15px] font-bold leading-none text-[#0b2e22]">
                    {t.n}
                  </span>
                  <h3 className={`inline-block rounded-[10px] bg-[#1d4a37] px-3 py-1.5 text-[16px] leading-[1.25] text-[#f7f3e6] lg:text-[17px] ${kiddosSans.className}`}>
                    {t.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[22px] text-[#b7c9bd] lg:text-[16px] lg:leading-6">{t.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ TESTIMONIAL ============ */}
        <section className="border-b border-[#1d4a37] px-[26px] py-[90px] lg:py-[125px]">
          <div className="text-center">
            <span className="text-[12px] leading-4 text-[#9db8a8]">Testimonial</span>
          </div>
          <div className="mt-[50px] grid grid-cols-1 gap-9 lg:mt-[90px] lg:grid-cols-[49%_51%]">
            <h2 className="text-[32px] leading-9 tracking-[-1px] lg:text-[40px] lg:leading-[44px] lg:tracking-[-1.5px]">
              We build digital
              <br />
              solutions that
              <br />
              convert.
            </h2>
            <Reveal
              variant="left"
              delay={100}
              className="rounded-[20px] bg-[#f7f3e6] p-7 text-[#0b2e22] lg:p-9"
            >
              <blockquote className="relative max-w-[470px] text-[23px] leading-7 tracking-[-1px] lg:text-[29px] lg:leading-[33px]">
                <span className="absolute -top-1.5 -left-[18px] text-brand text-[48px] leading-[48px]" aria-hidden>
                  &ldquo;
                </span>
                Every creative detail was handled with immense care, resulting in something truly gorgeous.
              </blockquote>
              <div className="mt-[21px] flex items-center gap-2.5">
                <img alt="Katherine H." src="/img/testimonial-katherine.webp" className="size-[30px] rounded-full object-cover" />
                <span className="text-[14px] leading-6">Katherine H.</span>
              </div>
              <div className="mt-[25px] text-[14px] leading-6 text-[#5c6f64]">Product Team Lead</div>
            </Reveal>
          </div>
        </section>

        {/* ============ TRUSTED BY ============ */}
        <section className="border-b border-[#1d4a37] px-[26px] py-[90px] text-center lg:py-[125px]">
          <span className="text-[12px] leading-4 text-[#9db8a8]">Trusted by</span>
          <h2 className="mt-5 text-[30px] leading-[34px] tracking-[-1.5px] lg:text-[40px] lg:leading-[44px]">
            The real businesses we&apos;ve designed and built real products for.
          </h2>
          <Reveal variant="fade" delay={150} className="mx-auto mt-16 flex max-w-[640px] flex-wrap items-center justify-center gap-16 lg:mt-20">
            {clients.map((c) => (
              <img key={c.name} alt={c.name} src={c.logo} className="h-10 w-auto object-contain opacity-90 invert lg:h-12" />
            ))}
          </Reveal>
        </section>

        {/* ============ CONTACT ============ */}
        <section className="relative border-b border-[#1d4a37] px-[18px] py-[100px] text-center lg:px-[26px] lg:py-[176px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute top-[30px] left-1/2 size-6 -translate-x-[90px] text-brand lg:top-[50px] lg:size-8 lg:-translate-x-[160px]"
            aria-hidden
          >
            <path
              d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-[12px] leading-4 text-[#9db8a8]">Get In Touch</span>
          <h2 className="mt-5 text-[32px] leading-9 tracking-[-1.5px] lg:text-[40px] lg:leading-[44px]">
            Let&apos;s Build Something
            <br />
            That Converts.
          </h2>
          <p className="mt-[39px] text-[17px] leading-6 lg:text-[20px]">Book a free 15-minute call — no pressure, just a look at what it could be.</p>
          <Reveal variant="zoom" delay={150} className="mt-[39px] inline-block">
            <ContactButton>Start a Project</ContactButton>
          </Reveal>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="px-[18px] py-[40px] lg:px-[26px] lg:py-[51px]">
          <div className="grid grid-cols-1 gap-9 md:grid-cols-[51%_49%]">
            <div>
              <div className="text-[14px] leading-6">VALFRAME</div>
              {site.email && (
                <a href={`mailto:${site.email}`} className="relative mt-[7px] inline-block text-[14px] leading-6 hover:underline">
                  {site.email}
                </a>
              )}
            </div>
            <div>
              <div className="text-[12px] leading-6 text-[#89a295]">Book a Call</div>
              {site.bookingUrl && (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="relative mt-[7px] inline-block text-[14px] leading-6 hover:underline">
                  15-min Demo
                </a>
              )}
              <p className="mt-[27px] max-w-[300px] text-[14px] leading-6">We work with brands across the US, UK and Canada who want their site to feel as good as their product.</p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-[27px] md:grid-cols-[75%_25%] md:items-start">
            <div className="overflow-hidden">
              <TextReveal
                as="div"
                by="char"
                stagger={12}
                parts="VALFRAME"
                className="block text-[min(16vw,118px)] leading-[0.95] font-bold tracking-[-4px] whitespace-nowrap"
              />
            </div>
            <div className="pt-[5px] text-left text-[12px] leading-[18px] text-[#89a295] md:text-right">© 2026 Valframe Web Solutions. All rights reserved.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
