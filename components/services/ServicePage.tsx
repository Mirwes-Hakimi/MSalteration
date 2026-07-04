import Button from "@/components/ui/Button";
import { getServiceSchema, jsonLdScriptProps } from "@/lib/seo";

interface ServicePageProps {
  /** Rendered as the page's single h1; should contain the target keyword. */
  h1: string;
  /** 2-3 short paragraphs describing the service. */
  paragraphs: string[];
  /** Each line is one price/item, e.g. "Pants hemming: $18 to $25". */
  pricingLines: string[];
  turnaround: string;
  /** Name used in the Service JSON-LD, e.g. "Suit Alterations". */
  schemaName: string;
  /** Description used in the Service JSON-LD (can differ slightly from the visible paragraphs). */
  schemaDescription: string;
  /** Route path, e.g. "/services/hemming", used to build the schema's absolute URL. */
  path: string;
}

// Shared layout for the four keyword-specific service landing pages
// (suit alterations, dress alterations, hemming, zipper repair). They're
// structurally identical, so this component holds the layout and each
// page.tsx only supplies its own copy, pricing, and schema data.
export default function ServicePage({
  h1,
  paragraphs,
  pricingLines,
  turnaround,
  schemaName,
  schemaDescription,
  path,
}: ServicePageProps) {
  const schema = getServiceSchema({
    name: schemaName,
    description: schemaDescription,
    path,
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" {...jsonLdScriptProps(schema)} />

      <h1 className="font-serif text-3xl font-semibold text-navy-900">
        {h1}
      </h1>

      <div className="mt-4 space-y-4 text-ink-700">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-cream-200 bg-cream-100 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-navy-900">
          Pricing
        </h2>
        <ul className="mt-2 space-y-1 text-sm text-ink-700">
          {pricingLines.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      </div>

      <p className="mt-4 text-sm text-ink-700">
        <strong className="text-navy-900">Turnaround: </strong>
        {turnaround}
      </p>

      <div className="mt-8">
        <Button href="/book" size="lg">
          Schedule a Pickup
        </Button>
      </div>
    </div>
  );
}
