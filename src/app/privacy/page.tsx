import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Valframe Web Solutions collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="relative flex min-h-dvh flex-col bg-hero">
      <Nav />

      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-8 px-5 pt-32 pb-24 md:px-10">
        <div className="flex flex-col gap-2">
          <p className="font-display text-[26px] uppercase">Privacy Policy</p>
          <p className="text-[14px] text-black/50">Last updated: December 2026</p>
        </div>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">What we collect</h2>
          <p>
            When you fill out a contact or demo-booking form on this site, we collect the details you
            provide — name, email, company and project information — solely to respond to your enquiry.
            We do not sell or rent this information to anyone.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Cookies &amp; analytics</h2>
          <p>
            With your consent, we use Google Analytics to understand how visitors use this site (pages
            viewed, general location, device type). This is anonymized, aggregate usage data — it is
            never used to identify you personally. You can accept or decline analytics cookies from the
            banner shown on your first visit, and change your choice at any time from the
            &quot;Cookie settings&quot; link in the footer. No analytics cookies are set until you accept.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">How we use your data</h2>
          <p>
            Contact form submissions are delivered to our inbox to respond to your enquiry. We retain
            this information only as long as needed to handle the enquiry or, if you become a client,
            for the duration of our working relationship and as required for our records.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Third parties</h2>
          <p>
            We use third-party services to run this site and respond to enquiries, including Resend
            (email delivery), Google Analytics (optional, consent-based analytics), WhatsApp
            (messaging, if you choose to contact us there), and Calendly or Cal.com (demo bookings, if
            you book a call). Each handles data under its own privacy policy.
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Your rights</h2>
          <p>
            You can ask us what information we hold about you, ask us to correct it, or ask us to delete
            it, by emailing{" "}
            {site.email && (
              <a href={`mailto:${site.email}`} className="font-medium text-black underline underline-offset-2">
                {site.email}
              </a>
            )}
            .
          </p>
        </section>

        <section className="flex flex-col gap-3 text-[16px] leading-[1.6] text-black/70">
          <h2 className="text-[20px] font-medium text-black">Contact</h2>
          <p>
            Questions about this policy? Email us at{" "}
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
