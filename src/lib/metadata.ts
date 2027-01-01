import type { Metadata } from "next";
import type { SiteConfig } from "./content/schemas";
import { defaultLocale, type Locale, localePath, locales } from "./i18n";

const openGraphLocales: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

export function siteTitle(site: SiteConfig): string {
  return `${site.name} | ${site.professionalTitle}`;
}

export function absoluteUrl(site: Pick<SiteConfig, "url">, path: string): string {
  return new URL(path, site.url).toString();
}

/** Addresses of one page in every language, for search engines. */
export function languageAlternates(site: Pick<SiteConfig, "url">, path: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(site, localePath(locale, path))])),
    "x-default": absoluteUrl(site, localePath(defaultLocale, path)),
  };
}

/** Defaults for a root layout. */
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
  /** Path without the language */
  path: string;
  title?: string;
  description?: string;
  /** Day of publication, for articles */
  published?: string;
}

/** Metadata of one page. Next.js replaces nested objects, so Open Graph is always complete. */
export function buildPageMetadata(site: SiteConfig, locale: Locale, page: PageInput): Metadata {
  const description = page.description ?? site.description;
  const url = absoluteUrl(site, localePath(locale, page.path));
  return {
    ...(page.title ? { title: page.title } : {}),
    description,
    alternates: { canonical: url, languages: languageAlternates(site, page.path), types: { "application/rss+xml": absoluteUrl(site, localePath(locale, "/feed.xml")) } },
    openGraph: {
      ...(page.published ? { type: "article", publishedTime: page.published } : { type: "website" }),
      siteName: site.name,
      locale: openGraphLocales[locale],
      alternateLocale: locales.filter((item) => item !== locale).map((item) => openGraphLocales[item]),
      url,
      title: page.title ?? siteTitle(site),
      description,
    },
    twitter: { card: "summary" },
  };
}
