import { createHash } from "node:crypto";
import { analyticsEndpoint, analyticsScript, formBase } from "../../src/lib/third-party.ts";
import { type DefaultTreeAdapterMap, parse } from "parse5";

type Node = DefaultTreeAdapterMap["node"];
type Element = DefaultTreeAdapterMap["element"];

/** Every element of a document in source order. */
export function elements(html: string): Element[] {
  const found: Element[] = [];
  const visit = (node: Node) => {
    if ("tagName" in node) found.push(node);
    if ("childNodes" in node) node.childNodes.forEach(visit);
  };
  visit(parse(html, { sourceCodeLocationInfo: true }));
  return found;
}

export function attribute(element: Element, name: string): string | undefined {
  return element.attrs.find((attr) => attr.name === name)?.value;
}

function isExecutable(script: Element): boolean {
  const type = attribute(script, "type")?.trim().toLowerCase();
  // Other types, such as application/ld+json, are data and never run.
  return !type || type === "module" || type === "text/javascript" || type === "application/javascript";
}

function text(element: Element): string {
  return element.childNodes.map((child) => ("value" in child ? child.value : "")).join("");
}

/** CSP sources for the inline scripts of a page. */
export function inlineScriptHashes(html: string): string[] {
  const hashes = elements(html)
    .filter((el) => el.tagName === "script" && attribute(el, "src") === undefined && isExecutable(el))
    .map((el) => `'sha256-${createHash("sha256").update(text(el), "utf8").digest("base64")}'`);
  return [...new Set(hashes)];
}

const loadsAnalytics = (html: string) => elements(html).some((el) => el.tagName === "script" && attribute(el, "src") === analyticsScript);

/** The policy that fits a page. Cloudflare is allowed only when the page has the analytics script. */
export const policyFor = (html: string) => buildPolicy(inlineScriptHashes(html), loadsAnalytics(html));

export function buildPolicy(scriptHashes: string[], analytics = false): string {
  return [
    "default-src 'none'",
    ["script-src 'self'", ...scriptHashes, ...(analytics ? [analyticsScript] : [])].join(" "),
    // Pre-rendered animation styles are style attributes, which hashes do not cover.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self'${analytics ? ` ${analyticsEndpoint}` : ""}`,
    // On every page, because links to the feedback page do not reload the document.
    `frame-src ${formBase}`,
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
}

export function policyElements(all: Element[]): Element[] {
  return all.filter(
    (el) =>
      el.tagName === "meta" && attribute(el, "http-equiv")?.toLowerCase() === "content-security-policy",
  );
}

/** Adds the policy as the first element of <head>, so that it covers everything after it. */
export function addPolicy(html: string): string {
  const all = elements(html);
  if (policyElements(all).length > 0) throw new Error("The page already has a CSP. Run a fresh build.");
  const head = all.find((el) => el.tagName === "head");
  const offset = head?.sourceCodeLocation?.startTag?.endOffset;
  if (offset === undefined) throw new Error("The page has no <head> tag.");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policyFor(html)}"/>`;
  return html.slice(0, offset) + meta + html.slice(offset);
}
