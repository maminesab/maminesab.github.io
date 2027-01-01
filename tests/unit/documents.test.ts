import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { content } from "@/lib/content";
import { headingsOf, parseDocument, type Post, readCaseStudies, readPosts, visiblePosts } from "@/lib/content/documents";
import { buildFeed } from "@/lib/feed";
import { slugify } from "@/lib/format";

const post = (change: Partial<Post> = {}): Post => ({
  slug: "example", title: "Example", description: "Text", date: "2026-01-31", draft: false, tags: ["Test"], minutes: 1, headings: [], ...change,
});

describe("parseDocument", () => {
  const schema = z.strictObject({ title: z.string() });

  it("separates frontmatter and text, also with Windows line ends", () => {
    expect(parseDocument("---\r\ntitle: A\r\n---\r\nText", schema, "a")).toEqual({ data: { title: "A" }, body: "Text" });
  });

  it("names the file in errors", () => {
    expect(() => parseDocument("Text", schema, "a-file")).toThrow("a-file: no frontmatter");
    expect(() => parseDocument("---\nother: A\n---\n", schema, "a-file")).toThrow(/a-file: .*other/s);
  });
});

it("finds headings, but not in code blocks", () => {
  expect(headingsOf("## One `two`\n```sh\n## comment\n```\n### Small\n## Three?")).toEqual([
    { id: "one-two", text: "One two" },
    { id: "three", text: "Three?" },
  ]);
  expect(slugify("Decision 1: connect & check")).toBe("decision-1-connect-check");
});

describe("case studies", () => {
  const studies = readCaseStudies();

  it("exist exactly for the projects that announce one", () => {
    const announced = content.projects.filter((project) => project.caseStudy).map((project) => project.slug);
    expect(studies.map((study) => study.slug).sort()).toEqual(announced.sort());
  });

  it("have unique headings and state their limits", () => {
    for (const { headings } of studies) {
      const ids = headings.map((heading) => heading.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids).toContain("limits");
    }
  });
});

it("case studies of projects with AI assistance say who did what", () => {
  const assisted = new Set(content.projects.filter((project) => project.aiUse).map((project) => project.slug));
  for (const study of readCaseStudies().filter(({ slug }) => assisted.has(slug))) {
    expect(study.headings.map((heading) => heading.id)).toContain("who-did-what");
  }
});

describe("articles", () => {
  it("are valid, and have unique headings", () => {
    const posts = readPosts();
    expect(posts.length).toBeGreaterThan(0);
    for (const { headings } of posts) expect(new Set(headings.map(({ id }) => id)).size).toBe(headings.length);
  });

  it("hide drafts unless they are requested", () => {
    const posts = [post(), post({ slug: "draft", draft: true, date: null })];
    expect(visiblePosts(posts, false).map(({ slug }) => slug)).toEqual(["example"]);
    expect(visiblePosts(posts, true)).toHaveLength(2);
  });

  it("need a folder only when there are some", () => {
    expect(existsSync("content/nowhere")).toBe(false);
    expect(readPosts("content/nowhere")).toEqual([]);
  });
});

describe("feed", () => {
  const feed = (posts: Post[]) => buildFeed(content.site, "Blog", "About", posts);

  it("lists published articles with escaped text", () => {
    const xml = feed([post({ title: "A < B & C" })]);
    expect(xml).toContain("<title>A &lt; B &amp; C</title>");
    expect(xml).toContain(`<link>${content.site.url}/blog/example/</link>`);
    expect(xml).toContain("<pubDate>Sat, 31 Jan 2026 00:00:00 GMT</pubDate>");
  });

  it("never lists drafts", () => {
    expect(feed([post({ draft: true })])).not.toContain("<item>");
  });
});
