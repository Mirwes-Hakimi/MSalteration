import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

const TITLE = `Dress Alterations in ${PRIMARY_CITY}, ${PRIMARY_STATE}`;

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Professional dress alterations in Pleasant Hill, CA for weddings, formalwear, and everyday fit. We offer free pickup and delivery. Schedule your pickup now.",
  alternates: {
    canonical: "/services/dress-alterations",
  },
};

export default function DressAlterationsPage() {
  return (
    <ServicePage
      h1={TITLE}
      paragraphs={[
        "Whether it's a wedding gown, bridesmaid dress, or everyday favorite, our tailors adjust the fit so your dress feels made for you.",
        "We handle hemming, taking in or letting out the bodice, strap adjustments, and zipper repairs, all with free pickup and delivery so you never have to visit a shop.",
        "Have an event coming up? Let us know your date when you book so we can plan around it.",
      ]}
      pricingLines={[
        "Dress, take in or out: $35 to $80",
        "Additional changes such as strap adjustments or zipper repair: priced separately at pickup",
      ]}
      turnaround="Most dress alterations are completed within 3 to 5 business days. For weddings and events, ask about rush service when you book."
      schemaName="Dress Alterations"
      schemaDescription="Professional dress alterations including hemming, take in or out, and zipper repair, with free pickup and delivery."
      path="/services/dress-alterations"
    />
  );
}
