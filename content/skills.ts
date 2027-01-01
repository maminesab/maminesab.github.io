import type { SkillGroup } from "../src/lib/content/schemas.ts";

/** Each skill names the role, project or course where it was used. An empty list means professional experience. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Vulnerability management and detection",
    skills: [
      { name: "Remediation follow-up", usedIn: ["bank"] },
      { name: "Attack simulation", usedIn: ["bank-internship", "active-directory-detection-lab"] },
      { name: "Detection rules", usedIn: ["bank-internship", "active-directory-detection-lab"] },
      { name: "MITRE ATT&CK", usedIn: ["active-directory-detection-lab"] },
      { name: "Splunk", usedIn: ["active-directory-detection-lab"] },
      { name: "Qualys", usedIn: [] },
      { name: "OpenSearch", usedIn: [] },
      { name: "HTTP security headers and CSP", usedIn: ["security-headers-analyzer"] },
    ],
  },
  {
    title: "Development and automation",
    skills: [
      { name: "Python", usedIn: ["security-headers-analyzer"] },
      { name: "Django", usedIn: [] },
      { name: "Power BI", usedIn: [] },
      { name: "PostgreSQL", usedIn: ["security-headers-analyzer"] },
      { name: "REST APIs", usedIn: ["bank"] },
      { name: "Docker", usedIn: ["security-headers-analyzer"] },
      { name: "GitHub Actions", usedIn: ["security-headers-analyzer"] },
    ],
  },
  {
    title: "Governance",
    skills: [
      { name: "Security procedures", usedIn: ["bank"] },
      { name: "Disaster recovery tests", usedIn: ["bank"] },
      { name: "ISO/IEC 27001", usedIn: ["skillfront-iso-27001"] },
      { name: "ITIL v4", usedIn: ["it-service-management-lab"] },
    ],
  },
  {
    title: "Systems",
    skills: [
      { name: "Active Directory", usedIn: ["active-directory-detection-lab", "it-service-management-lab"] },
      { name: "Windows", usedIn: [] },
      { name: "Linux", usedIn: ["red-hat-linux"] },
      { name: "VMware", usedIn: ["it-service-management-lab"] },
    ],
  },
];

export const familiarWith: string[] = [
  "Bash",
  "PowerShell",
  "Java",
  "Elastic Stack",
  "ISO/IEC 27005",
  "EBIOS RM",
  "NIST CSF",
  "NIST RMF",
];
