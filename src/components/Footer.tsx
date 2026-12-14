/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Reveal, TextReveal } from "./motion";
import { ContactButton } from "./contact";
import { site } from "@/site";
import { CookieSettingsLink } from "./CookieConsent";

const links = [
  { label: "About Us", href: "/about", line: "/img/footer-link-1.svg" },
  { label: "Our Services", href: "/services", line: "/img/footer-link-2.svg" },
  { label: "Our Works", href: "/#works", line: "/img/footer-link-3.svg" },
  { label: "Our Approach", href: "/#teams", line: "/img/footer-link-4.svg" },
  { label: "Testimonial", href: "/#testimonial", line: "/img/footer-link-5.svg" },
];

// Only profiles with a URL in src/site.ts are shown — no dead "#" links.
const socials = [
  { label: "Facebook", icon: "/img/icon-facebook.svg", url: site.socials.facebook },
  { label: "LinkedIn", icon: "/img/icon-linkedin.svg", url: site.socials.linkedin },
  { label: "YouTube", icon: "/img/icon-youtube.svg", url: site.socials.youtube },
  { label: "Instagram", icon: "/img/icon-instagram.svg", url: site.socials.instagram },
].filter((s) => s.url);

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#333] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img loading="lazy" decoding="async" alt="Portrait of a creative developer in a burgundy shirt" src="/img/footer-bg.webp" className="absolute top-0 left-0 size-full max-w-none object-contain object-bottom" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(239,139,4,0.2)_24.485%,rgba(51,51,51,0.1)_75.026%,rgba(239,139,4,0.55)_100%)]" />
      </div>

      <div className="relative mx-auto flex max-w-[1325px] flex-col items-center gap-10 px-5 py-16 md:px-10 lg:gap-[60px] lg:pt-[106px] lg:pb-[103px]">
        <Reveal variant="fade" className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[30px] leading-[1.2] font-bold uppercase">@2026</p>
          <div className="flex w-full flex-col gap-[34px] lg:w-[818px]">
            <img loading="lazy" decoding="async" alt="" src="/img/footer-line.svg" className="block h-px w-full max-w-none" />
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:justify-between">
              {links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="inline-flex flex-col gap-2 text-[16px] leading-[1.2] font-medium whitespace-nowrap hover:opacity-80">
                    {l.label}
                    <img loading="lazy" decoding="async" alt="" src={l.line} className="block h-px w-full max-w-none" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <TextReveal
          as="p"
          parts="Valframe"
          by="char"
          stagger={80}
          className="w-full text-center font-display text-[min(27vw,385px)] leading-[0.85] whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:2px_white] [paint-order:stroke]"
        />

        <Reveal delay={400} className="relative flex w-full flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex w-full max-w-[430px] flex-col gap-[30px]">
            <p className="text-[28px] leading-[1.2] font-medium uppercase md:text-[35px]">
              Ready to build something amazing?
            </p>
            <ContactButton>Let’s Connect</ContactButton>
          </div>
          {socials.length > 0 && (
          <ul className="flex gap-2.5 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Valframe on ${s.label}`}
                  className="flex items-center rounded-[30px] border border-white p-2.5 transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-white/15"
                >
                  <img loading="lazy" decoding="async" alt="" src={s.icon} width={30} height={30} className="block size-[30px]" />
                </a>
              </li>
            ))}
          </ul>
          )}
          <div className="flex flex-col gap-2 lg:items-end">
            {site.whatsapp && (
              <a href={`tel:+${site.whatsapp}`} className="text-[18px] leading-[1.2] font-medium underline-offset-4 hover:underline">
                +{site.whatsapp.slice(0, 2)} {site.whatsapp.slice(2, 7)} {site.whatsapp.slice(7)}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} className="text-[18px] leading-[1.2] font-medium underline-offset-4 hover:underline">
                {site.email}
              </a>
            )}
            {site.location && <p className="text-[14px] leading-[1.2] text-white/80 uppercase">{site.location}</p>}
            <p className="text-[14px] leading-[1.2] uppercase md:text-[16px] lg:whitespace-nowrap">
              © 2026 Valframe Web Solutions. All rights reserved.
            </p>
            <div className="flex gap-3 text-[14px] leading-[1.2] text-white/80">
              <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
              <span aria-hidden="true">·</span>
              <Link href="/terms" className="hover:underline">Terms</Link>
            </div>
            <CookieSettingsLink className="text-[14px] leading-[1.2] text-white/80" />
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
