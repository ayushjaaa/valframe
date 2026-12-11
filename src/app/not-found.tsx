/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Nav from "@/components/Nav";
import { ContactButton } from "@/components/contact";
import { TextReveal } from "@/components/motion";

export default function NotFound() {
  return (
    <main id="main" className="relative flex min-h-dvh flex-col overflow-hidden bg-hero">
      <Nav />
      <img alt="" src="/img/glow-l.svg" className="pointer-events-none absolute top-[10%] -left-[20%] w-[60%] max-w-none" />
      <img alt="" src="/img/glow-br.svg" className="pointer-events-none absolute -right-[18%] bottom-[-25%] w-[55%] max-w-none" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center gap-8 px-5 pt-32 pb-16 md:px-10 lg:px-[81px]">
        <p className="font-display text-[26px] uppercase">Page not found</p>
        <TextReveal
          as="h1"
          parts="404"
          by="char"
          stagger={90}
          delay={750}
          className="font-display text-[min(45vw,480px)] leading-[0.85] text-brand"
        />
        <p className="max-w-[440px] text-[20px] leading-[1.3] font-light">
          This page took a creative detour. Let’s get you back to something amazing.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="flex h-10 items-center rounded-[6px] bg-black px-5 text-[14px] text-white transition-colors hover:bg-brand"
          >
            Back to home
          </Link>
          <ContactButton className="text-black!">Start a Project</ContactButton>
        </div>
      </div>
    </main>
  );
}
