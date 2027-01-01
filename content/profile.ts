import type { Profile } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const profile: Raw<Profile> = {
  headline: {
    en: "I design security tooling for vulnerability management and automation.",
    fr: "Je conçois des outils de sécurité pour la gestion des vulnérabilités et l’automatisation.",
  },
  introduction: {
    en: "I am a computer engineer with about a year and a half of professional experience in cybersecurity. At a Moroccan bank, I take vulnerabilities from finding to remediation plan, and design the internal products that automate evidence, reporting and exposure tracking.",
    fr: "Je suis ingénieur en informatique, avec environ un an et demi d’expérience professionnelle en cybersécurité. Dans une banque marocaine, je mène les vulnérabilités du constat au plan de remédiation et je conçois les produits internes qui automatisent les preuves, le reporting et le suivi de l’exposition.",
  },
  languages: [
    { en: "Arabic", fr: "Arabe" },
    { en: "French", fr: "Français" },
    { en: "English", fr: "Anglais" },
  ],
  links: [
    { id: "email", label: "mamine.sabiri@gmail.com", url: "mailto:mamine.sabiri@gmail.com" },
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/mohamed-amine-sabiri" },
    { id: "github", label: "GitHub", url: "https://github.com/maminesab" },
  ],
  portrait: {
    alt: {
      en: "Portrait of Mohamed Amine SABIRI, in a grey jacket and a dark blue shirt",
      fr: "Portrait de Mohamed Amine SABIRI, en veste grise et chemise bleu foncé",
    },
    large: { src: "/images/portrait.webp", width: 960, height: 1200 },
    small: { src: "/images/portrait-small.webp", width: 480, height: 600 },
  },
  contactNote: {
    en: "Working on a security problem that needs engineering? Let’s talk.",
    fr: "Un problème de sécurité qui demande de l’ingénierie ? Parlons-en.",
  },
  about: [
    {
      en: "I came to security through software. While training as a computer engineer, I developed a vulnerability tracking system for a data centre company, with role-based access and automated alerts. Most of my work still starts the same way: find the step that is slow or unreliable, then engineer it out.",
      fr: "Je suis venu à la sécurité par le logiciel. Pendant ma formation d’ingénieur, j’ai développé pour une entreprise de centres de données un système de suivi des vulnérabilités, avec accès par rôles et alertes automatisées. La plupart de mes travaux commencent encore ainsi : trouver l’étape lente ou peu fiable, puis la supprimer par l’ingénierie.",
    },
    {
      en: "I joined a Moroccan bank in 2025 for my final-year project in detection engineering, and returned as a cybersecurity engineer. I now work across vulnerability management, security operations and governance. That range shapes the products I design: I know who needs the data, what an auditor will ask for, and where a finding gets stuck.",
      fr: "J’ai rejoint une banque marocaine en 2025 pour mon projet de fin d’études en ingénierie de détection, puis j’y suis revenu comme ingénieur cybersécurité. Je travaille aujourd’hui entre gestion des vulnérabilités, opérations de sécurité et gouvernance. Cette diversité façonne les produits que je conçois : je sais qui a besoin des données, ce qu’un auditeur demandera et où un constat reste bloqué.",
    },
    {
      en: "In public, I develop Security Headers Analyzer, an open-source scanner built with assistance from AI coding tools. It lets me show what confidential work cannot: how I model threats, weigh design decisions and document what a tool does not do.",
      fr: "En public, je développe Security Headers Analyzer, un scanner open source réalisé avec l’assistance d’outils d’IA. Il montre ce qu’un travail confidentiel ne peut pas montrer : ma façon de modéliser les menaces, d’arbitrer les choix de conception et de documenter ce qu’un outil ne fait pas.",
    },
  ],
  principles: [
    {
      title: { en: "Prototype, then industrialise", fr: "Prototyper, puis industrialiser" },
      text: {
        en: "I test an idea as a proof of concept, then give a development team a clear technical direction.",
        fr: "Je teste une idée par un POC, puis je donne à l’équipe de développement une direction technique claire.",
      },
    },
    {
      title: { en: "Evidence before severity", fr: "La preuve avant la sévérité" },
      text: {
        en: "A finding must show what was observed, why it matters and what to change. When a tool cannot judge, it should say so.",
        fr: "Un constat doit montrer ce qui a été observé, pourquoi c’est important et ce qu’il faut changer. Si un outil ne peut pas juger, il doit le dire.",
      },
    },
    {
      title: { en: "Every finding needs an owner", fr: "Chaque constat a un responsable" },
      text: {
        en: "Remediation moves when a team knows that a vulnerability is theirs. I work on that link as much as on the detection.",
        fr: "La remédiation avance quand une équipe sait qu’une vulnérabilité est la sienne. Je travaille ce lien autant que la détection.",
      },
    },
    {
      title: { en: "Secure the security tool", fr: "Sécuriser l’outil de sécurité" },
      text: {
        en: "Scanners and evidence platforms hold access and sensitive results. They need a threat model of their own.",
        fr: "Les scanners et plateformes de preuves détiennent des accès et des résultats sensibles. Ils ont besoin de leur propre modèle de menaces.",
      },
    },
  ],
  contactTopics: [
    {
      title: { en: "Report a vulnerability", fr: "Signaler une vulnérabilité" },
      text: {
        en: "For a security problem in Security Headers Analyzer, please follow its security policy rather than opening a public issue.",
        fr: "Pour une faille dans Security Headers Analyzer, merci de suivre sa politique de sécurité plutôt que d’ouvrir un ticket public.",
      },
      link: {
        label: { en: "Security policy", fr: "Politique de sécurité" },
        url: "https://github.com/maminesab/security-headers-analyzer/security/policy",
      },
    },
    {
      title: { en: "Report a wrong finding", fr: "Signaler un résultat erroné" },
      text: {
        en: "False positives and bugs are useful. The issue tracker of the project is open to everyone.",
        fr: "Les faux positifs et les bugs sont utiles. Le suivi des tickets du projet est ouvert à tous.",
      },
      link: {
        label: { en: "Issue tracker", fr: "Suivi des tickets" },
        url: "https://github.com/maminesab/security-headers-analyzer/issues",
      },
    },
  ],
};
