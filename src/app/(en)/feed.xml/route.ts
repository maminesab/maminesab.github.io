import { contentFor } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { buildFeed } from "@/lib/feed";

export const dynamic = "force-static";

export function GET() {
  const { site, pages } = contentFor("en");
  return new Response(buildFeed(site, pages.blog, readPosts("en"), "en"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
