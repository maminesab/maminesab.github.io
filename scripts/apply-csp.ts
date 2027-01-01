// Adds a Content Security Policy to every exported page. Runs after `next build`.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { addPolicy } from "./lib/csp.ts";
import { exportedFiles, outDir } from "./lib/export-files.ts";

const pages = exportedFiles().filter((file) => file.endsWith(".html"));
for (const page of pages) {
  const path = join(outDir, page);
  writeFileSync(path, addPolicy(readFileSync(path, "utf8")));
}
console.log(`CSP added to ${pages.length} pages.`);
