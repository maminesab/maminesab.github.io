import type { Post } from "./content/documents";
import type { Profile, SiteConfig } from "./content/schemas";
import { type Locale, localePath } from "./i18n";

const safeJson = (data: object) => JSON.stringify(data).replaceAll("<", "\\u003c");

/** Person data for search engines, as JSON that is safe inside a <script> element. */
export function personJsonLd(site: SiteConfig, profile: Profile, locale: Locale): string {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.professionalTitle,
    url: `${site.url}${localePath(locale, "/")}`,
    image: `${site.url}${profile.portrait.large.src}`,
    sameAs: profile.links.filter((link) => link.id !== "email").map((link) => link.url),
  };
  return safeJson(person);
}

export function articleJsonLd(site: SiteConfig, post: Post, locale: Locale): string {
  return safeJson({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.description,
    inLanguage: locale,
    datePublished: post.date,
    url: `${site.url}${localePath(locale, `/blog/${post.slug}/`)}`,
    author: { "@type": "Person", name: site.name, url: `${site.url}${localePath(locale, "/")}` },
  });
}
