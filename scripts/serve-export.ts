// Serves out/ on this computer the way GitHub Pages does: index files, slash redirects,
// 404.html, gzip and a cache time of ten minutes.
import { createReadStream, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, join, sep } from "node:path";
import { createGzip } from "node:zlib";
import { outDir } from "./lib/export-files.ts";

const types: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

const stat = (path: string) => statSync(path, { throwIfNoEntry: false });

const compressible = new Set([".css", ".html", ".js", ".json", ".svg", ".txt", ".xml"]);

function send(request: IncomingMessage, response: ServerResponse, status: number, path: string) {
  const extension = extname(path);
  const gzip = compressible.has(extension) && /\bgzip\b/.test(String(request.headers["accept-encoding"]));
  response.writeHead(status, {
    "Content-Type": types[extension] ?? "application/octet-stream",
    "Cache-Control": "max-age=600",
    Vary: "Accept-Encoding",
    ...(gzip ? { "Content-Encoding": "gzip" } : {}),
  });
  const file = createReadStream(path);
  if (gzip) file.pipe(createGzip()).pipe(response);
  else file.pipe(response);
}

const port = Number(process.argv[2] ?? 4173);

createServer((request, response) => {
  const notFound = () => send(request, response, 404, join(outDir, "404.html"));
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch {
    return notFound();
  }
  const path = join(outDir, pathname);
  if (pathname.includes("\0") || (path !== outDir && !path.startsWith(outDir + sep))) return notFound();

  if (stat(path)?.isDirectory()) {
    const index = join(path, "index.html");
    if (!stat(index)) return notFound();
    if (!pathname.endsWith("/")) {
      response.writeHead(301, { Location: `${encodeURI(pathname)}/` });
      return response.end();
    }
    return send(request, response, 200, index);
  }
  return stat(path)?.isFile() ? send(request, response, 200, path) : notFound();
}).listen(port, "127.0.0.1", () => console.log(`Serving out/ at http://127.0.0.1:${port}/`));
