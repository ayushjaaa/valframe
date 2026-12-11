/* eslint-disable @next/next/no-img-element */
import { Reveal } from "./motion";
import { Section, SectionIntro } from "./ui";

function Tag({ children, white = false }: { children: string; white?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[30px] px-5 py-4 text-[16px] leading-none font-medium whitespace-nowrap capitalize ${
        white ? "bg-white" : "border border-black/15"
      }`}
    >
      {children}
    </span>
  );
}

export default function Teams() {
  return (
    <Section id="teams" label="Our Approach">
      <div className="flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10">
          <SectionIntro
            title="Unpacking the vision and intent."
            titleClass="lg:w-[580px]"
            copy="Behind every digital experience lies a thoughtful process and visionary design—crafted with passion, precision, and purpose."
          />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <Reveal className="flex h-[439px] flex-col items-start justify-between overflow-clip rounded-[20px] bg-[#f2f2f2] border border-black/[0.06] p-[30px]">
            <Tag>International Scale</Tag>
            <div className="flex flex-col gap-5 leading-[1.2] capitalize">
              <p className="text-[22px] font-medium">Borderless Creative Power</p>
              <p className="text-[18px] text-black/60">
                Designing immersive digital worlds that leave an unforgettable mark.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150} className="group relative flex h-[439px] flex-col items-start justify-end overflow-clip rounded-[20px] bg-[linear-gradient(180deg,#f9f9f9_0%,#fbdfdf_141.94%)] p-[30px]">
            <div className="absolute top-[-92.67px] left-[-52.08px] flex h-[474.82px] w-[457.83px] items-center justify-center">
              <div className="relative h-[401.66px] w-[379.23px] rotate-[-12.62deg] transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[-4deg] group-hover:scale-105">
                <div className="absolute inset-[-3.61%_-8.57%_-8.09%_-3.82%]">
                  <img loading="lazy" decoding="async"
                    alt="Billboard mockup cropped into an asterisk shape"
                    src="/img/team-asterisk.webp"
                    width={426}
                    height={449}
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            </div>
            <div className="relative">
              <Tag white>We create culture</Tag>
            </div>
          </Reveal>

          <Reveal delay={300} className="flex h-[439px] flex-col items-start justify-between overflow-clip rounded-[20px] bg-[#f2f2f2] border border-black/[0.06] p-[30px]">
            <Tag>Client Score</Tag>
            <div className="flex flex-col gap-[30px] leading-[1.2] capitalize">
              <p className="text-[50px] font-extrabold whitespace-nowrap">4.8/5</p>
              <p className="text-[20px] text-black/60 md:text-[22px]">Rated by 200+ Global Partners</p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
