import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesOverview from "@/components/home/ServicesOverview";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import ServiceAreaSection from "@/components/home/ServiceAreaSection";
import { BUSINESS_NAME, PRIMARY_CITY, PRIMARY_STATE } from "@/lib/seo";

// Home page targets the "alterations [city]" keyword. Note: the layout's
// title template does NOT apply here, because Next.js only applies a
// layout's title.template to a *different* (nested) route segment's page,
// not to a page.js in the same segment as the layout.js that defines the
// template. Since app/page.tsx is the root segment, same as app/layout.tsx,
// the brand suffix has to be spelled out explicitly.
export const metadata: Metadata = {
  title: `Clothing Alterations in ${PRIMARY_CITY}, ${PRIMARY_STATE} | ${BUSINESS_NAME}`,
  description:
    "Need alterations in Pleasant Hill, CA? MS Alteration offers clothing alterations, hemming, and repairs with free pickup and delivery. Book your pickup now.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <HowItWorks />
      <Testimonials />
      <ServiceAreaSection />
    </>
  );
}
