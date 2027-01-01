import type { SiteConfig } from "../src/lib/content/schemas.ts";
import type { Raw } from "../src/lib/i18n.ts";

/** Site identity. Everything in content/ is public, also in the repository. */
export const site = {
  url: "https://maminesab.github.io",
  name: "Mohamed Amine SABIRI",
  professionalTitle: { en: "Cybersecurity Analyst", fr: "Analyste cybersécurité" },
  description: {
    en: "Cybersecurity analyst: vulnerability management, security automation, detection and application security.",
    fr: "Analyste cybersécurité : gestion des vulnérabilités, automatisation, détection et sécurité applicative.",
  },
  // Approval of the redesign. false also keeps search engines out.
  releaseApproved: true as boolean,
  // The part after https://tally.so/r/ in the link of each form.
  feedbackForm: { en: "7XoO5L", fr: "M1LlyY" },
} satisfies Raw<SiteConfig>;
