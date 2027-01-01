import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { absoluteUrl } from "@/lib/metadata";

const { site } = content;

export const dynamic = "force-static";

// Crawling stays allowed before the release: a crawler must read a page to see its noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl(site, "/sitemap.xml"),
  };
}
