import type { Post } from "./content/documents";
import type { Profile, SiteConfig } from "./content/schemas";

const safeJson = (data: object) => JSON.stringify(data).replaceAll("<", "\\u003c");

/** Person data for search engines, as JSON that is safe inside a <script> element. */
export function personJsonLd(site: SiteConfig, profile: Profile): string {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${site.url}/`,
    sameAs: profile.links.map((link) => link.url),
    ...(site.professionalTitle ? { jobTitle: site.professionalTitle } : {}),
  };
  return safeJson(person);
}

export function articleJsonLd(site: SiteConfig, post: Post): string {
  return safeJson({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.description,
    url: `${site.url}/blog/${post.slug}/`,
    author: { "@type": "Person", name: site.name, url: `${site.url}/` },
    ...(post.date ? { datePublished: post.date } : {}),
  });
}
