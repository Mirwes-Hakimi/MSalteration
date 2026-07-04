import type { Metadata } from "next";
import BookingFlow from "@/components/booking/BookingFlow";
import { PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

// This page targets the "clothing alterations pickup and delivery [city]"
// keyword, since it's the page that actually converts that search intent.
export const metadata: Metadata = {
  title: `Clothing Alterations Pickup & Delivery in ${PRIMARY_CITY}, ${PRIMARY_STATE}`,
  description:
    "Schedule clothing alterations pickup and delivery in Pleasant Hill, CA in minutes. We pick up, tailor, and deliver your garment. Book your free pickup today.",
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return <BookingFlow />;
}
