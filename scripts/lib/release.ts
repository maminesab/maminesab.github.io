import type { SiteConfig } from "../../src/lib/content/schemas.ts";

/** Reasons why the site must not be published yet. */
export function releaseBlockers(site: SiteConfig): string[] {
  const blockers: string[] = [];
  if (!site.professionalTitle) blockers.push("professionalTitle is missing");
  if (!site.professionalTitleConfirmed) blockers.push("professionalTitleConfirmed is false");
  if (!site.releaseApproved) blockers.push("releaseApproved is false (see docs/DEPLOYMENT.md)");
  return blockers;
}
