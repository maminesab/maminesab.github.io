import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/features/contact";
import { EvidenceLine } from "@/components/features/evidence-line";
import { ProjectFeature } from "@/components/features/project-feature";
import { Hero } from "@/components/features/hero";
import { RoleEntry } from "@/components/features/role-entry";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import type { ProfileLink, Role } from "@/lib/content/schemas";
import { formatMonth, roleTitle } from "@/lib/format";
import { personJsonLd } from "@/lib/structured-data";
import { content } from "@/lib/content";

vi.mock("next/navigation", () => ({ usePathname: () => "/projects/example/" }));

const render = (element: ReactElement) => renderToStaticMarkup(element);
const textOf = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const role: Role = {
  id: "role", title: null, titleFallback: "Security", organization: "Example Org", location: "Example City",
  start: "2025-09", end: null, highlights: ["Example task"],
};
const links: ProfileLink[] = [{ id: "github", label: "GitHub", url: "https://github.com/example" }];
const navigation = [{ label: "Projects", href: "/projects/" }];

describe("professional title", () => {
  const hero = (title: string | null) =>
    textOf(render(<Hero headline="H" introduction="I" location="Example City" professionalTitle={title} />));

  it("is left out of the hero when there is none", () => {
    expect(hero(null)).toBe("H Example City I View projects Contact");
    expect(hero("Example Title")).toContain("Example Title Example City");
  });

  it("replaces the fallback of a role, but never a role's own title", () => {
    expect(roleTitle(role, null)).toBe("Security");
    expect(roleTitle(role, "Example Title")).toBe("Example Title");
    expect(roleTitle({ ...role, title: "Intern" }, "Example Title")).toBe("Intern");
  });

  it("appears in structured data only when there is one", () => {
    const data = (title: string | null) =>
      JSON.parse(personJsonLd({ ...content.site, professionalTitle: title }, content.profile));
    expect(data(null)).not.toHaveProperty("jobTitle");
    expect(data("Example Title")).toHaveProperty("jobTitle", "Example Title");
  });
});

describe("EvidenceLine", () => {
  const project = { title: "Tool", role: "Author" } as const;

  it("links public proof with a name that is clear out of context", () => {
    const html = render(
      <EvidenceLine project={{ ...project, status: "released", evidence: { kind: "public", label: "Source code", url: "https://example.com/" } }} />,
    );
    expect(html).toContain('href="https://example.com/"');
    expect(textOf(html)).toBe("Status Released Role Author Proof Source code of Tool");
  });

  it("says plainly that proof is not public", () => {
    const html = render(
      <EvidenceLine project={{ ...project, status: "lab", evidence: { kind: "unpublished", label: "Not published yet" } }} />,
    );
    expect(html).not.toContain("<a");
    expect(textOf(html)).toBe("Status Lab Role Author Proof Not published yet");
  });
});

it("shows the limits and the use of AI of the main project", () => {
  const project = content.projects.find((item) => item.featured);
  if (!project?.featured) throw new Error("no featured project");
  const text = textOf(render(<ProjectFeature project={{ ...project, featured: project.featured, aiUse: "Example statement" }} />));
  expect(text).toContain(`Limits: ${project.featured.limits}`);
  expect(text).toContain("Use of AI: Example statement");
});

describe("RoleEntry", () => {
  it("shows an ongoing and a finished period", () => {
    const entry = (end: string | null) => textOf(render(<RoleEntry role={{ ...role, end }} professionalTitle={null} locale="en" />));
    expect(entry(null)).toContain("Sep 2025 to present Security Example Org, Example City");
    expect(entry("2025-12")).toContain("Sep 2025 to Dec 2025");
  });
});

describe("layout", () => {
  it("labels both navigation areas and starts with a closed mobile menu", () => {
    const header = render(<Header name="Name" navigation={navigation} />);
    expect(header).toContain('<nav aria-label="Main"');
    expect(header).toContain('aria-expanded="false"');
    expect(header).toContain('aria-current="true"');
    const footer = render(<Footer name="Name" navigation={navigation} links={links} />);
    expect(footer).toContain('<nav aria-label="Footer"');
    expect(footer).toContain('href="/projects');
  });

  it("names a section by its heading", () => {
    const html = render(<Section id="work" title="Work">x</Section>);
    expect(html).toContain('<section id="work" aria-labelledby="work-title">');
    expect(html).toContain('id="work-title"');
  });

  it("delivers animated content visible, for visitors without JavaScript", () => {
    const html = render(<Reveal>Text</Reveal>);
    expect(html).toContain("Text");
    expect(html).not.toContain("opacity-0");
  });

  it("links the contact profiles", () => {
    expect(render(<Contact note="Hello" links={links} />)).toContain('href="https://github.com/example"');
  });
});

it("formats months independently of the time zone", () => {
  expect(formatMonth("2025-01", "en")).toBe("Jan 2025");
});

it("escapes markup in structured data", () => {
  expect(personJsonLd({ ...content.site, name: "</script>" }, content.profile)).not.toContain("<");
});
