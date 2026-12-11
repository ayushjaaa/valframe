/**
 * Site-wide settings. Fill these in before launch — empty values are hidden
 * on the page rather than shown as dead links.
 */
export const site = {
  /** Shown in the footer and used for the mailto link. */
  email: "info@valframe.com",
  /** WhatsApp number, digits only with country code (used for wa.me links). Empty = hidden. */
  whatsapp: "917222918898",
  /** e.g. "Mumbai, India" */
  location: "",
  /** Calendly / Cal.com link. Empty = "Book a demo" buttons scroll to the on-page form instead. */
  bookingUrl: "https://calendly.com/ayush5555jaiswal/15-min-portal-demo",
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
