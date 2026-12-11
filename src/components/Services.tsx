import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

function IconMonitor({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

function IconStorefront({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9l1-5h14l1 5" />
      <path d="M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9Z" />
      <path d="M9 13a3 3 0 0 0 6 0" />
    </svg>
  );
}

function IconLayout({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  );
}

function IconSparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </svg>
  );
}

function IconWebApp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M8 14.5l2.5 2-2.5 2M13.5 18.5h3" />
    </svg>
  );
}

function IconPhone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M11 18.5h2" />
    </svg>
  );
}

const featured = {
  n: "02",
  title: "B2B Ecommerce Portals",
  copy: "A headless Shopify wholesale ordering portal, built for wholesalers, e-commerce brands and their retailers — the thing we do best.",
  icon: IconStorefront,
};

const services = [
  {
    n: "01",
    title: "Websites",
    copy: "A fast, modern business website — built in Next.js, ready to grow.",
    icon: IconMonitor,
  },
  {
    n: "03",
    title: "UI/UX Design",
    copy: "The interface designed and tested before a single line of code is written.",
    icon: IconLayout,
  },
  {
    n: "04",
    title: "Branding",
    copy: "A logo and visual identity that makes your business recognisable everywhere.",
    icon: IconSparkle,
  },
  {
    n: "05",
    title: "Web Apps",
    copy: "Dashboards, portals and internal tools — custom-built, not bolted together from templates.",
    icon: IconWebApp,
  },
  {
    n: "06",
    title: "Mobile Apps",
    copy: "iOS and Android apps for your customers or your team, built on the same foundation as your website.",
    icon: IconPhone,
  },
];

function FeaturedCard({ s }: { s: typeof featured }) {
  const Icon = s.icon;
  return (
    <Reveal variant="up">
      <div className="group relative flex cursor-pointer flex-col gap-8 overflow-hidden rounded-[24px] border border-brand/20 bg-brand/[0.06] p-8 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand md:flex-row md:items-center md:justify-between md:p-12">
        <div className="flex flex-col gap-4 md:max-w-[560px]">
          <span className="flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium tracking-wide text-brand uppercase">
            {s.n} · Core Service
          </span>
          <h3 className="font-display text-[36px] leading-[1.1] uppercase text-black transition-colors duration-500 group-hover:text-white md:text-[48px]">
            {s.title}
          </h3>
          <p className="text-[17px] leading-[1.4] text-black/60 transition-colors duration-500 group-hover:text-white/85 md:text-[18px]">
            {s.copy}
          </p>
        </div>
        <span className="flex size-20 shrink-0 items-center justify-center self-start rounded-full bg-white text-brand transition-transform duration-500 group-hover:scale-105 md:size-32 md:self-auto">
          <Icon className="size-9 md:size-14" />
        </span>
      </div>
    </Reveal>
  );
}

function ServiceCard({ s, delay }: { s: (typeof services)[number]; delay: number }) {
  const Icon = s.icon;
  return (
    <Reveal variant="up" delay={delay}>
      <div className="group flex h-full cursor-pointer flex-col gap-5 rounded-[20px] border border-black/[0.07] bg-white p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-brand/25 hover:bg-brand hover:shadow-[0_12px_30px_-10px_rgba(227,40,40,0.25)] md:p-8">
        <div className="flex items-center justify-between">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand/10 text-brand transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
            <Icon className="size-5" />
          </span>
          <span className="text-[13px] font-medium text-black/30 transition-colors duration-500 group-hover:text-white/50">
            {s.n}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-[18px] font-medium text-brand transition-colors duration-500 group-hover:text-white">
            {s.title}
          </h3>
          <p className="text-[15px] leading-[1.35] text-black/60 transition-colors duration-500 group-hover:text-white/80">
            {s.copy}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <Section id="services" label="Our Services" className="overflow-x-clip">
      <div className="flex flex-col gap-16 lg:gap-[90px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="What we build for you."
            titleClass="lg:w-[720px] lg:text-[80px]!"
            copy="Six things, done simply: websites, B2B ordering portals, UI/UX design, branding, web apps and mobile apps."
            copyClass="lg:w-[415px] lg:text-right"
          />
        </div>

        <div className="flex flex-col gap-6">
          <FeaturedCard s={featured} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} s={s} delay={i * 100} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
