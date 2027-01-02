import type { Expertise, ToolGroup } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const expertise: Raw<Expertise>[] = [
  {
    id: "vulnerability-management",
    title: { en: "Vulnerability management", fr: "Gestion des vulnérabilités" },
    summary: {
      en: "From scan results and new CVEs to an owner, a plan and a tracked remediation.",
      fr: "Des résultats de scan et nouvelles CVE jusqu’à un responsable, un plan et une remédiation suivie.",
    },
    practice: [
      {
        en: "Communicating findings to the teams that own the assets, and following their remediation plans",
        fr: "Communication des constats aux équipes responsables des actifs et suivi de leurs plans de remédiation",
      },
      {
        en: "Designing a service that matches published CVEs to deployed products and separates urgent alerts from the weekly digest",
        fr: "Conception d’un service qui rapproche les CVE publiées des produits déployés et sépare les alertes urgentes du digest hebdomadaire",
      },
      {
        en: "Writing the procedure and templates that define how the process runs",
        fr: "Rédaction de la procédure et des modèles qui encadrent le processus",
      },
    ],
    shownIn: ["bank", "security-automation", "software-internship"],
  },
  {
    id: "security-automation-engineering",
    title: { en: "Security automation and development", fr: "Automatisation et développement sécurité" },
    summary: {
      en: "API integrations, KPI calculation and scanners that replace repeated manual checks.",
      fr: "Intégrations par API, calcul de KPI et scanners qui remplacent les contrôles manuels répétés.",
    },
    practice: [
      {
        en: "Collecting evidence from eight tools through their APIs and calculating security KPIs from it",
        fr: "Collecte de preuves depuis huit outils par API et calcul des KPI de sécurité correspondants",
      },
      {
        en: "Taking proofs of concept to pilot, with technical direction of a development team",
        fr: "Passage de POC à des pilotes, avec la direction technique d’une équipe de développement",
      },
      {
        en: "Building a scanner for the command line, CI pipelines and a web application with a PostgreSQL job queue",
        fr: "Réalisation d’un scanner pour la ligne de commande, les pipelines CI et une application web avec file de tâches PostgreSQL",
      },
    ],
    shownIn: ["security-automation", "security-headers-analyzer", "bank"],
  },
  {
    id: "application-security",
    title: { en: "Application security", fr: "Sécurité applicative" },
    summary: {
      en: "Threat modelling, SSRF defence, browser security policies and testing with hostile input.",
      fr: "Modélisation des menaces, défense SSRF, politiques de sécurité du navigateur et tests avec des entrées hostiles.",
    },
    practice: [
      {
        en: "Protecting a URL scanner against SSRF, DNS rebinding and redirects to internal systems",
        fr: "Protection d’un scanner d’URL contre le SSRF, le DNS rebinding et les redirections vers des systèmes internes",
      },
      {
        en: "Evaluating Content Security Policies the way browsers apply them, across several policies and fallbacks",
        fr: "Évaluation des Content Security Policies telles que les navigateurs les appliquent, avec politiques multiples et valeurs de repli",
      },
      {
        en: "Finding crashes and slow regular expressions with property-based tests, then covering each fix with a regression test",
        fr: "Détection de plantages et d’expressions régulières lentes par des tests de propriétés, puis test de régression pour chaque correction",
      },
    ],
    shownIn: ["security-headers-analyzer"],
  },
  {
    id: "detection-engineering",
    title: { en: "Detection and infrastructure", fr: "Détection et infrastructure" },
    summary: {
      en: "Attack simulation in directory and server environments, turned into tested SIEM rules.",
      fr: "Simulation d’attaques sur des environnements d’annuaire et de serveurs, traduite en règles SIEM testées.",
    },
    practice: [
      {
        en: "Building and tuning SIEM rules against simulated attacks on identity, systems and databases",
        fr: "Création et optimisation de règles SIEM face à des attaques simulées sur les identités, systèmes et bases de données",
      },
      {
        en: "Mapping detection rules to MITRE ATT&CK techniques in an Active Directory lab",
        fr: "Rattachement de règles de détection aux techniques MITRE ATT&CK dans un lab Active Directory",
      },
      {
        en: "Enriching and summarising alerts with a language model before analysis",
        fr: "Enrichissement et résumé des alertes par un modèle de langage avant l’analyse",
      },
    ],
    shownIn: ["bank-internship", "active-directory-detection-lab", "it-service-management-lab"],
  },
  {
    id: "governance",
    title: { en: "Governance and continuity", fr: "Gouvernance et continuité" },
    summary: {
      en: "Procedures, control indicators and recovery tests, prepared with audit in mind.",
      fr: "Procédures, indicateurs de contrôle et tests de secours, préparés en vue de l’audit.",
    },
    practice: [
      {
        en: "Writing security procedures and templates, including IT disaster recovery",
        fr: "Rédaction de procédures et modèles de sécurité, dont le plan de secours informatique",
      },
      {
        en: "Turning controls into measurable indicators, with their gaps followed by email",
        fr: "Traduction des contrôles en indicateurs mesurables, avec suivi des écarts par e-mail",
      },
      {
        en: "Supporting recovery tests of critical applications",
        fr: "Contribution aux tests de secours d’applications critiques",
      },
      {
        en: "Building an application that guides teams through the EBIOS Risk Manager method",
        fr: "Réalisation d’une application qui guide les équipes dans la méthode EBIOS Risk Manager",
      },
    ],
    shownIn: ["bank", "security-automation", "openrisk-graph"],
  },
];

/** Products and standards, without naming where they were used. */
export const toolkit: Raw<ToolGroup>[] = [
  {
    title: { en: "Vulnerability and detection", fr: "Vulnérabilités et détection" },
    items: ["Qualys", "OpenSearch", "Splunk", "Elastic Stack", "MITRE ATT&CK"],
  },
  {
    title: { en: "Development", fr: "Développement" },
    items: ["Python", "Django", "PostgreSQL", { en: "REST APIs", fr: "API REST" }, "Docker", "GitHub Actions", "Power BI", "Bash", "PowerShell", "Java"],
  },
  { title: { en: "Systems", fr: "Systèmes" }, items: ["Active Directory", "Windows", "Linux", "VMware"] },
  {
    title: { en: "Standards and methods", fr: "Normes et méthodes" },
    items: ["ISO/IEC 27001", "ISO/IEC 27005", "EBIOS RM", "NIST CSF", "NIST RMF", "ITIL v4"],
  },
];
