// Central SEO configuration for the whole site: business facts, structured
// data (JSON-LD) builders, and small routing tables used for internal
// linking. Update the business info here and every page that imports from
// this file (metadata, schema, footer/home links) stays in sync.
import type { ServiceType } from "./types";

export const BUSINESS_NAME = "MS Alteration";

// Used for metadataBase, canonical URLs, sitemap.ts, and robots.ts.
export const SITE_URL = "https://msalteration.com";

export const PHONE_DISPLAY = "(214) 604-1745";
// E.164 format, required by schema.org's `telephone` property.
export const PHONE_E164 = "+12146041745";
export const BUSINESS_EMAIL = "hasib.skandary@gmail.com";

// This business picks up and delivers, and does not receive customers at a
// storefront, so there is no public street address. Google and schema.org
// both support this as a "service area business": instead of a fixed
// address, the LocalBusiness schema below relies on `areaServed` to say
// where we operate. Do not invent a fake address just to fill this field.
export const PRIMARY_CITY = "Pleasant Hill";
export const PRIMARY_STATE = "CA";
export const SERVICE_AREA_CITIES = [
  "Pleasant Hill",
  "Walnut Creek",
  "Martinez",
  "Concord",
  "Alamo",
  "Danville",
  "San Ramon",
  "Dublin",
  "Pleasanton",
];

// schema.org priceRange accepts either symbols ("$", "$$") or an explicit
// numeric range. An explicit range is more accurate for a service business
// with prices from a $5 button repair up to a $90 suit jacket alteration.
export const PRICE_RANGE = "$5-$90";

// Open every day, 9 AM to 6 PM. Keep this in sync with the hours shown in
// Footer.tsx and the Contact page, since mismatched hours across the site
// and structured data hurts local SEO trust signals.
const OPENING_HOURS = {
  days: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "09:00",
  closes: "18:00",
};

/**
 * Builds the schema.org LocalBusiness JSON-LD rendered once in the root
 * layout. This is the main signal Google uses to understand "who is this
 * business, where do they operate, and when are they open" for local
 * search and map results.
 */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_NAME,
    url: SITE_URL,
    telephone: PHONE_E164,
    priceRange: PRICE_RANGE,
    areaServed: SERVICE_AREA_CITIES.map((city) => ({
      "@type": "City",
      name: `${city}, ${PRIMARY_STATE}`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
  };
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  /** Route path, e.g. "/services/hemming", used to build an absolute URL. */
  path: string;
}

/**
 * Builds a schema.org Service JSON-LD object for one of the individual
 * service landing pages (suit alterations, hemming, etc). Each service page
 * calls this with its own name/description so the markup matches what's
 * actually on the page, which is what Google's structured data guidelines
 * require (no mismatched or hidden schema content).
 */
export function getServiceSchema({ name, description, path }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    areaServed: SERVICE_AREA_CITIES.map((city) => ({
      "@type": "City",
      name: `${city}, ${PRIMARY_STATE}`,
    })),
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_NAME,
      telephone: PHONE_E164,
      url: SITE_URL,
    },
  };
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

/**
 * Builds a schema.org FAQPage JSON-LD object. Pass it the exact same
 * question/answer pairs rendered in the visible accordion, in the same
 * order. Google requires the structured data to match visible page content,
 * so this function takes the same array the UI renders from rather than a
 * separate hardcoded copy.
 */
export function getFaqSchema(items: FaqSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Props for a `<script type="application/ld+json">` tag. JSON.stringify
 * output could theoretically contain a literal "</script>" if a string
 * value ever included one, which would break out of the script tag early,
 * so we escape "<" defensively even though all current inputs are static,
 * developer-authored strings.
 */
export function jsonLdScriptProps(data: unknown) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return { dangerouslySetInnerHTML: { __html: json } };
}

/**
 * Maps each core booking service type to the most relevant dedicated,
 * SEO-focused landing page, so the homepage service cards and other
 * internal links can point somewhere more specific than the general
 * /services pricing page. Not every landing page gets a home card link
 * (e.g. dress-alterations is still reachable via the footer and sitemap).
 */
export const SERVICE_LANDING_PAGES: Record<ServiceType, string> = {
  alterations: "/services/suit-alterations",
  hemming: "/services/hemming",
  repairs: "/services/zipper-repair",
};
