/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import AuraCountdown from "@/components/AuraCountdown";
import Footer from "@/components/Footer";
import { Reveal, TextReveal } from "@/components/motion";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "AURA — Fashion Storefront Concept | Valframe",
  description: "A full Figma-to-code build of a fashion e-commerce concept, demonstrating how Valframe turns a design file into a real, working page.",
};

const img = (name: string) => `/img/work/aura/${name}.webp`;

function IconHeart({ filled = false }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill={filled ? "#e11d2e" : "none"} stroke="currentColor" strokeWidth={1.5}>
      <path d="M12 21s-7.5-4.6-10.1-9.1C.3 9 1.4 5.3 4.8 4.2c2-0.6 4.1 0.2 5.3 1.9l1.9 2.6 1.9-2.6c1.2-1.7 3.3-2.5 5.3-1.9 3.4 1.1 4.5 4.8 2.9 7.7C19.5 16.4 12 21 12 21Z" />
    </svg>
  );
}
function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" strokeLinecap="round" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M6 7h12l1 14H5L6 7Z" strokeLinejoin="round" />
      <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" />
    </svg>
  );
}
function IconUser() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.5-4 4-6 7.5-6s6 2 7.5 6" strokeLinecap="round" />
    </svg>
  );
}
function IconChevron() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconStar({ filled = true }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill={filled ? "#eede05" : "none"} stroke={filled ? "#eede05" : "#d9d9d9"} strokeWidth={1.2}>
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21l1.2-6.9-5-4.9 6.9-1L12 2Z" strokeLinejoin="round" />
    </svg>
  );
}

const navLinks = ["Home", "Shop", "Collection", "Best Sellers", "Pages"];

function AuraHeader() {
  return (
    <Reveal as="header" variant="fade" className="border-b border-black/10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[20px] px-[40px] pt-[24px] pb-[20px] lg:px-[100px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif text-[30px] italic">AURA</p>
          <div className="flex w-full max-w-[493px] items-center justify-between bg-white px-[20px] py-[12px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)] md:w-[493px]">
            <span className="text-[14px] text-black/40">Find your couture...</span>
            <IconSearch />
          </div>
          <div className="flex items-center gap-[20px]">
            <span className="flex items-center justify-center bg-white p-[10px] transition-transform hover:-translate-y-0.5">
              <IconHeart />
            </span>
            <span className="flex items-center justify-center bg-white p-[10px] transition-transform hover:-translate-y-0.5">
              <IconBag />
            </span>
            <span className="flex items-center justify-center bg-white p-[10px] transition-transform hover:-translate-y-0.5">
              <IconUser />
            </span>
            <span className="flex items-center gap-[8px] border border-black/10 px-[14px] py-[8px] text-[13px] tracking-wide uppercase">
              Couture <IconChevron />
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-[10px]">
            {navLinks.map((l) => (
              <span key={l} className="border border-black/10 px-[16px] py-[9px] text-[15px] transition-colors hover:bg-black hover:text-white">
                {l}
              </span>
            ))}
          </nav>
          <span className="relative flex items-center bg-[radial-gradient(circle,_#f9e7ab,_#e2bc4f)] px-[16px] py-[9px] text-[13px] font-medium tracking-wide uppercase">
            Style Studio
            <span className="absolute -top-2 -right-2 animate-pulse bg-[#e11d2e] px-[7px] py-[3px] text-[9px] font-medium text-white">New</span>
          </span>
        </div>
      </div>
    </Reveal>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f9f9f9] px-[40px] pt-[60px] pb-[80px] lg:px-[100px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-[25px]">
          <Reveal as="p" delay={0} className="text-[18px]">
            Express yourself
          </Reveal>
          <div className="relative">
            <TextReveal
              as="p"
              by="char"
              stagger={18}
              delay={120}
              className="font-serif text-[64px] leading-[0.95] font-light tracking-tight sm:text-[90px] lg:text-[110px]"
              parts={[{ text: "Trendy" }]}
            />
            <p className="relative inline-block font-serif text-[64px] leading-[0.95] font-light tracking-tight sm:text-[90px] lg:text-[110px]">
              <TextReveal as="span" by="char" stagger={18} delay={420} parts={[{ text: "Looks" }]} />
              <Reveal
                as="span"
                variant="fade"
                delay={900}
                className="pointer-events-none absolute -inset-x-6 -inset-y-4 block h-[120%] w-[120%]"
              >
                <svg viewBox="0 0 262 142" className="size-full" fill="none" stroke="#c75b39" strokeWidth={2}>
                  <ellipse cx="131" cy="71" rx="125" ry="65" />
                </svg>
              </Reveal>
            </p>
          </div>
          <Reveal as="p" delay={300} className="max-w-[320px] text-[18px] text-black/70">
            It&apos;s hard to look good if you don&apos;t feel comfortable.
          </Reveal>
          <Reveal delay={400}>
            <span className="w-fit rounded-full bg-[#eede05] px-[20px] py-[12px] text-[15px] font-medium transition-transform hover:-translate-y-0.5">Shop The Collection</span>
          </Reveal>

          <Reveal delay={500} className="mt-[20px] flex items-center gap-[20px]">
            <div className="flex -space-x-5">
              <img alt="" src={img("circ1")} className="size-[48px] rounded-full border-2 border-white object-cover" />
              <img alt="" src={img("circ2")} className="size-[48px] rounded-full border-2 border-white object-cover" />
              <img alt="" src={img("circ3")} className="size-[48px] rounded-full border-2 border-white object-cover" />
            </div>
            <p className="text-[16px]">
              Trusted by <span className="font-bold">50k+</span> fashion lovers
            </p>
          </Reveal>
        </div>

        <Reveal variant="zoom" delay={150} className="relative mx-auto aspect-[544/815] w-full max-w-[460px]">
          <img alt="Model wearing a green knit top" src={img("hero-model")} className="absolute inset-0 size-full rounded-[18px] object-cover" />

          <Reveal variant="right" delay={700} className="absolute top-[20%] -right-[6%] hidden flex-col gap-[8px] rounded-[10px] bg-white px-[14px] py-[10px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)] sm:flex">
            <p className="text-[14px] font-bold whitespace-nowrap">Modern Elegance</p>
          </Reveal>

          <Reveal variant="fade" delay={850} className="absolute -top-[6%] right-[2%] hidden gap-[8px] rounded-[6px] sm:flex">
            {["avatar1", "avatar2", "avatar3"].map((a) => (
              <span key={a} className="size-[62px] overflow-hidden rounded-[6px] border border-white/60 opacity-90 shadow">
                <img alt="" src={img(a)} className="size-full object-cover" />
              </span>
            ))}
          </Reveal>

          <Reveal variant="left" delay={950} className="absolute -bottom-[6%] left-[4%] flex flex-col items-start gap-[6px] rounded-[4px] bg-white px-[14px] py-[10px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)]">
            <span className="h-[36px] w-[110px] bg-[repeating-linear-gradient(90deg,#000_0_2px,transparent_2px_5px)]" aria-hidden />
            <p className="text-[18px] font-bold">2025-2026</p>
          </Reveal>
        </Reveal>
      </div>
    </section>
  );
}

const newArrivals = [
  { title: "AOTE BAG - VARIANT IMAGE SET", price: "$142", image: "prod-bag", cta: "bg-[#eede05]" },
  { title: "RIB AINE LS TOP - CHOCOLATE", price: "$46", image: "prod-top", heart: true },
  { title: "NORA JEANS - BLACK CORD", price: "$52", image: "prod-jeans" },
  { title: "MANFRED WALLET - TOFFEE", price: "$30", image: "prod-wallet" },
  { title: "TOTE BAG - BLACK", price: "$285", image: "prod-tote" },
  { title: "HERE COMES THE SUN T-SHIRT", price: "$350", image: "prod-tshirt", heart: true },
];

function NewArrivals() {
  return (
    <section className="bg-white px-[40px] py-[90px] lg:px-[100px]">
      <div className="mx-auto flex max-w-[1282px] flex-col gap-[50px]">
        <div className="flex flex-col items-start justify-between gap-4 capitalize md:flex-row md:items-end">
          <TextReveal as="h2" by="word" className="font-serif text-[48px] leading-[1] font-semibold sm:text-[64px] lg:text-[72px]" parts={[{ text: "New Arrivals" }]} />
          <Reveal as="p" delay={200} className="max-w-[180px] text-right text-[16px] text-black/40">
            Discover the latest ready-to-wear dresses.
          </Reveal>
        </div>

        <Reveal className="flex flex-wrap gap-[16px]">
          {["All", "Dresses", "Bottoms"].map((t, i) => (
            <span key={t} className={`px-[20px] py-[14px] text-[16px] font-medium capitalize transition-colors ${i === 0 ? "bg-[#eede05]" : "border border-black/40 hover:bg-black hover:text-white"}`}>
              {t}
            </span>
          ))}
        </Reveal>

        <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 100} className="group flex flex-col gap-[20px] bg-[#f7f7f7] p-[16px]">
              <div className="relative h-[300px] w-full overflow-hidden">
                <img alt={p.title} src={img(p.image)} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {p.heart && (
                  <span className="absolute top-[12px] right-[12px] flex size-[32px] items-center justify-center rounded-full bg-white">
                    <IconHeart filled />
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[16px] text-black/50">{p.title}</p>
                <p className="shrink-0 text-[20px] font-medium">{p.price}</p>
              </div>
              <span className={`flex h-[48px] w-full items-center justify-center text-[15px] font-medium capitalize transition-colors group-hover:bg-black group-hover:text-white ${p.cta ?? "bg-white"}`}>Add To Cart</span>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto w-fit">
          <span className="rounded-full bg-[#eede05] px-[24px] py-[13px] text-[15px] font-medium transition-transform hover:-translate-y-0.5">Shop Dresses</span>
        </Reveal>
      </div>
    </section>
  );
}

function PromoStrip() {
  const items = ["Feel Authentic", "Get offer 20%", "Feel Authentic", "Get offer 20%", "Feel Authentic", "Get offer 20%"];
  const track = (
    <span className="flex shrink-0 items-center gap-[40px] pr-[40px] text-[20px] font-medium text-white sm:text-[26px]">
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-[16px] whitespace-nowrap">
          {t} <IconStar />
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee overflow-hidden bg-black py-[20px] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="marquee-track">
        {track}
        {track}
      </div>
    </div>
  );
}

function Showcase() {
  return (
    <section className="bg-white px-[40px] py-[80px] lg:px-[100px]">
      <div className="mx-auto grid max-w-[1282px] grid-cols-1 gap-[24px] md:grid-cols-2">
        {[
          { image: "showcase-left", title: "Buy Now Or Cry Later", copy: "These stocks won't last forever." },
          { image: "showcase-right", title: "Be Free. Be Beautiful.", copy: "Express your wild side with these shirts." },
        ].map((s, i) => (
          <Reveal key={s.title} variant="clip" delay={i * 150} className="group relative aspect-[624/786] overflow-hidden">
            <div className="absolute inset-0">
              <img alt={s.title} src={img(s.image)} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-[40px] left-[40px] flex flex-col items-start gap-[20px] text-white">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-serif text-[36px] leading-[1.1] font-semibold capitalize sm:text-[44px]">{s.title}</p>
                  <p className="text-[18px]">{s.copy}</p>
                </div>
                <span className="rounded-full bg-[#eede05] px-[20px] py-[10px] text-[15px] font-medium text-black transition-transform group-hover:-translate-y-0.5">Explore</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const dresses = [
  { title: "Bloomin Short-Sleeve", price: "$275.00", color: "White", fabric: "100% Cotton Canvas", image: "dress-1" },
  { title: "Southern Floral Top", price: "$155.00", color: "Blue & Black", fabric: "100% Cotton", image: "dress-2" },
  { title: "AKSA JUMPER - CHAMBRAY BLUE", price: "$18.30", color: "Sky Blue", fabric: "100% Cotton", image: "dress-3", heart: true },
  { title: "Mika Long-Sleeve", price: "$26.00", color: "Black", fabric: "100% Cotton", image: "dress-4" },
  { title: "VESTIDO EFREN - NEGRO", price: "$590.00", color: "Brown", fabric: "100% Wool", image: "dress-5" },
];

function NewInDresses() {
  return (
    <section className="bg-[#fafafa] px-[40px] py-[90px] lg:px-[100px]">
      <div className="mx-auto flex max-w-[1282px] flex-col items-center gap-[50px]">
        <div className="flex flex-col items-center gap-[16px] text-center">
          <TextReveal as="h2" by="word" className="font-serif text-[48px] leading-[1.15] font-semibold capitalize sm:text-[64px]" parts={[{ text: "New In Dresses & Jumpsuits" }]} />
          <Reveal as="p" delay={200} className="text-[18px] text-black/50">
            Best dresses for the upcoming fall season
          </Reveal>
        </div>
        <div className="flex w-full flex-wrap justify-center gap-[24px]">
          {dresses.map((d, i) => (
            <Reveal key={d.title} delay={(i % 5) * 80} className="group flex w-[260px] flex-col gap-[14px]">
              <div className="relative h-[280px] w-full overflow-hidden bg-[#f3f3f3]">
                <img alt={d.title} src={img(d.image)} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-[12px] right-[12px] flex size-[36px] items-center justify-center rounded-full border border-black/10 bg-white/90">
                  <IconHeart filled={d.heart} />
                </span>
              </div>
              <div className="flex flex-col gap-[4px]">
                <p className="text-[17px]">{d.title}</p>
                <p className="text-[15px] text-black/50">{d.price}</p>
              </div>
              <p className="text-[13px] text-black/60">
                {d.color} · {d.fabric}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoCallout({ label, top, line, side }: { label: string; top: string; line: { top: string; height: string; x: string }; side: "left" | "right" }) {
  return (
    <>
      <span className={`absolute z-10 bg-white px-[20px] py-[10px] text-[18px] font-bold [text-box-trim:trim-both] [text-box-edge:cap_alphabetic] ${side === "left" ? "left-[7.5%]" : "right-[9.5%]"}`} style={{ top }}>
        {label}
      </span>
      <span className="absolute w-px rounded-full bg-[#c4c4c4]" style={{ left: line.x, top: line.top, height: line.height }} />
      <span className="absolute size-[11px] -translate-x-1/2 translate-y-1/2 rounded-full bg-white ring-1 ring-black/15" style={{ left: line.x, top: `calc(${line.top} + ${line.height})` }} />
    </>
  );
}

function LaborDaySale() {
  return (
    <section className="flex flex-col items-center gap-[40px] bg-[#f9f9f9] px-[40px] py-[90px] lg:px-[100px]">
      <TextReveal as="h2" by="word" className="font-serif text-[48px] font-semibold sm:text-[64px]" parts={[{ text: "Labor Day Sale" }]} />
      <Reveal delay={200}>
        <span className="rounded-full bg-[#eede05] px-[20px] py-[12px] text-[15px] font-medium transition-transform hover:-translate-y-0.5">Shop Now</span>
      </Reveal>
      <Reveal variant="zoom" delay={300} className="relative h-[520px] w-full max-w-[1280px] overflow-hidden bg-gradient-to-t from-[#a8a5a5] to-[#f2f2f2] sm:h-[650px]">
        <img alt="Group of friends modelling the fall collection" src={img("sale-group")} className="absolute inset-0 size-full object-cover" />
        <AuraCountdown />
        <PhotoCallout label="Mustard" top="29%" side="left" line={{ x: "11.5%", top: "34%", height: "12%" }} />
        <PhotoCallout label="Sage Vest" top="20%" side="right" line={{ x: "88.5%", top: "25%", height: "13%" }} />
      </Reveal>
    </section>
  );
}

const testimonials = [
  { name: "Mary D. Williams", stars: 5, quote: "Fast delivery and amazing customer service. The accessories really complete my outfits." },
  { name: "Sharon W. Sternberg", stars: 5, quote: "I absolutely love the new collection! The quality is outstanding, the fit is perfect, and every piece feels premium." },
  { name: "Penny A. Barron", stars: 5, quote: "The shoes are incredibly comfortable, and the designs are so modern. Highly recommend" },
];

function Testimonials() {
  return (
    <section className="bg-[#fafafa] px-[40px] py-[90px] lg:px-[100px]">
      <div className="mx-auto flex max-w-[1282px] flex-col items-center gap-[50px]">
        <TextReveal as="h2" by="word" className="font-serif text-[40px] font-semibold sm:text-[56px]" parts={[{ text: "Hear From Our Customers" }]} />
        <div className="grid grid-cols-1 gap-[40px] md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120} className="flex flex-col items-center gap-[20px] text-center">
              <div className="flex gap-[4px]">
                {Array.from({ length: t.stars }, (_, si) => (
                  <Reveal key={si} as="span" variant="zoom" delay={i * 120 + si * 60}>
                    <IconStar />
                  </Reveal>
                ))}
              </div>
              <p className="text-[20px] leading-[1.4] text-black/70">{t.quote}</p>
              <p className="text-[16px] font-bold">{t.name}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const posts = [
  { date: "August 30, 2026", title: "Mr Porter teams up with Throwing Fits on capsule collection", copy: "The difference between style and fashion is quality. I am no longer concerned with sensation and innovation, but with the perfection of my style.", image: "blog-1" },
  { date: "September 4, 2026", title: "Modernizing Traditional Rural Craftsmanship Heritage", copy: "Elegance is not the prerogative of those who have just escaped from adolescence, but of those who have already taken possession of their future.", image: "blog-2" },
  { date: "September 9, 2026", title: "Synthesizing Pure Biological Natural Environments", copy: "I adore the challenge of creating truly modern clothes, where a woman's personality and sense of self are revealed.", image: "blog-3" },
];

function LatestNews() {
  return (
    <section className="flex flex-col items-center gap-[50px] bg-white px-[40px] py-[90px] lg:px-[100px]">
      <div className="flex flex-col items-center gap-[16px] text-center">
        <TextReveal as="h2" by="word" className="font-serif text-[48px] font-semibold sm:text-[64px]" parts={[{ text: "Latest News" }]} />
        <Reveal as="p" delay={200} className="text-[18px] text-black/50">
          Latest news from AURA!
        </Reveal>
      </div>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-[32px] md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 120} className="group flex flex-col gap-[20px]">
            <div className="h-[250px] w-full overflow-hidden">
              <img alt={p.title} src={img(p.image)} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col gap-[8px]">
              <p className="text-[14px] text-black/50">{p.date}</p>
              <p className="text-[22px] font-medium">{p.title}</p>
              <p className="text-[15px] text-black/50">{p.copy}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <span className="rounded-full bg-[#eede05] px-[24px] py-[13px] text-[15px] font-medium transition-transform hover:-translate-y-0.5">View All Posts</span>
      </Reveal>
    </section>
  );
}

const footerLinks = ["Home", "About Us", "Best Sellers", "Shop", "Collection", "Pages"];

function AuraFooter() {
  return (
    <footer className="bg-[#f9f9f9] px-[40px] pt-[70px] lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-[40px]">
        <TextReveal as="h3" by="word" className="max-w-[460px] text-center text-[32px] leading-[1.3] uppercase sm:text-[42px]" parts={[{ text: "Designed For Modern Fashion Lovers" }]} />
        <Reveal delay={200} className="flex w-full max-w-[546px] items-center justify-between border-2 border-black/20 py-[10px] pr-[8px] pl-[20px]">
          <span className="text-[16px] text-black/50">Enter Your Email</span>
          <span className="bg-[#eede05] px-[24px] py-[14px] text-[15px] font-semibold transition-transform hover:-translate-y-0.5">Check It Now</span>
        </Reveal>
        <nav className="flex w-full flex-wrap justify-center gap-[24px] border-t border-black/10 pt-[30px] text-[15px] font-medium sm:justify-between">
          {footerLinks.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </nav>
      </div>
      <div className="mt-[30px] flex w-full items-center justify-between bg-[#eede05] px-[20px] py-[16px] text-[13px] sm:px-[60px]">
        <span className="flex gap-[20px]">
          <span>Privacy Policy</span>
          <span>Terms Of Use</span>
        </span>
        <span>© 2026 AURA. All rights reserved.</span>
      </div>
      <p className="overflow-hidden font-serif text-[18vw] leading-[0.8] font-bold whitespace-nowrap text-black/5 uppercase select-none">Fresh AURA</p>
    </footer>
  );
}

export default function AuraFashionConcept() {
  return (
    <main id="main">
      <Nav />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 pt-[120px] pb-8 lg:px-0 lg:pt-[140px]">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] uppercase">
          <Link href="/#works" className="text-black/60 transition-colors hover:text-black">
            Our Works
          </Link>
          <span className="text-brand">/</span>
          <span className="font-medium">AURA — Fashion Storefront Concept</span>
        </nav>
        <p className="max-w-[640px] text-[15px] text-black/50">
          A speculative fashion e-commerce concept, taken from Figma to a fully coded page — the same process we use for every client build. Not an active store; a demonstration of the handoff.
        </p>
      </div>

      <AuraHeader />
      <Hero />
      <NewArrivals />
      <PromoStrip />
      <Showcase />
      <NewInDresses />
      <LaborDaySale />
      <Testimonials />
      <LatestNews />
      <AuraFooter />

      <Footer />
    </main>
  );
}
