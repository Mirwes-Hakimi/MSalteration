import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Every route lives at a static path (no [slug] dynamic segments pulled
// from a database), so the sitemap is just a plain list rather than
// something generated from a data source.
//
// /track is intentionally excluded: it's an account-lookup utility with no
// unique search-worthy content, it's marked `robots: { index: false }` on
// its own page, and it's not linked from primary navigation right now.
const ROUTES = [
  "",
  "/services",
  "/services/suit-alterations",
  "/services/dress-alterations",
  "/services/hemming",
  "/services/zipper-repair",
  "/book",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
