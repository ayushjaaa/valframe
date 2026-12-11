import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

const audiences = ["Startups", "Small Businesses", "Growing Brands", "E-commerce", "Personal Brands"];

// The problems clients come to us with, and what we do about each one.
const problems = [
  {
    problem: "Our website looks outdated and barely brings in enquiries.",
    outcome: "A fast, modern website built to turn visitors into leads — and easy for you to update.",
    tag: "Website",
  },
  {
    problem: "People don’t remember us, and we look like everyone else.",
    outcome: "A clear brand identity — logo, colours and type — that people recognise and trust.",
    tag: "Branding",
  },
  {
    problem: "We’re not sure how to explain what we do or who it’s for.",
    outcome: "Sharp positioning and messaging, so the right customers get it in seconds.",
    tag: "Strategy",
  },
  {
    problem: "We post and run ads, but nothing really lands.",
    outcome: "Campaigns, social content and motion designed around one idea that actually performs.",
    tag: "Content",
  },
];

export default function HowWeHelp() {
  return (
    <Section id="how-we-help" label="Who We Help">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Sound familiar? We fix that."
            titleClass="lg:w-[640px]"
            copy="We partner with ambitious businesses that know they should look better online — and want it to bring in real customers."
          />
          <Reveal as="ul" delay={200} className="flex flex-wrap gap-2.5">
            {audiences.map((a) => (
              <li
                key={a}
                className="rounded-[30px] border border-black/15 px-5 py-3 text-[15px] leading-none font-medium"
              >
                {a}
              </li>
            ))}
          </Reveal>
        </div>

        <ul className="flex flex-col gap-4">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.tag} delay={i * 100}>
              <div className="group grid grid-cols-1 items-center gap-6 rounded-[20px] bg-white p-6 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand hover:text-white md:p-[30px] lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] lg:gap-10">
                <div className="flex flex-col gap-3">
                  <span className="text-[14px] leading-none font-medium tracking-wide text-black/40 uppercase transition-colors duration-500 group-hover:text-white/60">
                    The problem
                  </span>
                  <p className="text-[20px] leading-[1.3] text-black/60 transition-colors duration-500 group-hover:text-white/80 md:text-[24px]">
                    “{p.problem}”
                  </p>
                </div>

                <span
                  aria-hidden
                  className="flex size-14 items-center justify-center rounded-full border border-black/15 transition-[background-color,border-color,transform] duration-500 group-hover:border-white group-hover:bg-white max-lg:rotate-90 lg:group-hover:translate-x-1"
                >
                  <svg viewBox="0 0 24 24" className="size-6 stroke-brand" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>

                <div className="flex flex-col gap-3">
                  <span className="flex items-center gap-3 text-[14px] leading-none font-medium tracking-wide uppercase">
                    <span className="text-brand transition-colors duration-500 group-hover:text-white">What we do</span>
                    <span className="rounded-[30px] border border-black/15 px-3 py-1.5 text-[12px] transition-colors duration-500 group-hover:border-white/50">
                      {p.tag}
                    </span>
                  </span>
                  <p className="text-[20px] leading-[1.3] font-medium md:text-[24px]">{p.outcome}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
