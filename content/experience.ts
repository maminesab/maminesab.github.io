import type { Education, Role } from "../src/lib/content/schemas.ts";

/** Newest first. Employer work is described in general terms. */
export const experience: Role[] = [
  {
    id: "bank",
    title: null,
    titleFallback: "Cybersecurity",
    organization: "A Moroccan bank",
    location: "Casablanca",
    start: "2025-09",
    end: null,
    highlights: [
      "Design internal security tools as proofs of concept, then direct the development team technically",
      "These pilots automate evidence collection, KPIs, CVE tracking and data leak prevention. Security reporting went from at least a week of manual work to near real time",
      "Report vulnerability findings to the responsible teams, follow remediation and support them",
      "Analyze suspicious emails and write security bulletins",
      "Write security procedures and support disaster recovery tests",
    ],
  },
  {
    id: "bank-internship",
    title: "Cybersecurity intern, final-year project",
    organization: "A Moroccan bank",
    location: "Casablanca",
    start: "2025-02",
    end: "2025-06",
    highlights: [
      "Simulated attacks, and built or tuned detection rules",
      "Designed a workflow that enriches and summarizes alerts with a language model",
      "Automated identity management",
    ],
  },
  {
    id: "software-internship",
    title: "Software intern",
    organization: "N+ONE Datacenters",
    location: "Nouaceur",
    start: "2024-07",
    end: "2024-08",
    highlights: ["Developed a vulnerability tracking system with role-based access and email alerts"],
  },
];

export const education: Education[] = [
  {
    id: "engineering-degree",
    title: "Engineering degree (Ingénieur d'État), Computer Engineering",
    institution: "Mohammed VI International Academy of Civil Aviation (AIAC)",
    startYear: 2021,
    endYear: 2025,
  },
  {
    id: "preparatory-classes",
    title: "Preparatory classes, Mathematics and Physics",
    institution: "CPGE Tétouan",
    startYear: 2019,
    endYear: 2021,
  },
];
