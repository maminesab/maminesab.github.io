import type { Metadata } from "next";
import type { SiteConfig } from "./content/schemas";

export function siteTitle(site: SiteConfig): string {
  return site.professionalTitle ? `${site.name} | ${site.professionalTitle}` : site.name;
}

export function absoluteUrl(site: SiteConfig, path: string): string {
  return new URL(path, site.url).toString();
}

/** Defaults for the root layout. */
export function buildSiteMetadata(site: SiteConfig): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: siteTitle(site), template: `%s | ${site.name}` },
    description: site.description,
    referrer: "strict-origin-when-cross-origin",
    robots: { index: site.releaseApproved, follow: site.releaseApproved },
  };
}

interface PageInput {
  path: string;
  title?: string;
  description?: string;
  /** false keeps one page out of search engines. The whole site is controlled by releaseApproved. */
  index?: boolean;
}

/** Metadata of one page. Next.js replaces nested objects, so Open Graph is always complete. */
export function buildPageMetadata(site: SiteConfig, page: PageInput): Metadata {
  const description = page.description ?? site.description;
  return {
    ...(page.title ? { title: page.title } : {}),
    description,
    ...(page.index === false ? { robots: { index: false, follow: site.releaseApproved } } : {}),
    alternates: { canonical: absoluteUrl(site, page.path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: absoluteUrl(site, page.path),
      title: page.title ?? siteTitle(site),
      description,
    },
    twitter: { card: "summary" },
  };
}
