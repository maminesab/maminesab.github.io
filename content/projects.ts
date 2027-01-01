import type { Project } from "../src/lib/content/schemas.ts";

export const projects: Project[] = [
  {
    slug: "security-headers-analyzer",
    title: "Security Headers Analyzer",
    summary:
      "Checks the HTTP security settings of websites and explains every finding. It runs on the command line, in CI pipelines or as a self-hosted web application.",
    status: "released",
    role: "Author, with AI assistance",
    aiUse:
      "Designed and developed with assistance from AI coding tools. Architecture, technical decisions, code review and validation performed by the author.",
    technologies: ["Python", "PostgreSQL", "Docker", "GitHub Actions"],
    caseStudy: true,
    evidence: { kind: "public", label: "Source code", url: "https://github.com/maminesab/security-headers-analyzer" },
    featured: {
      points: [
        {
          title: "Findings you can check",
          text: "Each failed check comes with its evidence, reason, impact and a suggested fix.",
        },
        {
          title: "Hard to misuse",
          text: "It validates an address before connecting to it. Private networks need explicit permission, and cloud metadata services stay blocked.",
        },
        {
          title: "Tested on every change",
          text: "CI runs the tests and scans the code, dependencies, container image and git history.",
        },
      ],
      limits: "It has had an internal security review, but no independent audit.",
      screenshot: {
        alt: "Scan report with a list of failed checks. The two most severe are a Content Security Policy that allows inline scripts and script sources that are too broad.",
        caption: "Failed checks in a report, with demo data",
        wide: { src: "/images/security-headers-report.webp", width: 1118, height: 415 },
        narrow: { src: "/images/security-headers-report-small.webp", width: 600, height: 415 },
      },
    },
  },
  {
    slug: "active-directory-detection-lab",
    title: "Active Directory detection lab",
    summary:
      "Attacks a test domain with Crowbar and Atomic Red Team and watches the result in Splunk. Includes four detection rules mapped to MITRE ATT&CK.",
    status: "lab",
    role: "Personal project",
    technologies: ["Active Directory", "Splunk", "Atomic Red Team", "MITRE ATT&CK"],
    caseStudy: false,
    evidence: { kind: "unpublished", label: "Not published yet" },
  },
  {
    slug: "it-service-management-lab",
    title: "IT service management lab",
    summary:
      "A VMware environment based on ITIL v4, with GLPI for asset management and Active Directory for single sign-on.",
    status: "lab",
    role: "Personal project",
    technologies: ["VMware", "GLPI", "Active Directory"],
    caseStudy: false,
    evidence: { kind: "unpublished", label: "Not published yet" },
  },
];
