import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { content } from "@/lib/content";
import { validateContent } from "@/lib/content/validate";

const files = (dir: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|css|mdx?)$/.test(file))
    .map((file) => join(dir, file));

describe("content", () => {
  it("is valid", () => {
    expect(validateContent(content)).toEqual(content);
  });

  it("has an image file for each screenshot", () => {
    const images = content.projects.flatMap(({ featured }) =>
      featured ? [featured.screenshot.wide.src, featured.screenshot.narrow.src] : [],
    );
    expect(images.length).toBeGreaterThan(0);
    expect(images.filter((image) => !existsSync(join("public", image)))).toEqual([]);
  });

  it("keeps personal data out of the source code", () => {
    const values = [
      content.site.name,
      content.site.url,
      content.profile.location,
      ...content.profile.links.map((link) => link.url),
      ...content.experience.map((role) => role.organization),
    ].map((value) => value.toLowerCase());
    const offenders = files("src").filter((file) => {
      const text = readFileSync(file, "utf8").toLowerCase();
      return values.some((value) => text.includes(value));
    });
    expect(offenders).toEqual([]);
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
  const [role] = content.experience;
  const [project] = content.projects;
  const [credential] = content.credentials;

  it.each([
    ["an unknown field", { site: { ...content.site, phone: "1" } }, /phone/],
    ["a role that ends before it starts", { experience: [{ ...role, start: "2025-09", end: "2025-01" }] }, /end is before start/],
    ["a role without any title", { experience: [{ ...role, title: null, titleFallback: undefined }] }, /needs titleFallback/],
    ["roles in the wrong order", { experience: content.experience.toReversed() }, /not sorted/],
    ["a project without evidence", { projects: [{ ...project, evidence: undefined }] }, /evidence/],
    ["an insecure link", { projects: [{ ...project, evidence: { kind: "public", label: "x", url: "http://example.com" } }] }, /evidence/],
    ["two projects with one id", { projects: [...content.projects, content.projects[1]] }, /duplicate id/],
    ["no featured project", { projects: content.projects.slice(1) }, /exactly one project/],
    ["an unknown credential type", { credentials: [{ ...credential, type: "degree" }] }, /credentials/],
    ["a skill without a known source", { skillGroups: [{ title: "A", skills: [{ name: "B", usedIn: ["nowhere"] }] }] }, /unknown id nowhere/],
  ])("rejects %s", (_name, change, message) => {
    expect(() => validateContent({ ...content, ...change })).toThrow(message);
  });
});
