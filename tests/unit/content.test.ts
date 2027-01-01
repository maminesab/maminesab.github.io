import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contentFor, rawContent } from "@/lib/content";
import { readCaseStudies, readPosts } from "@/lib/content/documents";
import { validateContent } from "@/lib/content/validate";
import { type Locale, locales } from "@/lib/i18n";

const files = (dir: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|css|mdx?)$/.test(file))
    .map((file) => join(dir, file));

describe.each(locales)("content (%s)", (locale) => {
  const content = contentFor(locale);

  it("is valid", () => {
    expect(validateContent(content)).toEqual(content);
  });

  it("has a file for each image", () => {
    const screenshots = content.projects.flatMap(({ screenshot }) => (screenshot ? [screenshot.wide.src, screenshot.narrow.src] : []));
    const images = [content.profile.portrait.large.src, content.profile.portrait.small.src, ...screenshots];
    expect(images.filter((image) => !existsSync(join("public", image)))).toEqual([]);
  });
});

describe("translation", () => {
  /** All texts that exist in two languages, with their place in the content. */
  function pairs(value: unknown, path = ""): { path: string; en: string; fr: string }[] {
    if (value === null || typeof value !== "object") return [];
    if ("en" in value && "fr" in value) return [{ path, ...(value as Record<Locale, string>) }];
    return Object.entries(value).flatMap(([key, item]) => pairs(item, `${path}/${key}`));
  }
  const texts = pairs(rawContent);

  it("is of similar length for every longer text, so nothing is shortened", () => {
    const long = texts.filter(({ path, en }) => en.length > 60 && !path.startsWith("/education"));
    expect(long.length).toBeGreaterThan(50);
    expect(long.filter(({ en, fr }) => fr.length < en.length * 0.75 || fr.length > en.length * 1.7).map(({ path }) => path)).toEqual([]);
  });

  it("does not repeat the English sentence in French", () => {
    expect(texts.filter(({ en, fr }) => en.length > 30 && en === fr).map(({ path }) => path)).toEqual([]);
  });

  it("uses French typography: curved apostrophes, and no line break before a colon", () => {
    expect(texts.filter(({ fr }) => /'| [:;?!]/.test(fr)).map(({ path }) => path)).toEqual([]);
    for (const { slug, body } of [...readCaseStudies("fr"), ...readPosts("fr")]) {
      expect(body.replace(/^```[\s\S]*?^```/gm, "").match(/ [:;?!](?=\s)/g), slug).toBeNull();
    }
  });
});

describe("privacy", () => {
  it("keeps personal data out of the source code", () => {
    const values = locales.flatMap((locale) => {
      const { site, profile, experience } = contentFor(locale);
      return [site.name, site.url, ...profile.links.map(({ url }) => url), ...experience.map((role) => role.organization)];
    }).map((value) => value.toLowerCase());
    const offenders = files("src").filter((file) => {
      const text = readFileSync(file, "utf8").toLowerCase();
      return values.some((value) => text.includes(value));
    });
    expect(offenders).toEqual([]);
  });

  it("does not connect named products to the employer", () => {
    const toolkit = /qualys|opensearch|django|power bi/i;
    for (const locale of locales) {
      const { experience, projects, expertise } = contentFor(locale);
      const professional = projects.filter((project) => project.kind === "professional");
      expect(JSON.stringify([experience, professional, expertise])).not.toMatch(toolkit);
      for (const { slug } of professional) expect(readFileSync(`content/case-studies/${slug}.${locale}.mdx`, "utf8")).not.toMatch(toolkit);
    }
  });

  // The list is private and exists only on the owner's computer.
  it.skipIf(!existsSync(".private-terms"))("has no private terms in files of the public repository", () => {
    const terms = readFileSync(".private-terms", "utf8").toLowerCase().split(/\r?\n/).filter(Boolean);
    const offenders = ["content", "src", "docs", "tests", "scripts"].flatMap(files).concat("README.md", "ARCHITECTURE.md")
      .filter((file) => terms.some((term) => readFileSync(file, "utf8").toLowerCase().includes(term)));
    expect(offenders).toEqual([]);
  });
});

describe("validateContent", () => {
  const content = contentFor("en");
  const [role] = content.experience;
  const [project] = content.projects;
  const [area] = content.expertise;

  it.each([
    ["an unknown field", { site: { ...content.site, phone: "1" } }, /phone/],
    ["a missing translation", { site: { ...content.site, professionalTitle: undefined } }, /professionalTitle/],
    ["a role that ends before it starts", { experience: [{ ...role, start: "2025-09", end: "2025-01" }] }, /end is before start/],
    ["roles in the wrong order", { experience: content.experience.toReversed() }, /not sorted/],
    ["a project without evidence", { projects: [{ ...project, evidence: undefined }] }, /evidence/],
    ["an insecure link", { projects: [{ ...project, evidence: { kind: "public", label: "x", url: "http://example.com" } }] }, /evidence/],
    ["two projects with one id", { projects: [...content.projects, content.projects[1]] }, /duplicate id/],
    ["no featured project", { projects: content.projects.map((item) => ({ ...item, featured: false })) }, /no project is featured/],
    ["a featured project without case study", { projects: content.projects.map((item) => ({ ...item, caseStudy: false })) }, /needs a case study/],
    ["expertise without a known source", { expertise: [{ ...area, shownIn: ["nowhere"] }] }, /unknown id nowhere/],
  ])("rejects %s", (_name, change, message) => {
    expect(() => validateContent({ ...content, ...change })).toThrow(message);
  });
});
