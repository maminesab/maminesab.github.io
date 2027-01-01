import { z } from "zod";
import * as schemas from "./schemas";

const contentSchema = z
  .strictObject({
    site: schemas.siteSchema,
    profile: schemas.profileSchema,
    navigation: schemas.navigationSchema,
    pages: schemas.pagesSchema,
    experience: schemas.experienceSchema,
    education: schemas.educationSchema,
    projects: schemas.projectsSchema,
    focusAreas: schemas.focusAreasSchema,
    credentials: schemas.credentialsSchema,
    skillGroups: schemas.skillGroupsSchema,
    familiarWith: schemas.familiarWithSchema,
  })
  .superRefine((content, context) => {
    const ids = [
      ...content.experience.map((role) => role.id),
      ...content.projects.map((project) => project.slug),
      ...content.credentials.map((credential) => credential.id),
    ];
    const known = new Set<string>();
    for (const id of ids) {
      if (known.has(id)) context.addIssue({ code: "custom", message: `duplicate id: ${id}` });
      known.add(id);
    }
    for (const skill of content.skillGroups.flatMap((group) => group.skills)) {
      for (const id of skill.usedIn) {
        if (!known.has(id)) context.addIssue({ code: "custom", message: `${skill.name}: unknown id ${id}` });
      }
    }
    const starts = content.experience.map((role) => role.start);
    if (starts.some((start, index) => index > 0 && start > starts[index - 1]!)) {
      context.addIssue({ code: "custom", message: "experience is not sorted from new to old" });
    }
    if (content.projects.filter((project) => project.featured).length !== 1) {
      context.addIssue({ code: "custom", message: "exactly one project must be featured" });
    }
  });

export type Content = z.infer<typeof contentSchema>;

/** Checks all content. An error stops the build. */
export function validateContent(content: unknown): Content {
  const result = contentSchema.safeParse(content);
  if (!result.success) throw new Error(`Invalid content:\n${z.prettifyError(result.error)}`);
  return result.data;
}
