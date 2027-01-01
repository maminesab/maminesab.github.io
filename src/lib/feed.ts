import type { Post } from "./content/documents";
import type { PageTexts, SiteConfig } from "./content/schemas";
import { type Locale, localePath } from "./i18n";
import { absoluteUrl } from "./metadata";

const escapeXml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** RSS 2.0 feed of the articles in one language. */
export function buildFeed(site: SiteConfig, page: PageTexts["blog"], posts: Post[], locale: Locale): string {
  const url = (path: string) => absoluteUrl(site, localePath(locale, path));
  const items = posts.map((post) => {
    const link = url(`/blog/${post.slug}/`);
    const date = new Date(`${post.date}T00:00:00Z`).toUTCString();
    return `<item><title>${escapeXml(post.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${date}</pubDate><description>${escapeXml(post.description)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(`${site.name}: ${page.title}`)}</title><link>${url("/blog/")}</link><description>${escapeXml(page.description)}</description><language>${locale}</language><atom:link href="${url("/feed.xml")}" rel="self" type="application/rss+xml"/>${items.join("")}</channel></rss>
`;
}
