import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

// Google's keyless "output=embed" iframe, centered on Contra Costa County
// so the whole service area is visible. Same approach used on the
// homepage's ServiceAreaSection.
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Contra+Costa+County,+CA&z=10&output=embed";

export const metadata: Metadata = {
  title: `Contact Us for Alterations in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
  description:
    "Contact MS Alteration for clothing alterations and hemming in Pleasant Hill, CA. Ask about pickup and delivery, pricing, or scheduling. Call us today.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-navy-900">
        Contact Us in {PRIMARY_CITY}, {PRIMARY_STATE}
      </h1>
      <p className="mt-2 max-w-2xl text-ink-700">
        Questions about an order, a service, or your coverage area? Send us a
        message or reach out directly.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <ContactForm />

        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
              Business Hours
            </h2>
            <ul className="mt-2 space-y-1 text-sm text-ink-700">
              <li>Every day: 9:00 AM to 6:00 PM</li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
              Phone
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              <a href="tel:+12146041745" className="hover:text-navy-900">
                (214) 604-1745
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
              Email
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              <a
                href="mailto:hasib.skandary@gmail.com"
                className="hover:text-navy-900"
              >
                hasib.skandary@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
              Serving Area
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              Pleasant Hill, Walnut Creek, Martinez, Concord, Alamo, Danville,
              San Ramon, Dublin, and Pleasanton, California.
            </p>
          </div>

          <div className="h-48 overflow-hidden rounded-lg border border-cream-200">
            <iframe
              title="Map showing the service area of MS Alteration"
              src={MAP_EMBED_SRC}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
