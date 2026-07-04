import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

const TITLE = `Zipper Repair in ${PRIMARY_CITY}, ${PRIMARY_STATE}`;

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Reliable zipper repair and replacement in Pleasant Hill, CA for jackets, pants, and dresses. Free pickup and delivery included. Schedule your pickup now.",
  alternates: {
    canonical: "/services/zipper-repair",
  },
};

export default function ZipperRepairPage() {
  return (
    <ServicePage
      h1={TITLE}
      paragraphs={[
        "A broken zipper doesn't mean the end of your favorite jacket, pants, or dress. We repair and replace zippers on all types of garments.",
        "From a zipper pull that's come off to a full zipper replacement, our tailors match the original zipper weight and color for a seamless repair.",
        "Just describe the issue when you book and we'll bring what's needed to get it fixed.",
      ]}
      pricingLines={["Zipper replacement: $20 to $35"]}
      turnaround="Most zipper repairs are completed within 3 to 5 business days from pickup."
      schemaName="Zipper Repair"
      schemaDescription="Zipper repair and replacement for jackets, pants, and dresses, with free pickup and delivery."
      path="/services/zipper-repair"
    />
  );
}
