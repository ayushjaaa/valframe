import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the Valframe Web Solutions website or work with us.",
};

export default function TermsPage() {
  return (
    <main id="main" className="relative flex min-h-dvh flex-col bg-hero">
      <Nav />

      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-8 px-5 pt-32 pb-24 md:px-10">
        <div className="flex flex-col gap-2">
          <p className="font-display text-[26px] uppercase">Terms of Service</p>
          <p className="text-[14px] text-black/50">Last updated: December 2026</p>
        </div>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Using this website</h2>
          <p>
            This site is published by Valframe Web Solutions (&quot;Valframe&quot;, &quot;we&quot;). Its
            content — case studies, copy, images and design — belongs to Valframe or the clients and
            licensors credited, and is shown here to describe our work. Please don&apos;t copy or reuse it
            without asking us first.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Enquiries &amp; bookings</h2>
          <p>
            Submitting the contact form or booking a demo call doesn&apos;t create a contract between us —
            it just starts a conversation. Project scope, pricing and timelines are agreed separately,
            in writing, before any work begins.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">No guarantees on this site&apos;s content</h2>
          <p>
            We keep this site reasonably up to date, but case studies, pricing ranges and examples are
            illustrative and may change. Nothing on this site is a binding quote or legal/financial
            advice.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Client work</h2>
          <p>
            Actual project terms — deliverables, payment, timelines, support — are set out in the
            proposal or agreement we send you directly, which takes priority over anything on this
            website.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Contact</h2>
          <p>
            Questions about these terms? Email us at{" "}
            {site.email && (
              <a href={`mailto:${site.email}`} className="font-medium text-black underline underline-offset-2">
                {site.email}
              </a>
            )}
            .
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
