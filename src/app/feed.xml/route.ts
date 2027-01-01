import { content } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { buildFeed } from "@/lib/feed";

export const dynamic = "force-static";

export function GET() {
  const { site, pages } = content;
  return new Response(buildFeed(site, pages.blog.title, pages.blog.description, readPosts()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
