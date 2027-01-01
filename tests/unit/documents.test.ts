import { describe, expect, it } from "vitest";
import { z } from "zod";
import { contentFor } from "@/lib/content";
import { headingsOf, parseDocument, readCaseStudies, readPosts } from "@/lib/content/documents";
import { buildFeed } from "@/lib/feed";
import { slugify } from "@/lib/format";
import { locales } from "@/lib/i18n";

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
  expect(slugify("Décision 2 : contrôle qualité")).toBe("decision-2-controle-qualite");
});

const required = { en: ["my-contribution", "limits"], fr: ["ma-contribution", "limites"] };

describe.each(locales)("case studies (%s)", (locale) => {
  const studies = readCaseStudies(locale);

  it("exist exactly for the projects that announce one", () => {
    const announced = contentFor(locale).projects.filter((project) => project.caseStudy).map((project) => project.slug);
    expect(studies.map((study) => study.slug).sort()).toEqual(announced.sort());
  });

  it("have unique headings, and state the contribution and the limits", () => {
    for (const { headings } of studies) {
      const ids = headings.map((heading) => heading.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids).toEqual(expect.arrayContaining(required[locale]));
    }
  });
});

it.each([["case studies", readCaseStudies], ["articles", readPosts]])("%s have the same structure and depth in both languages", (_name, read) => {
  const [english, french] = locales.map((locale) => read(locale).sort((a, b) => a.slug.localeCompare(b.slug)));
  const count = (text: string, pattern: RegExp) => text.match(pattern)?.length ?? 0;
  expect(english!.length).toBe(french!.length);
  english!.forEach((study, index) => {
    const other = french![index]!;
    expect(other.slug).toBe(study.slug);
    for (const pattern of [/^## /gm, /^- /gm, /^\|/gm, /^```/gm, /<Flow/g, /\{ title:/g, /\]\(/g, /^\*\*/gm]) {
      expect(count(other.body, pattern), `${study.slug}: ${pattern}`).toBe(count(study.body, pattern));
    }
  });
});

describe("articles", () => {
  it("have the same date in both languages, and cite their sources", () => {
    const [english, french] = locales.map(readPosts);
    expect(english!.length).toBeGreaterThan(0);
    expect(french!.map(({ slug, date }) => [slug, date])).toEqual(english!.map(({ slug, date }) => [slug, date]));
    for (const { headings } of [...english!, ...french!]) {
      const ids = headings.map(({ id }) => id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids).toContain("sources");
    }
  });
});

it("feed lists the articles of its language with escaped text", () => {
  const { site, pages } = contentFor("fr");
  const [post] = readPosts("fr");
  const xml = buildFeed(site, pages.blog, [{ ...post!, title: "A < B & C", date: "2026-01-31" }], "fr");
  expect(xml).toContain("<title>A &lt; B &amp; C</title>");
  expect(xml).toContain(`<link>${site.url}/fr/blog/${post!.slug}/</link>`);
  expect(xml).toContain("<pubDate>Sat, 31 Jan 2026 00:00:00 GMT</pubDate>");
});
