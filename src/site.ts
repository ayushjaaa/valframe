/**
 * Site-wide settings. Fill these in before launch — empty values are hidden
 * on the page rather than shown as dead links.
 */
export const site = {
  /** Production domain — no trailing slash. Used for sitemap, robots.txt, canonical/OG tags. */
  url: "https://valframe.com",
  /** Shown in the footer and used for the mailto link. */
  email: "info@valframe.com",
  /** WhatsApp number, digits only with country code (used for wa.me links). Empty = hidden. */
  whatsapp: "917222918898",
  /** e.g. "Mumbai, India" */
  location: "",
  /** Calendly / Cal.com link for the B2B portal demo (/start, nav "Get Started"). Empty = "Book a demo" buttons scroll to the on-page form instead. */
  bookingUrl: "https://calendly.com/ayush5555jaiswal/15-min-portal-demo",
  /** Separate Calendly / Cal.com link for the general "Book 15 min call with us" CTA (homepage StartCta). Empty = opens the contact form instead. */
  generalBookingUrl: "",
  /** B2B portal landing page (/start) demo video. Empty video = poster with "coming soon". */
  demo: {
    /** e.g. "/video/portal-demo.mp4" (put the file in web/public/video/) */
    video: "",
    /** Thumbnail before play — use a screenshot of the portal. Empty = branded placeholder. */
    poster: "",
    /** Live Gemini portal link, shown as "See the live portal" when set. */
    portalUrl: "",
  },
  socials: {
    facebook: "",
    linkedin: "",
    youtube: "",
    instagram: "",
  },
};
