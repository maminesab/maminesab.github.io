import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../", import.meta.url));
export const outDir = join(root, "out");

/** Exported files as paths relative to out/, with forward slashes. */
export function exportedFiles(): string[] {
  return readdirSync(outDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(outDir, join(entry.parentPath, entry.name)).split(sep).join("/"));
}

/** Name under which the browser requests a page data file: dots instead of folders after "__next.". */
export function flatSegmentPath(file: string): string {
  const start = file.lastIndexOf("/", file.indexOf("__next.")) + 1;
  return file.slice(start).startsWith("__next.") ? file.slice(0, start) + file.slice(start).replaceAll("/", ".") : file;
}
