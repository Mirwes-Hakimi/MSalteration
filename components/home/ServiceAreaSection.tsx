import Button from "@/components/ui/Button";
import { SERVICE_AREA_ZIPS } from "@/lib/service-area";

// Shows the covered zip codes alongside an embedded map of the service area.
// Uses Google's keyless "output=embed" iframe, centered on Contra Costa
// County so the whole Tri-Valley coverage area is visible.
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Contra+Costa+County,+CA&z=10&output=embed";

export default function ServiceAreaSection() {
  return (
    <section className="bg-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-navy-900">
          Our Service Area
        </h2>
        <p className="mt-2 max-w-2xl text-ink-700">
          Free pickup and delivery is currently available across Pleasant
          Hill, Walnut Creek, Martinez, Concord, Alamo, Danville, San Ramon,
          Dublin, and Pleasanton, California. Enter your zip code during
          booking to confirm coverage.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="h-64 overflow-hidden rounded-lg border border-cream-200">
            <iframe
              title="Map of the Contra Costa / Tri-Valley cities currently served"
              src={MAP_EMBED_SRC}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {SERVICE_AREA_ZIPS.map((zip) => (
                <li
                  key={zip}
                  className="rounded-md border border-gold-500/40 bg-cream-50 px-3 py-2 text-center text-sm font-medium text-navy-900"
                >
                  {zip}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Button href="/book">Check My Address</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
