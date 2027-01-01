import { z } from "zod";
import * as schemas from "./schemas.ts";

const contentSchema = z
  .strictObject({
    site: schemas.siteSchema,
    profile: schemas.profileSchema,
    navigation: schemas.navigationSchema,
    pages: schemas.pagesSchema,
    experience: schemas.experienceSchema,
    education: schemas.educationSchema,
    projects: z.array(schemas.projectSchema),
    expertise: schemas.expertiseSchema,
    toolkit: schemas.toolkitSchema,
    privacy: schemas.privacySchema,
    ui: schemas.uiSchema,
  })
  .superRefine((content, context) => {
    const problem = (message: string) => context.addIssue({ code: "custom", message });
    const ids = [
      ...content.experience.map((role) => role.id),
      ...content.projects.map((project) => project.slug),
      ...content.expertise.map((area) => area.id),
    ];
    const known = new Set<string>();
    for (const id of ids) {
      if (known.has(id)) problem(`duplicate id: ${id}`);
      known.add(id);
    }
    const sources = new Set([...content.experience.map(({ id }) => id), ...content.projects.map(({ slug }) => slug)]);
    for (const area of content.expertise) {
      for (const id of area.shownIn) if (!sources.has(id)) problem(`${area.id}: unknown id ${id}`);
    }
    const starts = content.experience.map((role) => role.start);
    if (starts.some((start, index) => index > 0 && start > starts[index - 1]!)) {
      problem("experience is not sorted from new to old");
    }
    for (const project of content.projects.filter((item) => item.featured)) {
      if (!project.caseStudy) problem(`${project.slug}: a featured project needs a case study`);
      if (!project.flow && !project.screenshot) problem(`${project.slug}: a featured project needs a diagram or a screenshot`);
    }
    if (!content.projects.some((project) => project.featured)) problem("no project is featured");
  });

export type Content = z.infer<typeof contentSchema>;

/** Checks all content of one language. An error stops the build. */
export function validateContent(content: unknown): Content {
  const result = contentSchema.safeParse(content);
  if (!result.success) throw new Error(`Invalid content:\n${z.prettifyError(result.error)}`);
  return result.data;
}
