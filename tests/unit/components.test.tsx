import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ContactLinks } from "@/components/features/contact";
import { EducationEntry } from "@/components/features/education-entry";
import { EvidenceLine } from "@/components/features/evidence-line";
import { ExpertiseArea } from "@/components/features/expertise";
import { Portrait } from "@/components/features/portrait";
import { ProjectEntry } from "@/components/features/project-entry";
import { ProjectFeature } from "@/components/features/project-feature";
import { RoleEntry } from "@/components/features/role-entry";
import { TitledList } from "@/components/features/titled-list";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Architecture } from "@/components/mdx/architecture";
import { Document } from "@/components/mdx/document";
import { Flow } from "@/components/mdx/flow";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { contentFor } from "@/lib/content";
import type { ProfileLink, Role } from "@/lib/content/schemas";
import { resolveExpertise } from "@/lib/expertise";
import { formatMonth } from "@/lib/format";
import { locales } from "@/lib/i18n";

vi.mock("next/navigation", () => ({ usePathname: () => "/projects/example/" }));

const render = (element: ReactElement) => renderToStaticMarkup(element);
const textOf = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const { ui, projects, profile } = contentFor("en");
const french = contentFor("fr");
const links: ProfileLink[] = [{ id: "github", label: "GitHub", url: "https://github.com/example" }];
const navigation = [{ label: "Projects", href: "/projects/" }];
const role: Role = {
  id: "role", title: "Engineer", organization: "Example Org", location: "Example City",
  start: "2025-09", end: null, summary: "Example summary", areas: [{ title: "Area", items: ["Example task"] }],
};

describe("EvidenceLine", () => {
  const project = { title: "Tool", role: "Author" } as const;

  it("links public evidence with a name that is clear out of context", () => {
    const html = render(
      <EvidenceLine ui={ui} project={{ ...project, status: "released", evidence: { kind: "public", label: "Source code", url: "https://example.com/" } }} />,
    );
    expect(html).toContain('href="https://example.com/"');
    expect(textOf(html)).toBe("Status Released Role Author Evidence Source code of Tool");
  });

  it("says plainly that evidence is not public", () => {
    const html = render(<EvidenceLine ui={ui} project={{ ...project, status: "pilot", evidence: { kind: "private", label: "Confidential" } }} />);
    expect(html).not.toContain("<a");
    expect(textOf(html)).toBe("Status Pilot Role Author Evidence Confidential");
  });
});

describe("projects", () => {
  const withStudy = projects.find((project) => project.caseStudy)!;
  const withoutStudy = projects.find((project) => !project.caseStudy)!;

  it("link a case study only when there is one", () => {
    expect(render(<ProjectEntry project={withStudy} href="/x/" ui={ui} />)).toContain('href="/x');
    expect(render(<ProjectEntry project={withoutStudy} href="/x/" ui={ui} />)).not.toContain('href="/x');
  });

  it.each(locales)("show the use of AI on the home page (%s)", (locale) => {
    const content = contentFor(locale);
    const project = content.projects.find((item) => item.aiUse)!;
    expect(textOf(render(<ProjectFeature project={project} href="/x/" ui={content.ui} />))).toContain(`${content.ui.useOfAi} ${project.aiUse}`);
  });
});

describe("RoleEntry", () => {
  it("shows an ongoing and a finished period", () => {
    const entry = (end: string | null) => textOf(render(<RoleEntry role={{ ...role, end }} locale="en" ui={ui} />));
    expect(entry(null)).toContain("Engineer Example Org, Example City Sep 2025 – present Example summary");
    expect(entry("2025-12")).toContain("Sep 2025 – Dec 2025");
  });

  it("uses French dates on French pages", () => {
    expect(textOf(render(<RoleEntry role={role} locale="fr" ui={french.ui} />))).toContain("sept. 2025 – aujourd’hui");
  });
});

it("expertise links the work behind every area", () => {
  for (const locale of locales) {
    for (const area of resolveExpertise(contentFor(locale), locale)) {
      const html = render(<ExpertiseArea area={area} ui={ui} />);
      expect(html.match(/<a /g)).toHaveLength(area.sources.length);
      expect(area.sources.every(({ href }) => href.startsWith("/fr/") === (locale === "fr"))).toBe(true);
    }
  }
});

it("education shows degree, school and years", () => {
  const education = { id: "x", title: "Degree", institution: "School", startYear: 2001, endYear: 2003 };
  expect(textOf(render(<EducationEntry education={education} />))).toBe("Degree School 2001 – 2003");
});

it("portrait has a description, its dimensions and two sizes", () => {
  const html = render(<Portrait portrait={profile.portrait} sizes="10rem" />);
  expect(html).toContain(`alt="${profile.portrait.alt}"`);
  expect(html).toMatch(/width="\d+" height="\d+"/);
  expect(html).toMatch(/srcSet="\S+ 480w, \S+ 960w"/i);
});

it("pairs each title with its text", () => {
  expect(render(<TitledList items={[{ title: "A", text: "B" }]} />)).toMatch(/<dt[^>]*>A<\/dt><dd[^>]*>B<\/dd>/);
});

describe("layout", () => {
  it("labels both navigation areas and starts with a closed mobile menu", () => {
    const header = render(<Header name="Name" home="/" navigation={navigation} ui={ui} />);
    expect(header).toContain('<nav aria-label="Main"');
    expect(header).toContain('aria-expanded="false"');
    expect(header).toContain('aria-current="true"');
    const footer = render(<Footer feedback="/feedback/" name="Name" title="Title" navigation={navigation} links={links} ui={french.ui} />);
    expect(footer).toContain('<nav aria-label="Pied de page"');
    expect(footer).toContain('href="/projects');
  });

  it("offers the same page in the other language, named in that language", () => {
    const header = render(<Header name="Name" home="/" navigation={navigation} ui={ui} />);
    expect(header).toMatch(/<a href="\/fr\/projects\/example\/" hrefLang="fr" lang="fr"/i);
    expect(header).toContain("Français");
  });

  it("names a section by its heading", () => {
    const html = render(<Section id="work" title="Work" action={{ label: "All", href: "/all/" }}>x</Section>);
    expect(html).toContain('<section id="work" aria-labelledby="work-title">');
    expect(html).toContain('id="work-title"');
  });

  it("delivers animated content visible, for visitors without JavaScript", () => {
    const html = render(<Reveal>Text</Reveal>);
    expect(html).toContain("Text");
    expect(html).not.toContain("opacity-0");
  });

  it("links an email address without the mark of an external link", () => {
    const html = render(<ContactLinks links={[{ id: "email", label: "a@example.com", url: "mailto:a@example.com" }]} />);
    expect(html).toContain('href="mailto:a@example.com"');
    expect(html.match(/<svg/g)).toHaveLength(1);
  });

  it("links the contact profiles", () => {
    expect(render(<ContactLinks links={links} />)).toContain('href="https://github.com/example"');
  });
});

describe("long texts", () => {
  it("have a table of contents", () => {
    const html = render(<Document label="Contents" headings={[{ id: "one", text: "One" }]}>Text</Document>);
    expect(html).toContain('<nav aria-labelledby="contents-title"');
    expect(html).toContain('href="#one"');
  });

  it("show a diagram as an ordered list", () => {
    const html = render(<Flow label="Path" steps={[{ title: "A", text: "a" }, { title: "B", text: "b" }]} />);
    expect(html).toContain('<ol aria-label="Path"');
    expect(html.match(/<svg/g)).toHaveLength(1);
  });
});

it("formats months independently of the time zone", () => {
  expect(formatMonth("2025-01", "en")).toBe("Jan 2025");
});

it("architecture diagram reads from the client to the data, with the outside systems last", () => {
  const part = (title: string) => ({ title, text: "text" });
  const html = render(
    <Architecture
      label="Setup"
      client={part("Browser")}
      protocol="HTTPS"
      server={{ ...part("Server"), entry: part("Web"), services: [part("API")], data: { ...part("Private"), parts: [part("Database")] } }}
      external={{ ...part("Optional"), parts: [part("Mail")] }}
    />,
  );
  const order = ["Browser", "HTTPS", "Server", "Web", "API", "Private", "Database", "Optional", "Mail"].map((title) => html.indexOf(title));
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(order).not.toContain(-1);
});
