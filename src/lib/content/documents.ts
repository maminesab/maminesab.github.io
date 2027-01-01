import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { slugify } from "../format.ts";

const text = z.string().trim().min(1);

const frontmatterSchema = z
  .strictObject({
    title: text,
    description: text.max(200),
    /** Publication day. Drafts have none. */
    date: z.iso.date().nullable(),
    draft: z.boolean(),
    tags: z.array(text).min(1),
  })
  .refine((post) => post.draft || post.date, "a published article needs a date");

const caseStudySchema = z.strictObject({ description: text.max(200) });

export interface Heading {
  id: string;
  text: string;
}

export interface Post extends z.infer<typeof frontmatterSchema> {
  slug: string;
  minutes: number;
  headings: Heading[];
}

export interface CaseStudy extends z.infer<typeof caseStudySchema> {
  slug: string;
  headings: Heading[];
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

function slugsIn(directory: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => basename(file, ".mdx"));
}

/** All articles including drafts, newest first. Drafts come first, because they have no date. */
export function readPosts(directory = join(process.cwd(), "content/blog")): Post[] {
  return slugsIn(directory)
    .map((slug) => {
      const { data, body } = parseDocument(readFileSync(join(directory, `${slug}.mdx`), "utf8"), frontmatterSchema, slug);
      const minutes = Math.max(1, Math.round(body.split(/\s+/).length / 200));
      return { ...data, slug, minutes, headings: headingsOf(body) };
    })
    .sort((a, b) => (b.date ?? "9999").localeCompare(a.date ?? "9999") || a.slug.localeCompare(b.slug));
}

/** Drafts appear in `npm run dev`, or in a build with SHOW_DRAFTS=1 that must not be published. */
export const showDrafts = process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1";

export function visiblePosts(posts: Post[], withDrafts = showDrafts): Post[] {
  return posts.filter((post) => withDrafts || !post.draft);
}

export function readCaseStudies(directory = join(process.cwd(), "content/case-studies")): CaseStudy[] {
  return slugsIn(directory).map((slug) => {
    const { data, body } = parseDocument(readFileSync(join(directory, `${slug}.mdx`), "utf8"), caseStudySchema, slug);
    return { ...data, slug, headings: headingsOf(body) };
  });
}
