import type { MetadataRoute } from "next";
import { contentFor } from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

// Crawling stays allowed before the release: a crawler must read a page to see its noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl(contentFor("en").site, "/sitemap.xml"),
  };
}
