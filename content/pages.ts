import type { PageTexts } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const pages: Raw<PageTexts> = {
  projects: {
    title: { en: "Projects", fr: "Projets" },
    introduction: {
      en: "Internal security products designed for a bank, open-source tools for risk analysis and web security, and lab work. Each entry states its maturity and what can be verified from outside.",
      fr: "Des produits de sécurité internes conçus pour une banque, des outils open source d’analyse de risques et de sécurité web, et des travaux de laboratoire. Chaque projet indique sa maturité et ce qui est vérifiable de l’extérieur.",
    },
    description: {
      en: "Security automation for a bank, the open-source OpenRisk Graph and Security Headers Analyzer, and detection and infrastructure labs.",
      fr: "Automatisation de la sécurité en banque, les outils open source OpenRisk Graph et Security Headers Analyzer, et des labs de détection et d’infrastructure.",
    },
  },
  experience: {
    title: { en: "Experience", fr: "Expérience" },
    introduction: {
      en: "Vulnerability management, security operations and the engineering of internal tools, in a regulated environment.",
      fr: "Gestion des vulnérabilités, opérations de sécurité et conception d’outils internes, dans un environnement réglementé.",
    },
    description: {
      en: "Cybersecurity engineer at a Moroccan bank since 2025, after a detection engineering internship and software development.",
      fr: "Ingénieur cybersécurité dans une banque marocaine depuis 2025, après un stage en détection et du développement logiciel.",
    },
  },
  expertise: {
    title: { en: "Expertise", fr: "Expertise" },
    introduction: {
      en: "Five areas of practice, each tied to the work where I applied it.",
      fr: "Cinq domaines de pratique, chacun rattaché aux travaux où je l’ai appliqué.",
    },
    description: {
      en: "Vulnerability management, security automation, application security, detection engineering and governance in practice.",
      fr: "Gestion des vulnérabilités, automatisation, sécurité applicative, ingénierie de détection et gouvernance en pratique.",
    },
  },
  blog: {
    title: { en: "Blog", fr: "Blog" },
    introduction: {
      en: "Articles on security engineering, vulnerability management and the technology around them, with the sources behind each claim.",
      fr: "Des articles sur l’ingénierie de sécurité, la gestion des vulnérabilités et les technologies associées, avec les sources de chaque affirmation.",
    },
    description: {
      en: "Articles on security engineering, vulnerability management, automation and the effect of AI on attack and defence.",
      fr: "Articles sur l’ingénierie de sécurité, la gestion des vulnérabilités, l’automatisation et l’effet de l’IA sur l’attaque et la défense.",
    },
  },
  about: {
    title: { en: "About", fr: "À propos" },
    introduction: {
      en: "A computer engineer who works in security and builds the software it needs.",
      fr: "Un ingénieur en informatique qui travaille en sécurité et conçoit les logiciels dont elle a besoin.",
    },
    description: {
      en: "Background, working principles and languages of a cybersecurity analyst with a software development foundation.",
      fr: "Parcours, méthode de travail et langues d’un analyste cybersécurité issu du développement logiciel.",
    },
  },
  contact: {
    title: { en: "Contact", fr: "Contact" },
    introduction: {
      en: "For a role, a project or a technical question, write to me by email or on LinkedIn.",
      fr: "Pour un poste, un projet ou une question technique, écrivez-moi par e-mail ou sur LinkedIn.",
    },
    description: {
      en: "How to reach me, and how to report a security problem or a bug in one of my projects.",
      fr: "Comment me joindre, et comment signaler une faille ou un bug dans l’un de mes projets.",
    },
  },
  feedback: {
    title: { en: "Feedback", fr: "Votre avis" },
    introduction: {
      en: "What works, what is missing, and what would you like to read more about? Your answers help me improve this portfolio.",
      fr: "Qu’est-ce qui fonctionne, que manque-t-il, et que voudriez-vous approfondir ? Vos réponses m’aident à améliorer ce portfolio.",
    },
    description: {
      en: "Give feedback on this portfolio, and read what the site does with visit statistics and answers.",
      fr: "Donnez votre avis sur ce portfolio et découvrez ce que le site fait des statistiques de visite et des réponses.",
    },
  },
};
