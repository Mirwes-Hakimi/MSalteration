import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

const TITLE = `Pant, Skirt, and Dress Hemming in ${PRIMARY_CITY}, ${PRIMARY_STATE}`;

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Fast, affordable pant, skirt, and dress hemming in Pleasant Hill, CA with free pickup and delivery. Most hems are ready in days. Book your pickup today.",
  alternates: {
    canonical: "/services/hemming",
  },
};

export default function HemmingPage() {
  return (
    <ServicePage
      h1={TITLE}
      paragraphs={[
        "A clean hem is one of the fastest ways to make clothing look tailored. We hem pants, skirts, dresses, and jeans to the exact length you need.",
        "Our tailors match your original stitch style whenever possible, including restoring the factory hem on jeans, so the finished garment looks untouched.",
        "Bring us your pants, skirt, or dress and we'll pick it up, hem it, and deliver it back to your door.",
      ]}
      pricingLines={[
        "Pants hemming: $18 to $25",
        "Skirt or dress hemming: $20 to $35",
        "Jeans, original hem restore: $22",
      ]}
      turnaround="Hemming is one of our fastest services, usually ready within 3 to 5 business days from pickup."
      schemaName="Hemming"
      schemaDescription="Pant, skirt, dress, and jeans hemming with free pickup and delivery."
      path="/services/hemming"
    />
  );
}
