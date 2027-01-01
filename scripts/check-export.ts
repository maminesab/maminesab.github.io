// Checks the files in out/ before they can be published.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../content/site.ts";
import { readPosts } from "../src/lib/content/documents.ts";
import { checkPage, idsOf } from "./lib/check-page.ts";
import { exportedFiles, flatSegmentPath, outDir, root } from "./lib/export-files.ts";

const files = exportedFiles();
const fileSet = new Set(files);
const problems: string[] = [];
const read = (file: string) => readFileSync(join(outDir, file), "utf8");

for (const required of ["index.html", "404.html", "sitemap.xml", "robots.txt", ".nojekyll"]) {
  if (!fileSet.has(required)) problems.push(`${required}: missing`);
}

const pages = new Map(files.filter((name) => name.endsWith(".html")).map((name) => [name, read(name)]));
const pageIds = new Map([...pages].map(([name, html]) => [name, idsOf(html)]));
for (const [file, html] of pages) {
  problems.push(...checkPage(file, html, fileSet, site.url, pageIds).map((problem) => `${file}: ${problem}`));
}

if (fileSet.has("sitemap.xml")) {
  for (const [, url] of read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const { origin, pathname } = new URL(url!);
    if (origin !== site.url) problems.push(`sitemap.xml: wrong origin in ${url}`);
    if (!fileSet.has(`${pathname.slice(1)}index.html`)) problems.push(`sitemap.xml: no page for ${url}`);
  }
}

const withDrafts = process.env.SHOW_DRAFTS === "1";
if (withDrafts) {
  console.warn("This export contains drafts. Do not publish it.");
} else {
  const texts = files.filter((name) => /\.(html|txt|js|json|xml)$/.test(name)).map((name) => [name, read(name)] as const);
  for (const draft of readPosts().filter((post) => post.draft)) {
    for (const [name, text] of texts) {
      if (text.includes(draft.title) || text.includes(draft.slug)) problems.push(`${name}: contains the draft ${draft.slug}`);
    }
  }
}

if (files.some((file) => flatSegmentPath(file) !== file)) problems.push("page data files are in folders, so links cannot load them");
if (files.some((file) => file.endsWith(".map"))) problems.push("source maps are exported");

// Optional local list, one term per line. It is ignored by git, because the list itself is private.
const termsFile = join(root, ".private-terms");
const hasTerms = existsSync(termsFile);
if (hasTerms) {
  const terms = readFileSync(termsFile, "utf8").split(/\r?\n/).map((term) => term.trim().toLowerCase()).filter(Boolean);
  for (const file of files.filter((name) => /\.(html|txt|js|json|xml|css)$/.test(name))) {
    const content = read(file).toLowerCase();
    terms.forEach((term, index) => {
      // The term is not printed, so that logs stay clean.
      if (content.includes(term)) problems.push(`${file}: contains private term number ${index + 1}`);
    });
  }
}

if (problems.length > 0) {
  console.error(`Export check failed:\n${problems.map((problem) => `- ${problem}`).join("\n")}`);
  process.exit(1);
}
console.log(`Export check passed: ${files.length} files, private terms ${hasTerms ? "checked" : "not checked (no list)"}.`);
