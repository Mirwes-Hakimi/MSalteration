const STEPS = [
  {
    number: "1",
    title: "Schedule a pickup",
    description:
      "Pick a service, tell us about your garment, and choose a 2-hour pickup window that fits your day.",
    badge: "bg-gold-500 text-navy-950",
  },
  {
    number: "2",
    title: "We tailor",
    description:
      "Our tailors alter, repair, or craft your garment with the same care as an in-shop visit.",
    badge: "bg-terracotta-500 text-cream-50",
  },
  {
    number: "3",
    title: "We deliver",
    description:
      "Your finished garment is delivered back to your door. Pay only when it arrives.",
    badge: "bg-teal-500 text-cream-50",
  },
];

// Three-step explainer of the pickup -> tailor -> delivery flow.
export default function HowItWorks() {
  return (
    <section className="bg-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-navy-900">
          How It Works
        </h2>

        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number}>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-serif text-lg font-semibold ${step.badge}`}
              >
                {step.number}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-ink-700">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
