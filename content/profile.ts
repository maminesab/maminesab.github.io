import type { FocusArea, Profile } from "../src/lib/content/schemas.ts";

export const profile: Profile = {
  location: "Casablanca, Morocco",
  headline: "I turn manual security work into tools.",
  introduction:
    "I work in cybersecurity at a Moroccan bank, on vulnerability management, detection and governance. I also build security software that explains its results.",
  languages: ["Arabic", "French", "English"],
  links: [
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mohamed-amine-sabiri" },
    { id: "github", label: "GitHub", url: "https://github.com/maminesab" },
  ],
  contactNote: "Questions about this work? Send me a message on LinkedIn.",
  about: [
    "I work on vulnerability management, detection and governance at a Moroccan bank. I first joined as an intern for my final-year project, where I simulated attacks and wrote detection rules. Today I also design internal tools that automate security work, and I direct the development team technically.",
    "I trained as a computer engineer, and I use software development to solve security problems. During an earlier internship I developed a vulnerability tracking system. My main public project is Security Headers Analyzer, developed with assistance from AI coding tools.",
  ],
  principles: [
    {
      title: "Status and proof",
      text: "Each project shows how far it got and what you can check yourself.",
    },
    {
      title: "Clear labels",
      text: "A course is listed as a course, and a lab as a lab.",
    },
    {
      title: "Confidentiality",
      text: "Work for employers is described in general terms only.",
    },
  ],
  contactTopics: [
    {
      title: "Report a vulnerability",
      text: "Did you find a security problem in Security Headers Analyzer? Please follow its security policy and do not open a public issue.",
      link: {
        label: "Security policy",
        url: "https://github.com/maminesab/security-headers-analyzer/security/policy",
      },
    },
    {
      title: "Report a bug or a wrong finding",
      text: "Bug reports and wrong results are welcome in the issue tracker of the project.",
      link: { label: "Issue tracker", url: "https://github.com/maminesab/security-headers-analyzer/issues" },
    },
  ],
};

export const focusAreas: FocusArea[] = [
  {
    title: "Vulnerability management",
    text: "Bringing findings to the people who own the systems, and following them until they are fixed.",
  },
  {
    title: "Detection",
    text: "Simulating attacks, then writing the rules that should catch them.",
  },
  {
    title: "Security automation",
    text: "Replacing repeated manual checks with software that is tested and shows its evidence.",
  },
  {
    title: "Governance",
    text: "Writing procedures and security bulletins, and supporting disaster recovery tests.",
  },
];
