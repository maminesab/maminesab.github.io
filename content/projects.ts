import type { Project } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

export const projects: Raw<Project>[] = [
  {
    slug: "security-automation",
    title: { en: "Security automation for a bank", fr: "Automatisation de la sécurité d’une banque" },
    kind: "professional",
    summary: {
      en: "Three internal products that replace manual work in security control: evidence and KPI collection, vulnerability intelligence, and data protection for generative AI.",
      fr: "Trois produits internes qui remplacent le travail manuel du contrôle de sécurité : collecte de preuves et de KPI, veille sur les vulnérabilités et protection des données face à l’IA générative.",
    },
    status: "pilot",
    role: { en: "Design, proof of concept, technical direction", fr: "Conception, POC, direction technique" },
    topics: [
      { en: "API integration", fr: "Intégration d’API" },
      { en: "Security KPIs", fr: "KPI de sécurité" },
      { en: "CVE matching", fr: "Rapprochement de CVE" },
      { en: "Data leak prevention", fr: "Prévention des fuites de données" },
    ],
    evidence: { kind: "private", label: { en: "Confidential, described in general terms", fr: "Confidentiel, décrit en termes généraux" } },
    caseStudy: true,
    featured: true,
    points: [
      {
        title: { en: "From a week to near real time", fr: "D’une semaine au quasi temps réel" },
        text: {
          en: "Evidence from eight tools feeds around 30 KPIs, in place of at least a week of spreadsheet work.",
          fr: "Les preuves de huit outils alimentent environ 30 KPI, là où il fallait au moins une semaine sur tableur.",
        },
      },
      {
        title: { en: "From a CVE to its owner", fr: "D’une CVE à son responsable" },
        text: {
          en: "Published vulnerabilities are matched to the products in use, then assigned, announced and followed up.",
          fr: "Les vulnérabilités publiées sont rapprochées des produits utilisés, puis attribuées, signalées et suivies.",
        },
      },
      {
        title: { en: "Control at the point of use", fr: "Un contrôle au point d’usage" },
        text: {
          en: "A browser extension checks what employees send to generative AI against central policies.",
          fr: "Une extension de navigateur contrôle ce que les employés envoient à l’IA générative selon des politiques centrales.",
        },
      },
    ],
    flow: {
      label: { en: "From security data to action", fr: "De la donnée de sécurité à l’action" },
      steps: [
        {
          title: { en: "Collect", fr: "Collecter" },
          text: { en: "Evidence from security tools through their APIs, and newly published CVEs.", fr: "Preuves des outils de sécurité par API et nouvelles CVE publiées." },
        },
        {
          title: { en: "Relate", fr: "Rapprocher" },
          text: { en: "Controls become KPIs. CVEs are matched to products, assets and their owners.", fr: "Les contrôles deviennent des KPI. Les CVE sont reliées aux produits, actifs et responsables." },
        },
        {
          title: { en: "Act", fr: "Agir" },
          text: { en: "Control gaps go out by email, critical CVEs trigger an immediate alert.", fr: "Les écarts partent par e-mail, les CVE critiques déclenchent une alerte immédiate." },
        },
        {
          title: { en: "Report", fr: "Rendre compte" },
          text: { en: "Security, risk, audit and IT management read the same current figures.", fr: "Sécurité, risque, audit et DSI lisent les mêmes chiffres à jour." },
        },
      ],
    },
  },
  {
    slug: "openrisk-graph",
    title: "OpenRisk Graph",
    kind: "open-source",
    summary: {
      en: "A self-hosted web application for cyber risk analysis with the EBIOS Risk Manager method, from the scope of a study to the treatment plan and the report.",
      fr: "Une application web auto-hébergée d’analyse de risques cyber avec la méthode EBIOS Risk Manager, du cadrage de l’étude au plan de traitement et au rapport.",
    },
    status: "released",
    role: { en: "Author", fr: "Auteur" },
    topics: ["EBIOS Risk Manager", "MITRE ATT&CK", "Django", "React", "PostgreSQL", "Docker"],
    evidence: {
      kind: "public",
      label: { en: "Source code", fr: "Code source" },
      url: "https://github.com/maminesab/openrisk-graph",
    },
    caseStudy: true,
    featured: true,
    points: [
      {
        title: { en: "The whole method", fr: "Toute la méthode" },
        text: {
          en: "Five guided workshops, a threat map of third parties and attack steps from MITRE ATT&CK.",
          fr: "Cinq ateliers guidés, une cartographie des parties prenantes et des étapes d’attaque issues de MITRE ATT&CK.",
        },
      },
      {
        title: { en: "Made for teams", fr: "Pensé pour l’équipe" },
        text: {
          en: "Roles per study, workshop approval, a full history and frozen versions to compare.",
          fr: "Des rôles par étude, la validation des ateliers, un historique complet et des versions figées à comparer.",
        },
      },
      {
        title: { en: "Data stays in house", fr: "Des données maîtrisées" },
        text: {
          en: "It runs on the organisation’s own server. AI suggestions are optional and can run there too.",
          fr: "L’application tourne sur le serveur de l’organisation. Les suggestions de l’IA, facultatives, peuvent y rester aussi.",
        },
      },
    ],
    screenshot: {
      alt: {
        en: "Dashboard with three risks placed on a matrix by gravity and likelihood, what is left to do and the progress of the measures.",
        fr: "Tableau de bord avec trois risques placés sur une matrice selon leur gravité et leur vraisemblance, ce qu’il reste à faire et l’avancement des mesures.",
      },
      caption: { en: "The dashboard, with demo data", fr: "Le tableau de bord, avec des données de démonstration" },
      wide: { src: { en: "/images/openrisk-graph/dashboard.en.webp", fr: "/images/openrisk-graph/dashboard.fr.webp" }, width: 1920, height: 1302 },
      narrow: { src: { en: "/images/openrisk-graph/matrix-small.en.webp", fr: "/images/openrisk-graph/matrix-small.fr.webp" }, width: 730, height: 920 },
    },
  },
  {
    slug: "security-headers-analyzer",
    title: "Security Headers Analyzer",
    kind: "open-source",
    summary: {
      en: "A scanner for the HTTP security configuration of web applications. It runs on the command line, in CI pipelines or as a self-hosted web application, and is hardened against the sites it reads.",
      fr: "Un scanner de la configuration de sécurité HTTP des applications web. Il fonctionne en ligne de commande, dans un pipeline CI ou comme application web auto-hébergée, et se protège des sites qu’il analyse.",
    },
    status: "released",
    role: { en: "Author, with AI assistance", fr: "Auteur, avec assistance de l’IA" },
    aiUse: {
      en: "Designed and developed with assistance from AI coding tools. Architecture, technical decisions, code review and validation performed by the author.",
      fr: "Conçu et développé avec l’assistance d’outils d’IA. Architecture, décisions techniques, revue de code et validation réalisées par l’auteur.",
    },
    topics: ["Python", "PostgreSQL", "Docker", "GitHub Actions", "SSRF", "Content Security Policy"],
    evidence: {
      kind: "public",
      label: { en: "Source code", fr: "Code source" },
      url: "https://github.com/maminesab/security-headers-analyzer",
    },
    caseStudy: true,
    featured: true,
    points: [
      {
        title: { en: "SSRF-resistant by design", fr: "Conçu pour résister au SSRF" },
        text: {
          en: "It connects only to the address it has validated, checks every redirect again and always refuses cloud metadata services.",
          fr: "Il ne se connecte qu’à l’adresse validée, revérifie chaque redirection et refuse toujours les services de métadonnées cloud.",
        },
      },
      {
        title: { en: "Findings with evidence", fr: "Des constats étayés" },
        text: {
          en: "41 documented rules separate failed, not applicable and not assessed, and explain each result.",
          fr: "41 règles documentées distinguent échec, non applicable et non évalué, et expliquent chaque résultat.",
        },
      },
      {
        title: { en: "Resilient job queue", fr: "Une file de tâches résiliente" },
        text: {
          en: "Scans run from a PostgreSQL queue with leases, so the work of a crashed worker is taken over.",
          fr: "Les scans passent par une file PostgreSQL avec baux : le travail d’un processus interrompu est repris.",
        },
      },
    ],
    screenshot: {
      alt: {
        en: "Scan report with a list of failed checks. The two most severe are a Content Security Policy that allows inline scripts and script sources that are too broad.",
        fr: "Rapport de scan avec une liste de contrôles en échec. Les deux plus graves sont une Content Security Policy qui autorise les scripts en ligne et des sources de scripts trop larges.",
      },
      caption: { en: "Failed checks in a report, with demo data", fr: "Contrôles en échec dans un rapport, avec des données de démonstration (interface en anglais)" },
      wide: { src: "/images/security-headers-report.webp", width: 1118, height: 415 },
      narrow: { src: "/images/security-headers-report-small.webp", width: 600, height: 415 },
    },
  },
  {
    slug: "active-directory-detection-lab",
    title: { en: "Active Directory detection lab", fr: "Lab de détection Active Directory" },
    kind: "lab",
    summary: {
      en: "An isolated domain for testing whether an attack leaves a trace that a detection rule can use.",
      fr: "Un domaine isolé pour vérifier si une attaque laisse une trace exploitable par une règle de détection.",
    },
    status: "lab",
    role: { en: "Personal project", fr: "Projet personnel" },
    topics: ["Active Directory", "Splunk", "Atomic Red Team", "Crowbar", "MITRE ATT&CK"],
    evidence: { kind: "private", label: { en: "Not published", fr: "Non publié" } },
    caseStudy: false,
    featured: false,
    points: [
      {
        title: { en: "Attack", fr: "Attaque" },
        text: {
          en: "Password attacks with Crowbar, and individual techniques with Atomic Red Team.",
          fr: "Attaques par mot de passe avec Crowbar et techniques isolées avec Atomic Red Team.",
        },
      },
      {
        title: { en: "Detection", fr: "Détection" },
        text: {
          en: "Events analysed in Splunk, leading to four detection rules mapped to MITRE ATT&CK.",
          fr: "Événements analysés dans Splunk, jusqu’à quatre règles de détection rattachées à MITRE ATT&CK.",
        },
      },
    ],
  },
  {
    slug: "it-service-management-lab",
    title: { en: "IT service management lab", fr: "Lab de gestion des services informatiques" },
    kind: "lab",
    summary: {
      en: "A virtual environment that connects asset management with central identity, organised along ITIL v4.",
      fr: "Un environnement virtuel qui relie la gestion des actifs à une identité centrale, organisé selon ITIL v4.",
    },
    status: "lab",
    role: { en: "Personal project", fr: "Projet personnel" },
    topics: ["VMware", "GLPI", "Active Directory", "ITIL v4"],
    evidence: { kind: "private", label: { en: "Not published", fr: "Non publié" } },
    caseStudy: false,
    featured: false,
    points: [
      {
        title: { en: "Assets", fr: "Actifs" },
        text: { en: "GLPI as the inventory of the virtual infrastructure on VMware.", fr: "GLPI comme inventaire de l’infrastructure virtuelle sous VMware." },
      },
      {
        title: { en: "Identity", fr: "Identité" },
        text: { en: "Single sign-on through Active Directory in place of separate accounts.", fr: "Authentification unique par Active Directory au lieu de comptes séparés." },
      },
    ],
  },
];
