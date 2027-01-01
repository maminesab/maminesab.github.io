// Next.js 16 on Windows writes page data to __next.about/__PAGE__.txt, but the browser asks for
// __next.about.__PAGE__.txt. This moves the files to the expected name. It does nothing on Linux.
import { renameSync, rmSync } from "node:fs";
import { join } from "node:path";
import { exportedFiles, flatSegmentPath, outDir } from "./lib/export-files.ts";

const emptied = new Set<string>();
for (const file of exportedFiles()) {
  const flat = flatSegmentPath(file);
  if (flat === file) continue;
  renameSync(join(outDir, file), join(outDir, flat));
  emptied.add(file.slice(0, file.indexOf("/", file.indexOf("__next."))));
}
for (const directory of emptied) rmSync(join(outDir, directory), { recursive: true });
