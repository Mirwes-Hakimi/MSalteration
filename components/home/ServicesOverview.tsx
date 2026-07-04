import Link from "next/link";
import Card from "@/components/ui/Card";
import ServiceIcon from "./ServiceIcon";
import { SERVICES } from "@/lib/services";
import { SERVICE_LANDING_PAGES } from "@/lib/seo";

// Grid of the core service types. Each card links to its dedicated,
// keyword-specific service page (see app/services/* and lib/seo.ts) rather
// than straight into the booking flow, so search visitors land on content
// written for that exact service first.
export default function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="font-serif text-3xl font-semibold text-navy-900">
          Our Services
        </h2>
        <p className="mt-2 text-ink-700">
          From a quick hem to a perfectly tailored suit, we handle it all.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <Link key={service.id} href={SERVICE_LANDING_PAGES[service.id]}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <ServiceIcon service={service.id} />
              <h3 className="mt-4 font-serif text-lg font-semibold text-navy-900">
                {service.name}
              </h3>
              <p className="mt-2 text-sm text-ink-700">
                {service.description}
              </p>
              <p className="mt-4 text-sm font-semibold text-gold-600">
                {service.startingPrice}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
