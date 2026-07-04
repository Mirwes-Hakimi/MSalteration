import type { Metadata } from "next";
import OrderLookup from "@/components/tracking/OrderLookup";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Track Your Alteration Order in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
  description:
    "Track your MS Alteration order status in Pleasant Hill, CA. Enter your order ID or phone number to see pickup, alteration, and delivery progress instantly.",
  alternates: {
    canonical: "/track",
  },
  // This is an account-lookup utility, not search-intent content, and it's
  // currently unlinked from primary nav, so it's excluded from indexing
  // and from the sitemap (see app/sitemap.ts).
  robots: {
    index: false,
    follow: true,
  },
};

export default function TrackPage() {
  return <OrderLookup />;
}
