import type { SiteConfig } from "../../src/lib/content/schemas.ts";

/** Reasons why the site must not be published yet. */
export function releaseBlockers(site: Pick<SiteConfig, "releaseApproved">): string[] {
  return site.releaseApproved ? [] : ["releaseApproved is false (see docs/DEPLOYMENT.md)"];
}
