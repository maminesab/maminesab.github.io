import { z } from "zod";

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase words joined by hyphens");
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM");
const httpsUrl = z.url({ protocol: /^https$/ });

export const siteSchema = z.strictObject({
  url: httpsUrl,
  locale: text,
  name: text,
  /** Shown on the site. null leaves it out of all pages. */
  professionalTitle: text.nullable(),
  /** false while the title is provisional. This blocks the release check. */
  professionalTitleConfirmed: z.boolean(),
  description: text.max(160),
  /** false keeps the site out of search engines and blocks the release check. */
  releaseApproved: z.boolean(),
});

export const profileSchema = z.strictObject({
  location: text,
  headline: text,
  introduction: text,
  languages: z.array(text).min(1),
  links: z
    .array(z.strictObject({ id: z.enum(["linkedin", "github"]), label: text, url: httpsUrl }))
    .min(1),
  contactNote: text,
  /** Paragraphs of the About page. */
  about: z.array(text).min(1),
  principles: z.array(z.strictObject({ title: text, text })).min(1),
  /** Other reasons to get in touch, with the right channel. */
  contactTopics: z.array(z.strictObject({ title: text, text, link: z.strictObject({ label: text, url: httpsUrl }) })),
});

const navigationItem = z.strictObject({
  label: text,
  href: z.string().regex(/^\/([a-z0-9-]+\/)*$/, "use a path with trailing slash"),
  /** true: shown only when an article is published */
  needsPosts: z.boolean().optional(),
});

export const navigationSchema = z.strictObject({
  /** Header and footer */
  main: z.array(navigationItem).min(1),
  /** Footer only */
  more: z.array(navigationItem),
});

const period = {
  start: month,
  /** null: still ongoing */
  end: month.nullable(),
};
const inOrder = (item: { start: string; end: string | null }) => item.end === null || item.start <= item.end;

export const experienceSchema = z.array(
  z
    .strictObject({
      id,
      /** null: use the professional title, or `titleFallback` if there is none */
      title: text.nullable(),
      titleFallback: text.optional(),
      organization: text,
      location: text,
      ...period,
      highlights: z.array(text).min(1),
    })
    .refine(inOrder, "end is before start")
    .refine((role) => role.title !== null || role.titleFallback, "a role without title needs titleFallback"),
);

export const educationSchema = z.array(
  z
    .strictObject({ id, title: text, institution: text, startYear: z.int(), endYear: z.int() })
    .refine((item) => item.startYear <= item.endYear, "end is before start"),
);

export const projectStatuses = ["released", "pilot", "lab", "archived"] as const;

const imageSchema = z.strictObject({
  src: z.string().startsWith("/images/"),
  width: z.int().positive(),
  height: z.int().positive(),
});

export const projectSchema = z.strictObject({
  slug: id,
  title: text,
  summary: text,
  status: z.enum(projectStatuses),
  role: text,
  /** How AI tools were used, in the author's words. */
  aiUse: text.optional(),
  technologies: z.array(text).min(1),
  /** What a visitor can check. Required, so that no project looks proven when it is not. */
  evidence: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("public"), label: text, url: httpsUrl }),
    z.strictObject({ kind: z.literal("unpublished"), label: text }),
  ]),
  /** true: content/case-studies/<slug>.mdx exists */
  caseStudy: z.boolean(),
  featured: z
    .strictObject({
      points: z.array(z.strictObject({ title: text, text })).min(1),
      limits: text,
      screenshot: z.strictObject({ alt: text, caption: text, wide: imageSchema, narrow: imageSchema }),
    })
    .optional(),
});
export const projectsSchema = z.array(projectSchema);

/** Title and introduction of each page. */
export const pagesSchema = z.record(
  z.enum(["about", "experience", "projects", "skills", "certifications", "blog", "contact"]),
  z.strictObject({ title: text, introduction: text, description: text.max(160) }),
);

export const focusAreasSchema = z.array(z.strictObject({ title: text, text })).min(1);

export const credentialsSchema = z.array(
  z.strictObject({
    id,
    title: text,
    issuer: text,
    /** null: the source gives no date */
    date: month.nullable(),
    /** Keeps courses apart from certifications. */
    type: z.enum(["certification", "certificate", "learning-path", "course", "workshop"]),
    note: text.optional(),
    verifyUrl: httpsUrl.optional(),
  }),
);

/** Named in the CV, but without a project or role that shows it. */
export const familiarWithSchema = z.array(text);

export const skillGroupsSchema = z.array(
  z.strictObject({
    title: text,
    skills: z
      .array(
        z.strictObject({
          name: text,
          /** Ids of roles, projects or credentials where the skill was used. Empty: professional experience */
          usedIn: z.array(id),
        }),
      )
      .min(1),
  }),
);

export type SiteConfig = z.infer<typeof siteSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type ProfileLink = Profile["links"][number];
export type NavigationItem = z.infer<typeof navigationItem>;
export type Navigation = z.infer<typeof navigationSchema>;
export type PageTexts = z.infer<typeof pagesSchema>;
export type Role = z.infer<typeof experienceSchema>[number];
export type Education = z.infer<typeof educationSchema>[number];
export type Project = z.infer<typeof projectSchema>;
export type FeaturedProject = Project & { featured: NonNullable<Project["featured"]> };
export type FocusArea = z.infer<typeof focusAreasSchema>[number];
export type Credential = z.infer<typeof credentialsSchema>[number];
export type SkillGroup = z.infer<typeof skillGroupsSchema>[number];
