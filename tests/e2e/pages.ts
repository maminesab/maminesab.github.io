import { pages } from "../../content/pages.ts";
import { profile } from "../../content/profile.ts";
import { projects } from "../../content/projects.ts";
import type { PageTexts, Profile, Project } from "../../src/lib/content/schemas.ts";
import { readPosts } from "../../src/lib/content/documents.ts";
import { type Locale, localePath, locales, resolve } from "../../src/lib/i18n.ts";

export interface ExportedPage {
  locale: Locale;
  path: string;
  heading: string;
}

/** Every exported page with its main heading, in both languages. */
export const exportedPages: ExportedPage[] = locales.flatMap((locale) => {
  const page = (path: string, heading: string) => ({ locale, path: localePath(locale, path), heading });
  return [
    page("/", resolve<Profile>(profile, locale).headline),
    ...Object.entries(resolve<PageTexts>(pages, locale)).map(([name, { title }]) => page(`/${name}/`, title)),
    ...resolve<Project[]>(projects, locale)
      .filter((project) => project.caseStudy)
      .map(({ slug, title }) => page(`/projects/${slug}/`, title)),
    ...readPosts(locale).map(({ slug, title }) => page(`/blog/${slug}/`, title)),
  ];
});
