import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  BUSINESS_NAME,
  PRIMARY_CITY,
  PRIMARY_STATE,
  SITE_URL,
  getLocalBusinessSchema,
  jsonLdScriptProps,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// Fallback title/description used only when a page doesn't export its own
// metadata (Next.js merges metadata from layout -> page, and a page-level
// `metadata` export overrides these fields). Every page in this app does
// define its own, more specific metadata, so this mainly covers edge cases
// like the automatic not-found page.
export const metadata: Metadata = {
  // Required so relative URLs used in per-page `alternates.canonical` and
  // `openGraph.images` resolve to absolute URLs in the final HTML.
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Alterations Pickup & Delivery in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    "MS Alteration offers professional clothing alterations, hemming, and repairs in Pleasant Hill, CA with free pickup and delivery. Schedule your pickup today.",
  keywords: [
    "tailor",
    "alterations near me",
    "clothing alterations",
    "hemming",
    "zipper repair",
    "pickup and delivery tailoring",
    "Pleasant Hill CA tailor",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    title: `Alterations Pickup & Delivery in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
    description:
      "Professional clothing alterations, hemming, and repairs with free pickup and delivery across the East Bay and Tri-Valley.",
  },
};

// Structured data describing the business itself (not a specific page).
// Rendered once here so it applies site-wide, per Google's guidance to
// place organization-level LocalBusiness markup on every page (commonly
// done via the shared layout rather than repeating it per page).
const localBusinessSchema = getLocalBusinessSchema();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-50 text-ink-900">
        <script
          type="application/ld+json"
          {...jsonLdScriptProps(localBusinessSchema)}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
