import type { MetadataRoute } from "next";
import { contentFor } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { localePath, locales } from "@/lib/i18n";
import { absoluteUrl, languageAlternates } from "@/lib/metadata";
import { publicPaths } from "@/lib/routes";

export const dynamic = "force-static";

/** Every page in every language, each with the addresses of its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { site, projects } = contentFor("en");
  return publicPaths(projects, readPosts("en")).flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(site, localePath(locale, path)),
      alternates: { languages: languageAlternates(site, path) },
    })),
  );
}
