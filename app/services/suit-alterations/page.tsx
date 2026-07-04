import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

const TITLE = `Suit Alterations in ${PRIMARY_CITY}, ${PRIMARY_STATE}`;

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Get expert suit alterations in Pleasant Hill, CA, from jacket and pants adjustments to full resizing. Free pickup and delivery included. Book your pickup today.",
  alternates: {
    canonical: "/services/suit-alterations",
  },
};

export default function SuitAlterationsPage() {
  return (
    <ServicePage
      h1={TITLE}
      paragraphs={[
        "A suit that fits right changes how you look and how you feel. Our tailors handle jacket, pants, and vest alterations for suits worn to work, weddings, and everyday occasions.",
        "Common suit alterations include taking in or letting out the jacket, shortening sleeves, hemming pants, and adjusting the waist. We pick up your suit, complete the work, and deliver it back to your door.",
        "No shop visit required. Schedule a pickup window that fits your day and we'll handle the rest.",
      ]}
      pricingLines={[
        "Suit jacket, take in or out: $45 to $90",
        "Pants alterations for a suit: priced the same as our standard hemming and waist services",
      ]}
      turnaround="Most suit alterations are completed within 3 to 5 business days from pickup. Rush service is available for an additional fee."
      schemaName="Suit Alterations"
      schemaDescription="Professional suit alterations including jacket, pants, and vest adjustments, with free pickup and delivery."
      path="/services/suit-alterations"
    />
  );
}
