/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { useContact } from "./contact";
import { ArrowButton } from "./ui";
import { site } from "@/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#works" },
  { label: "FAQ", href: "/services#faq" },
  { label: "About Us", href: "/about" },
];

const servicesMenu = [
  {
    heading: "Ecommerce",
    description: "Build the commerce foundation your wholesale business needs.",
    items: [
      { label: "Shopify Website Design", href: "/services" },
      { label: "Shopify Website Development", href: "/services" },
      { label: "B2B Ecommerce Solutions", href: "/services" },
      { label: "Headless Commerce", href: "/services" },
      { label: "Mobile App Development", href: "/services" },
      { label: "Custom Ecommerce Solutions", href: "/services" },
    ],
  },
  {
    heading: "Design & Branding",
    description: "Design and branding that makes your store impossible to ignore.",
    items: [
      { label: "UI/UX Design", href: "/services" },
      { label: "Branding", href: "/services" },
      { label: "Logo Design", href: "/services" },
    ],
  },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Our Works", href: "/#works" },
  { label: "FAQ", href: "/services#faq" },
];

export default function Nav() {
  const pathname = usePathname();
  const openContact = useContact();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // tuck the bar away while scrolling down, bring it back on any scroll up
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 240);
          last = y;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // lock page scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // lets fixed page widgets (e.g. the WhatsApp bubble) hide themselves while the full-screen menu covers them
  useEffect(() => {
    document.body.classList.toggle("nav-menu-open", menuOpen);
    return () => document.body.classList.remove("nav-menu-open");
  }, [menuOpen]);

  const startProject = () => {
    setMenuOpen(false);
    openContact();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-1/2 z-50 -translate-x-1/2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0"
        }`}
      >
        <nav aria-label="Main" className="relative flex items-center justify-center rounded-b-[18px] bg-black p-2.5">
          <div className="flex items-center justify-center gap-5 sm:gap-20">
            <Link href="/" className="flex shrink-0 items-center">
              <img
                src="/img/valframe-logo.svg"
                alt="Valframe"
                className="h-[22px] w-auto"
              />
            </Link>
            <ul className="hidden items-center justify-end gap-2 text-[14px] font-light whitespace-nowrap text-white/70 sm:flex">
              {links.map((l) => {
                const active = pathname === l.href;
                const hasMenu = l.label === "Services";
                return (
                  <li key={l.label} className={hasMenu ? "group relative" : ""}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block px-2 py-2.5 leading-[1.2] transition-colors hover:text-white ${
                        active
                          ? "text-white after:absolute after:right-2 after:bottom-1 after:left-2 after:h-px after:bg-brand"
                          : ""
                      }`}
                    >
                      {l.label}
                    </Link>
                    {hasMenu && (
                      <div className="invisible fixed top-full left-1/2 z-50 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:visible group-hover:opacity-100">
                        <div className="flex flex-col gap-6 rounded-[18px] border border-white/10 bg-black p-6 whitespace-nowrap shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)]">
                          <div className="flex gap-10">
                            {servicesMenu.map((col) => (
                              <div key={col.heading} className="flex w-[260px] flex-col gap-3">
                                <div className="flex flex-col gap-1.5">
                                  <span className="text-[17px] font-semibold text-white">{col.heading}</span>
                                  <p className="text-[13px] leading-[1.4] whitespace-normal text-white/50">
                                    {col.description}
                                  </p>
                                </div>
                                <div className="h-px w-full bg-white/10" />
                                <div className="flex flex-col gap-0.5">
                                  {col.items.map((item) => (
                                    <Link
                                      key={item.label}
                                      href={item.href}
                                      className="rounded-md px-2 py-1.5 text-[14px] text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                                    >
                                      {item.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center gap-8 border-t border-white/10 pt-4">
                            <button
                              type="button"
                              onClick={openContact}
                              className="text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                            >
                              Talk to Us ↗
                            </button>
                            <Link
                              href="/#works"
                              className="text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                            >
                              See Our Work ↗
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <ArrowButton
              href={site.bookingUrl || undefined}
              target={site.bookingUrl ? "_blank" : undefined}
              rel={site.bookingUrl ? "noopener noreferrer" : undefined}
              onClick={site.bookingUrl ? undefined : openContact}
              className="max-sm:hidden"
            >
              Get Started
            </ArrowButton>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative flex size-10 cursor-pointer items-center justify-center rounded-[6px] border border-brand sm:hidden"
            >
              <span
                className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                  menuOpen ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                  menuOpen ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
          {/* inverted corners that blend the bar into the top edge */}
          <img
            alt=""
            src="/img/nav-corner-l.svg"
            width={20}
            height={20}
            className="absolute top-0 left-[-20px] block size-5 max-w-none rotate-90"
          />
          <img
            alt=""
            src="/img/nav-corner-r.svg"
            width={20}
            height={20}
            className="absolute top-0 right-[-19.9px] block size-5 max-w-none"
          />
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`mobile-menu fixed inset-0 z-40 flex flex-col justify-between bg-black px-6 pt-28 pb-10 text-white sm:hidden ${
          menuOpen ? "is-open" : ""
        }`}
      >
        <ul className="flex flex-col gap-1">
          {mobileLinks.map((l, i) => (
            <li key={l.label} className="overflow-hidden">
              <Link
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{ "--i": i } as CSSProperties}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`mobile-menu-link block py-1 font-display text-[64px] leading-[1.05] uppercase ${
                  pathname === l.href ? "text-brand" : ""
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-foot flex flex-col items-start gap-6">
          <p className="max-w-[300px] text-[16px] leading-[1.35] text-white/70">
            Ready to build something amazing? Tell us about your project.
          </p>
          <ArrowButton onClick={startProject}>Start a Project</ArrowButton>
        </div>
      </div>
    </>
  );
}
