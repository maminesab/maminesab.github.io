import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CredentialList } from "@/components/features/credential-list";
import { DefinitionGrid } from "@/components/features/definition-grid";
import { EducationEntry } from "@/components/features/education-entry";
import { PostList } from "@/components/features/post-list";
import { ProjectEntry } from "@/components/features/project-entry";
import { SkillList } from "@/components/features/skill-list";
import { Document } from "@/components/mdx/document";
import { Flow } from "@/components/mdx/flow";
import { content } from "@/lib/content";
import type { Post } from "@/lib/content/documents";
import { publicRoutes, visibleNavigation } from "@/lib/routes";
import { resolveSkillGroups } from "@/lib/skills";
import { articleJsonLd } from "@/lib/structured-data";

const render = (element: ReactElement) => renderToStaticMarkup(element);
const textOf = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

describe("projects", () => {
  const [withStudy, withoutStudy] = [true, false].map((value) => content.projects.find((p) => p.caseStudy === value)!);

  it("link a case study only when there is one", () => {
    expect(render(<ProjectEntry project={withStudy!} />)).toContain(`href="/projects/${withStudy!.slug}`);
    expect(render(<ProjectEntry project={withoutStudy!} />)).not.toContain("/projects/");
  });

  it("use the heading level of the page", () => {
    expect(render(<ProjectEntry project={withStudy!} heading="h2" />)).toContain("<h2");
    expect(render(<ProjectEntry project={withStudy!} />)).toContain("<h3");
  });
});

it("about: pairs each title with its text", () => {
  expect(render(<DefinitionGrid items={[{ title: "A", text: "B" }]} />)).toMatch(/<dt[^>]*>A<\/dt><dd[^>]*>B<\/dd>/);
});

it("experience: shows years, degree and school", () => {
  const education = { id: "x", title: "Degree", institution: "School", startYear: 2001, endYear: 2003 };
  expect(textOf(render(<EducationEntry education={education} />))).toBe("2001 to 2003 Degree School");
});

describe("skills", () => {
  const groups = resolveSkillGroups(content);

  it("link every source that is named in the content", () => {
    const links = groups.flatMap((group) => group.skills).flatMap((skill) => skill.sources);
    expect(links.length).toBeGreaterThan(0);
    expect(links.every((link) => link?.label && link.href.startsWith("/"))).toBe(true);
  });

  it("a skill without a link is marked as professional experience", () => {
    expect(render(<SkillList skills={[{ name: "Tool", sources: [] }]} />)).toContain("Professional experience");
  });

  it("lead to the work behind them", () => {
    const html = render(<SkillList skills={[{ name: "Tool", sources: [{ label: "Role", href: "/experience/#role" }] }]} />);
    expect(textOf(html)).toBe("Tool Role");
    expect(html).toContain("/experience");
  });
});

it("certifications: name the real type and offer a check only when there is one", () => {
  const base = { issuer: "Issuer", date: "2025-01" };
  const html = render(
    <CredentialList
      locale="en"
      credentials={[
        { ...base, id: "a", title: "First", type: "course" },
        { ...base, id: "b", title: "Second", type: "certificate", verifyUrl: "https://example.com/" },
        { ...base, id: "c", title: "Third", type: "learning-path", date: null },
      ]}
    />,
  );
  expect(textOf(html)).toBe("First Issuer Course Jan 2025 Second Issuer Verify Second Certificate Jan 2025 Third Issuer Learning path");
  expect(html.match(/<a /g)).toHaveLength(1);
});

describe("blog", () => {
  const post: Post = { slug: "a", title: "A", description: "B", date: null, draft: true, tags: ["T"], minutes: 2, headings: [] };

  it("says so when nothing is published", () => {
    expect(render(<PostList posts={[]} locale="en" />)).toContain("No articles have been published yet.");
  });

  it("labels drafts and dates articles", () => {
    expect(textOf(render(<PostList posts={[post]} locale="en" />))).toContain("Draft, not published");
    const published = textOf(render(<PostList posts={[{ ...post, draft: false, date: "2026-01-31" }]} locale="en" />));
    expect(published).toContain("January 31, 2026");
    expect(published).not.toContain("Draft");
  });

  it("gives search engines a date only for published articles", () => {
    expect(JSON.parse(articleJsonLd(content.site, post))).not.toHaveProperty("datePublished");
    expect(JSON.parse(articleJsonLd(content.site, { ...post, date: "2026-01-31" }))).toHaveProperty("datePublished", "2026-01-31");
  });
});

describe("long texts", () => {
  it("have a table of contents", () => {
    const html = render(<Document headings={[{ id: "one", text: "One" }]}>Text</Document>);
    expect(html).toContain('<nav aria-labelledby="contents-title"');
    expect(html).toContain('href="#one"');
  });

  it("show a diagram as an ordered list", () => {
    const html = render(<Flow label="Path" steps={[{ title: "A", text: "a" }, { title: "B", text: "b" }]} />);
    expect(html).toContain('<ol aria-label="Path"');
    expect(html.match(/<svg/g)).toHaveLength(1);
  });
});

describe("routes", () => {
  it("list case studies always and the blog only with articles", () => {
    expect(publicRoutes(content.projects, [])).toContain("/projects/security-headers-analyzer/");
    expect(publicRoutes(content.projects, []).some((route) => route.startsWith("/blog/"))).toBe(false);
    expect(publicRoutes(content.projects, [{ slug: "a" }])).toEqual(expect.arrayContaining(["/blog/", "/blog/a/"]));
  });

  it("hide the blog in the navigation until then", () => {
    const labels = (hasPosts: boolean) => visibleNavigation(content.navigation, hasPosts).main.map((item) => item.label);
    expect(labels(false)).not.toContain("Blog");
    expect(labels(true)).toContain("Blog");
  });
});
