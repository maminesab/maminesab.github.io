import type { Content } from "./content/validate";
import type { Expertise } from "./content/schemas";
import { type Locale, localePath } from "./i18n";

export interface ResolvedExpertise extends Omit<Expertise, "shownIn"> {
  /** Roles and projects that show the area. */
  sources: { label: string; href: string }[];
}

/** Turns the ids of each area into links. */
export function resolveExpertise(content: Content, locale: Locale): ResolvedExpertise[] {
  const sources = new Map<string, { label: string; href: string }>();
  for (const role of content.experience) {
    sources.set(role.id, { label: `${role.title}, ${role.organization}`, href: localePath(locale, `/experience/#${role.id}`) });
  }
  for (const { slug, title, caseStudy } of content.projects) {
    sources.set(slug, { label: title, href: localePath(locale, caseStudy ? `/projects/${slug}/` : `/projects/#${slug}`) });
  }
  return content.expertise.map(({ shownIn, ...area }) => ({ ...area, sources: shownIn.map((id) => sources.get(id)!) }));
}
