import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { slugify } from "../format.ts";
import type { Locale } from "../i18n.ts";

const postSchema = z.strictObject({
  title: z.string().trim().min(1).max(90),
  description: z.string().trim().min(1).max(200),
  /** Day of publication */
  date: z.iso.date(),
  tags: z.array(z.string().trim().min(1)).min(1),
  /** true: the article says so */
  aiAssisted: z.boolean(),
});

const caseStudySchema = z.strictObject({ description: z.string().trim().min(1).max(200) });

export interface Heading {
  id: string;
  text: string;
}

export interface CaseStudy extends z.infer<typeof caseStudySchema> {
  slug: string;
  headings: Heading[];
  body: string;
}

export interface Post extends z.infer<typeof postSchema> {
  slug: string;
  minutes: number;
  headings: Heading[];
  body: string;
}

export function parseDocument<T>(source: string, schema: z.ZodType<T>, name: string): { data: T; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`${name}: no frontmatter`);
  const result = schema.safeParse(parse(match[1]!));
  if (!result.success) throw new Error(`${name}: ${z.prettifyError(result.error)}`);
  return { data: result.data, body: match[2]! };
}

/** Second-level headings, for the table of contents. Code blocks are skipped. */
export function headingsOf(body: string): Heading[] {
  return [...body.replace(/^```[\s\S]*?^```/gm, "").matchAll(/^## (.+)$/gm)].map(([, title]) => {
    const plain = title!.trim().replace(/`/g, "");
    return { id: slugify(plain), text: plain };
  });
}

/** All documents of a folder in one language. File names: <slug>.<locale>.mdx */
function readDocuments<T extends object>(directory: string, locale: Locale, schema: z.ZodType<T>) {
  const ending = `.${locale}.mdx`;
  return readdirSync(join(process.cwd(), directory))
    .filter((file) => file.endsWith(ending))
    .map((file) => {
      const { data, body } = parseDocument(readFileSync(join(process.cwd(), directory, file), "utf8"), schema, file);
      return { ...data, slug: file.slice(0, -ending.length), headings: headingsOf(body), body };
    });
}

export function readCaseStudies(locale: Locale): CaseStudy[] {
  return readDocuments("content/case-studies", locale, caseStudySchema);
}

/** Articles, newest first. Every file in content/blog is public. */
export function readPosts(locale: Locale): Post[] {
  return readDocuments("content/blog", locale, postSchema)
    .map((post) => ({ ...post, minutes: Math.max(1, Math.round(post.body.split(/\s+/).length / 200)) }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
