import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Allows every crawler to index the whole site and points them at the
// generated sitemap. Page-level `noindex` (see app/track/page.tsx) still
// applies even though this file allows crawling of that path, since
// "allow to crawl" and "allow to index" are separate signals.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
