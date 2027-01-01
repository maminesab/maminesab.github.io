import type { Post } from "./content/documents";
import type { SiteConfig } from "./content/schemas";

const escapeXml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** RSS 2.0 feed of the published articles. */
export function buildFeed(site: SiteConfig, title: string, description: string, posts: Post[]): string {
  const items = posts
    .filter((post) => !post.draft && post.date)
    .map((post) => {
      const url = `${site.url}/blog/${post.slug}/`;
      return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escapeXml(post.description)}</description></item>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(`${site.name}: ${title}`)}</title><link>${site.url}/blog/</link><description>${escapeXml(description)}</description><language>${site.locale}</language><atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>${items.join("")}</channel></rss>
`;
}
