/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { Reveal, TextReveal } from "./motion";
import SectionLabel from "./SectionLabel";

export function Section({
  id,
  className = "",
  label,
  wideLabel = false,
  children,
}: {
  id?: string;
  className?: string;
  /** Section label ("ABOUT US") shown above the section content. */
  label?: string;
  wideLabel?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-16 md:px-10 lg:px-[100px] lg:py-[100px] ${className}`}
    >
      <div className="relative mx-auto w-full max-w-[1240px]">
        {label && (
          <div className="mb-10">
            <SectionLabel wide={wideLabel}>{label}</SectionLabel>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** Big Bebas heading on the left, grey supporting copy on the right. */
export function SectionIntro({
  title,
  titleClass = "",
  copy,
  copyClass = "",
}: {
  title: string;
  titleClass?: string;
  copy: ReactNode;
  copyClass?: string;
}) {
  return (
    <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <TextReveal
        parts={title}
        className={`font-display text-[56px] leading-[1.2] uppercase md:text-[80px] lg:text-[90px] ${titleClass}`}
      />
      <Reveal
        as="p"
        delay={350}
        className={`text-[18px] leading-[1.3] text-black/60 capitalize lg:w-[433px] lg:shrink-0 lg:text-[20px] ${copyClass}`}
      >
        {copy}
      </Reveal>
    </div>
  );
}

export function ArrowButton({
  href,
  children,
  variant = "red",
  className = "",
  onClick,
  type = "button",
  target,
  rel,
}: {
  /** Renders a link when set, otherwise a button. */
  href?: string;
  children: ReactNode;
  variant?: "red" | "white";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}) {
  const red = variant === "red";
  const Tag = href ? "a" : "button";
  return (
    <Tag
      {...(href ? { href, target, rel } : { type, onClick })}
      className={`group flex cursor-pointer items-center rounded-[6px] border p-2 text-white transition-colors disabled:cursor-wait disabled:opacity-60 ${
        red
          ? "h-10 w-fit min-w-[131px] justify-between gap-3 border-brand text-[14px] hover:bg-brand/15"
          : "gap-5 border-white text-[16px] font-medium hover:bg-white/10"
      } ${className}`}
    >
      <span className="leading-[1.2] whitespace-nowrap">{children}</span>
      <span
        className={`flex size-6 shrink-0 items-center justify-center overflow-clip rounded-[2px] transition-transform group-hover:translate-x-0.5 ${
          red ? "bg-brand" : "bg-white"
        }`}
      >
        <img loading="lazy" decoding="async"
          alt=""
          src={red ? "/img/arrow-right-white.svg" : "/img/arrow-right-black.svg"}
          width={24}
          height={24}
          className="block size-6 max-w-none"
        />
      </span>
    </Tag>
  );
}
