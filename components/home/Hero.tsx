import Button from "@/components/ui/Button";

// Above-the-fold section: the core value proposition and primary CTA.
// Mobile-first since most visitors arrive on a phone. A gradient background
// with soft color blobs keeps the deep navy from reading as flat black.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-navy-900 via-navy-800 to-navy-600 text-cream-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-gold-400/15 px-3 py-1 text-sm font-semibold uppercase tracking-widest text-gold-400">
            Tailoring, picked up and delivered
          </p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Perfectly tailored clothes, without leaving home.
          </h1>
          <p className="mt-6 text-lg text-cream-200/90">
            Schedule a free pickup, we alter or repair your garment, and
            deliver it back to your door. No shop visit required.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/book" size="lg" variant="secondary">
              Schedule a Pickup
            </Button>
            <Button
              href="/services"
              size="lg"
              variant="outline"
              className="border-cream-50 text-cream-50 hover:bg-cream-50 hover:text-navy-900"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
