// Stops a deployment until content/site.ts is approved.
import { site } from "../content/site.ts";
import { analyticsToken } from "../src/lib/third-party.ts";
import { releaseBlockers } from "./lib/release.ts";

const blockers = releaseBlockers(site, analyticsToken());
if (blockers.length > 0) {
  console.error(`Not ready for release:\n${blockers.map((blocker) => `- ${blocker}`).join("\n")}`);
  process.exit(1);
}
console.log("Ready for release.");
