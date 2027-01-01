import type { SiteConfig } from "../../src/lib/content/schemas.ts";
import type { Raw } from "../../src/lib/i18n.ts";
import { resolve } from "../../src/lib/i18n.ts";

/** Reasons why the site must not be published yet. */
export function releaseBlockers(site: Raw<Pick<SiteConfig, "releaseApproved" | "feedbackForm">>, token: string | undefined): string[] {
  const forms = [resolve<string>(site.feedbackForm, "en"), resolve<string>(site.feedbackForm, "fr")];
  return [
    ...(site.releaseApproved ? [] : ["releaseApproved is false (see docs/DEPLOYMENT.md)"]),
    ...(forms.every(Boolean) ? [] : ["feedbackForm has no form id for both languages (see docs/FEEDBACK_AND_ANALYTICS.md)"]),
    ...(token ? [] : ["CLOUDFLARE_ANALYTICS_TOKEN is not set (see docs/FEEDBACK_AND_ANALYTICS.md)"]),
  ];
}
