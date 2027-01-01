// Stops a deployment until content/site.ts is complete and approved.
import { site } from "../content/site.ts";
import { releaseBlockers } from "./lib/release.ts";

const blockers = releaseBlockers(site);
if (process.env.SHOW_DRAFTS === "1") blockers.push("SHOW_DRAFTS is set, so drafts would be published");
if (blockers.length > 0) {
  console.error(`Not ready for release:\n${blockers.map((blocker) => `- ${blocker}`).join("\n")}`);
  process.exit(1);
}
console.log("Ready for release.");
