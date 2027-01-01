import type { Content } from "./content/validate";
import { roleTitle } from "./format";

export interface ResolvedSkill {
  name: string;
  /** Work that shows the skill. */
  sources: { label: string; href: string }[];
}

/** Turns the ids of each skill into links. */
export function resolveSkillGroups(content: Content): { title: string; skills: ResolvedSkill[] }[] {
  const sources = new Map([
    ...content.experience.map(
      (role) => [role.id, { label: roleTitle(role, content.site.professionalTitle), href: `/experience/#${role.id}` }] as const,
    ),
    ...content.projects.map(
      ({ slug, title, caseStudy }) =>
        [slug, { label: title, href: caseStudy ? `/projects/${slug}/` : `/projects/#${slug}` }] as const,
    ),
    ...content.credentials.map(({ id, title }) => [id, { label: title, href: `/certifications/#${id}` }] as const),
  ]);
  return content.skillGroups.map((group) => ({
    title: group.title,
    skills: group.skills.map(({ name, usedIn }) => ({
      name,
      sources: usedIn.map((id) => sources.get(id)!),
    })),
  }));
}
