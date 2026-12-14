import type { Metadata, Viewport } from "next";
import { Bebas_Neue } from "next/font/google";
import { ContactProvider } from "@/components/contact";
import ScrollProgress from "@/components/ScrollProgress";
import CookieConsent from "@/components/CookieConsent";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/site";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const title = "Valframe Web Solutions";
const description =
  "Designing structured, scalable, and modern digital architectures from the ground up.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s | Valframe Web Solutions",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: title,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#e32828",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Reveal animations only hide content once JS is running, so a slow
            or failed script never leaves the page blank. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="overflow-x-clip">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[70] -translate-y-[200%] rounded-[6px] bg-brand px-4 py-3 text-[14px] font-medium text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <ContactProvider>{children}</ContactProvider>
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
