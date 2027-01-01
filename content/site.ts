import type { SiteConfig } from "../src/lib/content/schemas.ts";

/** Site identity. Everything in content/ is public, also in the repository. */
export const site: SiteConfig = {
  url: "https://maminesab.github.io",
  locale: "en",
  name: "Mohamed Amine SABIRI",
  professionalTitle: "Cybersecurity Engineer",
  professionalTitleConfirmed: true,
  description: "Cybersecurity portfolio: vulnerability management, detection and governance, and the tools I build.",
  releaseApproved: false,
};
