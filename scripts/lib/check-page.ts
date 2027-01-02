import { analyticsScript } from "../../src/lib/third-party.ts";
import { attribute, elements, policyElements, policyFor } from "./csp.ts";

/** Other GitHub Pages sites on the same domain. Pages may link to them, but load nothing from them. */
const neighbourSites = ["/openrisk-graph/"];

type PageIds = ReadonlyMap<string, ReadonlySet<string | undefined>>;

export const idsOf = (html: string) => new Set(elements(html).map((el) => attribute(el, "id")));

/** Problems of one exported page. `files` are all exported paths, `pageIds` the element ids of each page. */
export function checkPage(page: string, html: string, files: ReadonlySet<string>, siteUrl: string, pageIds: PageIds = new Map()): string[] {
  const problems: string[] = [];
  const all = elements(html);

  const ids = idsOf(html);

  const policies = policyElements(all);
  if (policies.length !== 1) {
    problems.push(`has ${policies.length} CSP tags instead of 1`);
  } else {
    if (attribute(policies[0]!, "content") !== policyFor(html)) {
      problems.push("CSP does not match the inline scripts");
    }
    if (all.find((el) => el.tagName === "head")?.childNodes[0] !== policies[0]) {
      problems.push("CSP is not the first element of <head>");
    }
  }

  const base = new URL(page.replace(/index\.html$/, ""), `${siteUrl}/`);
  for (const el of all) {
    const handler = el.attrs.find((attr) => attr.name.startsWith("on"));
    if (handler) problems.push(`inline event handler ${handler.name} is blocked by the CSP`);

    const isResource = el.tagName !== "a" && !(el.tagName === "link" && attribute(el, "rel") === "canonical");
    const srcset = attribute(el, "srcset")?.split(",").map((candidate) => candidate.trim().split(/\s+/)[0]) ?? [];
    for (const value of [attribute(el, "href"), attribute(el, "src"), ...srcset]) {
      if (value === undefined) continue;
      const url = new URL(value, base);
      if (url.protocol === "data:" || url.protocol === "mailto:") continue;
      if (url.origin !== new URL(siteUrl).origin) {
        if (isResource && !(el.tagName === "script" && value === analyticsScript)) problems.push(`loads a third-party resource: ${value}`);
        continue;
      }
      if (!isResource && neighbourSites.some((path) => url.pathname.startsWith(path))) continue;
      const path = decodeURIComponent(url.pathname).slice(1);
      const target = path === "" || path.endsWith("/") ? `${path}index.html` : path;
      if (!files.has(target)) problems.push(`broken internal reference: ${value}`);
      else if (url.hash && !(target === page ? ids : pageIds.get(target))?.has(decodeURIComponent(url.hash.slice(1)))) {
        problems.push(`no element for the link ${value}`);
      }
    }
  }
  return problems;
}
