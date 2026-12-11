import { CountUp, Reveal } from "./motion";
import { Section } from "./ui";

const stats = [
  { value: "3+", label: "Years Mastery", labelSize: "text-[26px]" },
  { value: "100%", label: "Custom Builds", labelSize: "text-[24px]" },
  { value: "20+", label: "Brands Worldwide", labelSize: "text-[24px]" },
];

export default function Stats() {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 120}
            className="flex h-[242px] flex-col justify-between overflow-clip rounded-[12px] bg-[linear-gradient(180deg,#f0f0f0_0%,#fdf4c2_141.94%)] p-[30px]"
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-[56px] leading-[1.15] tracking-[-1.12px] [text-shadow:0_2px_4px_rgba(0,0,0,0.05)]">
                <CountUp value={s.value} />
              </p>
              <div className="flex items-center gap-[5px]">
                {[0, 1, 2].map((b) => (
                  <span
                    key={b}
                    className={`h-[35px] w-[7px] rounded-[80px] ${b === i ? "bg-brand" : "bg-brand/10"}`}
                  />
                ))}
              </div>
            </div>
            <p className={`${s.labelSize} leading-[1.2] text-black/80`}>{s.label}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
