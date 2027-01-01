import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { absoluteUrl } from "@/lib/metadata";
import { publicRoutes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const published = readPosts().filter((post) => !post.draft);
  return publicRoutes(content.projects, published).map((route) => ({ url: absoluteUrl(content.site, route) }));
}
