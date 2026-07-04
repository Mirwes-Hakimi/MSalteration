import Card from "@/components/ui/Card";
import { TESTIMONIALS } from "@/lib/services";

// Social proof section built from a static list of customer quotes.
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="font-serif text-3xl font-semibold text-navy-900">
        What Customers Say
      </h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {TESTIMONIALS.map((testimonial) => (
          <Card key={testimonial.name} className="border-t-4 border-t-gold-500">
            <span className="font-serif text-3xl leading-none text-gold-500">
              &ldquo;
            </span>
            <p className="-mt-2 text-sm italic text-ink-700">
              {testimonial.quote}
            </p>
            <p className="mt-4 text-sm font-semibold text-navy-900">
              {testimonial.name}
            </p>
            <p className="text-xs text-ink-700">{testimonial.location}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
