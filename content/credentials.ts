import type { Credential } from "../src/lib/content/schemas.ts";

/** Only items confirmed by a certificate or by the LinkedIn certifications page. */
export const credentials: Credential[] = [
  { id: "cisco-incident-response", title: "Rapid Incident Response v7", issuer: "Cisco", date: "2026-02", type: "workshop", note: "4 hours" },
  { id: "ccna-introduction", title: "CCNAv7: Introduction to Networks", issuer: "Cisco Networking Academy", date: "2024-06", type: "course", note: "One course, not the CCNA certification" },
  { id: "arcx-threat-intelligence", title: "Foundation Level Threat Intelligence Analyst", issuer: "arcX", date: "2024-01", type: "certification" },
  { id: "skillfront-iso-27001", title: "ISO/IEC 27001:2022 Information Security Associate", issuer: "SkillFront", date: "2023-12", type: "certificate" },
  { id: "tryhackme-soc-1", title: "SOC Level 1", issuer: "TryHackMe", date: "2023-11", type: "learning-path" },
  { id: "apisec-fundamentals", title: "API Security Fundamentals", issuer: "APIsec University", date: "2023-10", type: "course" },
  { id: "red-hat-linux", title: "Fundamentals of Red Hat Enterprise Linux", issuer: "Red Hat, on Coursera", date: "2023-05", type: "course", note: "Not a Red Hat certification", verifyUrl: "https://coursera.org/verify/GQSLUWZA59D8" },
  { id: "tryhackme-jr-penetration-tester", title: "Jr Penetration Tester", issuer: "TryHackMe", date: "2023-01", type: "learning-path" },
];
