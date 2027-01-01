import { z } from "zod";

// Schemas of the content in one language. The files in content/ hold both languages, see src/lib/i18n.ts.

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase words joined by hyphens");
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM");
const httpsUrl = z.url({ protocol: /^https$/ });
const mailUrl = z.url({ protocol: /^mailto$/ });
const titled = z.strictObject({ title: text, text });

const imageSchema = z.strictObject({
  src: z.string().startsWith("/images/"),
  width: z.int().positive(),
  height: z.int().positive(),
});

export const siteSchema = z.strictObject({
  url: httpsUrl,
  name: text,
  professionalTitle: text,
  description: text.max(170),
  /** false keeps the site out of search engines and blocks the release check. */
  releaseApproved: z.boolean(),
  /** Id at the end of the address of the Tally form. Empty: no form yet, and the release check fails. */
  feedbackForm: z.string().regex(/^([A-Za-z0-9]{6,12})?$/, "use the id of the form, not the whole address"),
});

export const profileSchema = z.strictObject({
  headline: text,
  introduction: text,
  languages: z.array(text).min(1),
  links: z.array(z.strictObject({ id: z.enum(["email", "linkedin", "github"]), label: text, url: z.union([httpsUrl, mailUrl]) })).min(1),
  portrait: z.strictObject({ alt: text, large: imageSchema, small: imageSchema }),
  contactNote: text,
  /** Paragraphs of the About page. */
  about: z.array(text).min(1),
  principles: z.array(titled).min(1),
  /** Other reasons to get in touch, with the right channel. */
  contactTopics: z.array(z.strictObject({ title: text, text, link: z.strictObject({ label: text, url: httpsUrl }) })),
});

export const navigationSchema = z
  .array(z.strictObject({ label: text, href: z.string().regex(/^\/([a-z0-9-]+\/)*$/, "use a path with trailing slash") }))
  .min(1);

export const experienceSchema = z.array(
  z
    .strictObject({
      id,
      title: text,
      organization: text,
      location: text.optional(),
      start: month,
      /** null: still ongoing */
      end: month.nullable(),
      /** What the role is about. Also shown on the home page. */
      summary: text,
      areas: z.array(z.strictObject({ title: text, items: z.array(text).min(1) })).min(1),
      /** Only results that a source confirms. */
      outcome: text.optional(),
    })
    .refine((role) => role.end === null || role.start <= role.end, "end is before start"),
);

export const educationSchema = z.array(
  z
    .strictObject({ id, title: text, institution: text, startYear: z.int(), endYear: z.int() })
    .refine((item) => item.startYear <= item.endYear, "end is before start"),
);

export const projectStatuses = ["released", "pilot", "lab"] as const;
export const projectKinds = ["professional", "open-source", "lab"] as const;

export const flowSchema = z.strictObject({ label: text, steps: z.array(titled).min(2) });

export const projectSchema = z.strictObject({
  slug: id,
  title: text,
  kind: z.enum(projectKinds),
  summary: text,
  status: z.enum(projectStatuses),
  role: text,
  /** How AI tools were used, in the author's words. */
  aiUse: text.optional(),
  topics: z.array(text).min(1),
  /** What a visitor can check. Required, so that no project looks proven when it is not. */
  evidence: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("public"), label: text, url: httpsUrl }),
    z.strictObject({ kind: z.literal("private"), label: text }),
  ]),
  /** true: content/case-studies/<slug>.en.mdx and .fr.mdx exist */
  caseStudy: z.boolean(),
  /** true: shown on the home page */
  featured: z.boolean(),
  points: z.array(titled).min(1),
  flow: flowSchema.optional(),
  screenshot: z.strictObject({ alt: text, caption: text, wide: imageSchema, narrow: imageSchema }).optional(),
});

/** Title and introduction of each page. */
export const pagesSchema = z.record(
  z.enum(["projects", "experience", "expertise", "blog", "about", "contact", "feedback"]),
  z.strictObject({ title: text, introduction: text, description: text.max(170) }),
);

export const privacySchema = z.array(titled).min(1);

export const expertiseSchema = z.array(
  z.strictObject({
    id,
    title: text,
    /** One sentence for the home page. */
    summary: text,
    /** What was done with it, not what it means. */
    practice: z.array(text).min(1),
    /** Ids of roles and projects that show it. */
    shownIn: z.array(id).min(1),
  }),
);

export const toolkitSchema = z.array(z.strictObject({ title: text, items: z.array(text).min(1) }));

/** Labels of the interface. */
export const uiSchema = z.strictObject({
  skipToContent: text,
  mainNavigation: text,
  footerNavigation: text,
  profiles: text,
  menu: text,
  switchLanguage: z.strictObject({ name: text, short: text, description: text }),
  switchTheme: text,
  viewProjects: text,
  contact: text,
  selectedWork: text,
  experience: text,
  fullExperience: text,
  expertise: text,
  allExpertise: text,
  latestArticles: text,
  allArticles: text,
  minutesToRead: text,
  aiAssistedArticle: text,
  feed: text,
  allProjects: text,
  present: text,
  outcome: text,
  status: text,
  role: text,
  evidence: text,
  topics: text,
  /** Before the name of a project, for screen readers */
  of: text,
  statuses: z.record(z.enum(projectStatuses), text),
  kinds: z.record(z.enum(projectKinds), text),
  readCaseStudy: text,
  useOfAi: text,
  onThisPage: text,
  table: text,
  codeExample: text,
  shownIn: text,
  toolkit: text,
  education: text,
  background: text,
  howIWork: text,
  languages: text,
  projectReports: text,
  privacy: text,
  feedback: z.strictObject({ link: text, title: text, privacy: text, beforeOpening: text, open: text, sent: text, sentText: text }),
});

export type SiteConfig = z.infer<typeof siteSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type ProfileLink = Profile["links"][number];
export type Portrait = Profile["portrait"];
export type Navigation = z.infer<typeof navigationSchema>;
export type PageTexts = z.infer<typeof pagesSchema>;
export type Role = z.infer<typeof experienceSchema>[number];
export type Education = z.infer<typeof educationSchema>[number];
export type Project = z.infer<typeof projectSchema>;
export type Screenshot = NonNullable<Project["screenshot"]>;
export type FlowDiagram = z.infer<typeof flowSchema>;
export type Expertise = z.infer<typeof expertiseSchema>[number];
export type ToolGroup = z.infer<typeof toolkitSchema>[number];
export type Privacy = z.infer<typeof privacySchema>;
export type Ui = z.infer<typeof uiSchema>;
