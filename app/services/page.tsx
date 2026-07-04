import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { FAQ_ITEMS, PRICE_LIST } from "@/lib/services";
import {
  PRIMARY_CITY,
  PRIMARY_STATE,
  getFaqSchema,
  jsonLdScriptProps,
} from "@/lib/seo";

// This page targets the "tailoring services [city]" keyword.
export const metadata: Metadata = {
  title: `Tailoring Services in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
  description:
    "Explore tailoring services in Pleasant Hill, CA: alterations, hemming, and repairs with clear pricing and turnaround times. Free pickup and delivery, book now.",
  alternates: {
    canonical: "/services",
  },
};

// Dedicated, keyword-specific landing pages linked from this page and the
// footer, so search traffic for a specific service (e.g. "zipper repair
// near me") lands on a page written for that exact intent.
const SERVICE_PAGES = [
  { href: "/services/suit-alterations", label: "Suit Alterations" },
  { href: "/services/dress-alterations", label: "Dress Alterations" },
  { href: "/services/hemming", label: "Hemming" },
  { href: "/services/zipper-repair", label: "Zipper Repair" },
];

// FAQPage structured data built from the exact same Q&A list rendered
// below, so the schema always matches the visible accordion content.
const faqSchema = getFaqSchema(FAQ_ITEMS);

export default function ServicesPage() {
  const categories = Array.from(
    new Set(PRICE_LIST.map((item) => item.category))
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* FAQPage structured data. Placed on the page that renders the
          matching visible FAQ accordion, as required by Google's
          structured data guidelines. */}
      <script type="application/ld+json" {...jsonLdScriptProps(faqSchema)} />

      <h1 className="font-serif text-3xl font-semibold text-navy-900">
        Tailoring Services &amp; Pricing in {PRIMARY_CITY}, {PRIMARY_STATE}
      </h1>
      <p className="mt-2 max-w-2xl text-ink-700">
        Prices below are typical ranges. Your tailor will confirm an exact
        quote at pickup before any work begins.
      </p>

      <ul className="mt-6 flex flex-wrap gap-3">
        {SERVICE_PAGES.map((service) => (
          <li key={service.href}>
            <Link
              href={service.href}
              className="inline-flex rounded-md border border-gold-500/40 bg-cream-50 px-3 py-1.5 text-sm font-medium text-navy-900 hover:bg-cream-100"
            >
              {service.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 overflow-x-auto rounded-lg border border-cream-200">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-cream-100 text-navy-900">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Category
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Item
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) =>
              PRICE_LIST.filter((item) => item.category === category).map(
                (item, index) => (
                  <tr
                    key={`${item.category}-${item.item}`}
                    className="border-t border-cream-200"
                  >
                    <td className="px-4 py-3 text-ink-700">
                      {index === 0 ? item.category : ""}
                    </td>
                    <td className="px-4 py-3 text-ink-900">{item.item}</td>
                    <td className="px-4 py-3 font-medium text-navy-900">
                      {item.price}
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-8 rounded-md bg-cream-100 p-4 text-sm text-ink-700">
        <strong className="text-navy-900">Rush service</strong> (24–48 hours)
        is available on most items for an additional fee. Payment is
        collected on delivery, by cash or card.
      </div>

      <div className="mt-6">
        <Button href="/book" size="lg">
          Schedule a Pickup
        </Button>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-semibold text-navy-900">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-cream-200 rounded-lg border border-cream-200">
          {FAQ_ITEMS.map((faq) => (
            <details key={faq.question} className="group p-4">
              <summary className="cursor-pointer list-none font-medium text-navy-900 marker:content-none">
                <span className="flex items-center justify-between">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="ml-4 text-ink-700 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-ink-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
