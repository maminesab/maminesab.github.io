import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { addPolicy, inlineScriptHashes } from "../../scripts/lib/csp.ts";
import { flatSegmentPath } from "../../scripts/lib/export-files.ts";
import { checkPage } from "../../scripts/lib/check-page.ts";

const url = "https://example.com";
const files = new Set(["index.html", "app.js"]);
const page = (head: string, body = "") => `<!DOCTYPE html><html><head>${head}</head><body>${body}</body></html>`;
const hash = (code: string) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`;

describe("inlineScriptHashes", () => {
  it("hashes the exact script text, including characters that look like entities", () => {
    const code = 'self.x = "a &amp; b < c é";';
    expect(inlineScriptHashes(page("", `<script>${code}</script>`))).toEqual([hash(code)]);
  });

  it("ignores external scripts and data blocks, and removes duplicates", () => {
    const html = page(
      '<script src="/app.js"></script><script type="application/ld+json">{}</script>',
      "<script>a()</script><script>a()</script>",
    );
    expect(inlineScriptHashes(html)).toEqual([hash("a()")]);
  });
});

describe("addPolicy", () => {
  const html = addPolicy(page('<meta charset="utf-8"><script src="/app.js"></script>', "<script>a()</script>"));

  it("puts a strict script policy first in the head", () => {
    expect(html).toContain('<head><meta http-equiv="Content-Security-Policy"');
    const scripts = /script-src ([^;]+)/.exec(html)?.[1];
    expect(scripts).toBe(`'self' ${hash("a()")}`);
  });

  it("refuses to add a second policy", () => {
    expect(() => addPolicy(html)).toThrow(/already has a CSP/);
  });

  it("passes the export check", () => {
    expect(checkPage("index.html", html, files, url)).toEqual([]);
  });
});

it("finds broken anchors on other pages", () => {
  const html = (href: string) => addPolicy(page("", `<a href="${href}">x</a>`));
  const all = new Set(["index.html", "other/index.html"]);
  const ids = new Map([["other/index.html", new Set(["part"])]]);
  expect(checkPage("index.html", html("/other/#part"), all, url, ids)).toEqual([]);
  expect(checkPage("index.html", html("/other/#gone"), all, url, ids)).toHaveLength(1);
});

describe("checkPage", () => {
  const check = (body: string) => checkPage("index.html", addPolicy(page("", body)), files, url);

  it("allows links to the documentation of a project, but no files from it", () => {
    expect(check(`<a href="${url}/openrisk-graph/fr/">x</a>`)).toEqual([]);
    expect(check('<img src="/openrisk-graph/logo.png">')).toHaveLength(1);
  });

  it("finds a script that changed after the policy was made", () => {
    const html = addPolicy(page("", "<script>a()</script>")).replace("a()", "b()");
    expect(checkPage("index.html", html, files, url)).toEqual(["CSP does not match the inline scripts"]);
  });

  it("finds a missing policy", () => {
    expect(checkPage("index.html", page(""), files, url)).toEqual(["has 0 CSP tags instead of 1"]);
  });

  it.each([
    ['<a href="/missing/">x</a>', "broken internal reference: /missing/"],
    ['<img src="https://cdn.example.net/a.png">', "loads a third-party resource: https://cdn.example.net/a.png"],
    ['<img srcset="/missing.webp 2x">', "broken internal reference: /missing.webp"],
    ['<a href="/#missing">x</a>', "no element for the link /#missing"],
    ['<button onclick="a()">x</button>', "inline event handler onclick is blocked by the CSP"],
  ])("reports %s", (body, problem) => {
    expect(check(body)).toEqual([problem]);
  });

  it("accepts normal links to other sites and email links", () => {
    expect(check('<a href="https://github.com/">x</a><a href="mailto:a@example.com">y</a>')).toEqual([]);
  });
});

it("finds the name of page data files", () => {
  expect(flatSegmentPath("projects/a/__next.projects/$d$slug/__PAGE__.txt")).toBe("projects/a/__next.projects.$d$slug.__PAGE__.txt");
  expect(flatSegmentPath("about/__next.about.__PAGE__.txt")).toBe("about/__next.about.__PAGE__.txt");
  expect(flatSegmentPath("_next/static/a.js")).toBe("_next/static/a.js");
});

describe("third parties", () => {
  const beacon = '<script defer src="https://static.cloudflareinsights.com/beacon.min.js"></script>';

  it("allows Cloudflare only on pages with the analytics script", () => {
    const html = addPolicy(page("", beacon));
    expect(html).toContain("script-src 'self' https://static.cloudflareinsights.com/beacon.min.js;");
    expect(html).toContain("connect-src 'self' https://cloudflareinsights.com/cdn-cgi/rum;");
    expect(checkPage("index.html", html, files, url)).toEqual([]);
    expect(addPolicy(page(""))).not.toContain("cloudflare");
  });

  it("allows frames of Tally only", () => {
    expect(addPolicy(page(""))).toContain("frame-src https://tally.so/embed/;");
  });
});
