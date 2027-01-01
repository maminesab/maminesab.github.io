import type { Role } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

const bank = { en: "Moroccan bank", fr: "Banque marocaine" };

/** Newest first. Employer work is described in general terms. */
export const experience: Raw<Role>[] = [
  {
    id: "bank",
    title: { en: "Cybersecurity Engineer", fr: "Ingénieur cybersécurité" },
    organization: bank,
    start: "2025-09",
    end: null,
    summary: {
      en: "I combine operational vulnerability management with the design of internal security products, and give technical direction to the team that develops them.",
      fr: "J’associe la gestion opérationnelle des vulnérabilités à la conception de produits de sécurité internes, et j’assure la direction technique de l’équipe qui les développe.",
    },
    areas: [
      {
        title: { en: "Security engineering", fr: "Ingénierie de sécurité" },
        items: [
          {
            en: "Designed three internal products as proofs of concept, now in pilot, and give technical direction to the development team that industrialises them",
            fr: "Conception de trois produits internes sous forme de POC, aujourd’hui en pilote, et direction technique de l’équipe de développement qui les industrialise",
          },
          {
            en: "Evidence platform: collects audit evidence from eight tools through their APIs, calculates around 30 KPIs and handles control gaps by email",
            fr: "Plateforme de preuves : collecte les pièces d’audit de huit outils par API, calcule environ 30 KPI et traite les écarts de contrôle par e-mail",
          },
          {
            en: "Vulnerability intelligence: matches new CVEs to the products on critical assets, identifies the owner, alerts and tracks remediation",
            fr: "Veille sur les vulnérabilités : rapproche les nouvelles CVE des produits des actifs critiques, identifie le responsable, alerte et suit la remédiation",
          },
          {
            en: "Data protection for generative AI: a browser extension and a policy backend that detect sensitive data before it leaves",
            fr: "Protection des données face à l’IA générative : une extension de navigateur et un backend de politiques qui préviennent la fuite de données sensibles",
          },
        ],
      },
      {
        title: { en: "Vulnerability management and operations", fr: "Gestion des vulnérabilités et opérations" },
        items: [
          {
            en: "Report scan findings to the teams that own the assets, track their remediation plans and support them in carrying them out",
            fr: "Communication des vulnérabilités aux équipes responsables des actifs, suivi des plans de remédiation et assistance à leur mise en œuvre",
          },
          {
            en: "Analyse suspicious emails, and write and distribute security bulletins",
            fr: "Analyse des e-mails suspects, rédaction et diffusion de bulletins de sécurité",
          },
        ],
      },
      {
        title: { en: "Governance and continuity", fr: "Gouvernance et continuité" },
        items: [
          {
            en: "Wrote procedures and templates for vulnerability management, remote application access and IT disaster recovery",
            fr: "Rédaction de procédures et modèles pour la gestion des vulnérabilités, l’accès distant aux applications et le plan de secours informatique",
          },
          {
            en: "Support disaster recovery tests of critical applications",
            fr: "Contribution aux tests du plan de secours sur des applications critiques",
          },
        ],
      },
    ],
    outcome: {
      en: "Security reporting that took at least a week of manual spreadsheet work is now available in near real time, to security, IT risk, audit, business continuity and IT management.",
      fr: "Un reporting de sécurité qui demandait au moins une semaine de travail manuel sur tableur est désormais disponible en quasi temps réel, pour la sécurité, le risque informatique, l’audit, la continuité d’activité et la DSI.",
    },
  },
  {
    id: "bank-internship",
    title: { en: "Detection engineering, final-year project", fr: "Ingénierie de détection, projet de fin d’études" },
    organization: bank,
    start: "2025-02",
    end: "2025-06",
    summary: {
      en: "I simulated attacks to build and tune SIEM detection, and designed an alert enrichment workflow based on a language model.",
      fr: "J’ai simulé des attaques pour créer et optimiser la détection SIEM, et conçu un workflow d’enrichissement des alertes fondé sur un modèle de langage.",
    },
    areas: [
      {
        title: { en: "Detection", fr: "Détection" },
        items: [
          {
            en: "Built or tuned ten SIEM rules against simulated attacks, covering identity, operating systems and databases",
            fr: "Création ou optimisation de dix règles SIEM à partir d’attaques simulées, couvrant identités, systèmes d’exploitation et bases de données",
          },
          {
            en: "Designed a workflow that enriches and summarises alerts with a language model, between the SIEM, threat intelligence and case management",
            fr: "Conception d’un workflow qui enrichit et résume les alertes par un modèle de langage, entre le SIEM, le renseignement sur la menace et la gestion des incidents",
          },
        ],
      },
      {
        title: { en: "Identity", fr: "Identités" },
        items: [{ en: "Automated identity management tasks", fr: "Automatisation de tâches de gestion des identités" }],
      },
    ],
  },
  {
    id: "software-internship",
    title: { en: "Software development internship", fr: "Stage en développement logiciel" },
    organization: "N+ONE Datacenters",
    location: "Nouaceur",
    start: "2024-07",
    end: "2024-08",
    summary: {
      en: "I developed a vulnerability tracking system with role-based access control and automated email alerts.",
      fr: "J’ai développé un système de suivi des vulnérabilités avec contrôle d’accès par rôles et alertes e-mail automatisées.",
    },
    areas: [
      {
        title: { en: "Development", fr: "Développement" },
        items: [
          {
            en: "Central tracking of vulnerabilities, with permissions by role and automatic notifications",
            fr: "Suivi centralisé des vulnérabilités, avec droits par rôle et notifications automatiques",
          },
        ],
      },
    ],
  },
];
