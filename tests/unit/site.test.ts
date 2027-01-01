import { describe, expect, it } from "vitest";
import { releaseBlockers } from "../../scripts/lib/release.ts";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { contentFor } from "@/lib/content";
import { readPosts } from "@/lib/content/documents";
import { localePath, locales } from "@/lib/i18n";
import { buildPageMetadata, buildSiteMetadata, siteTitle } from "@/lib/metadata";
import { publicPaths } from "@/lib/routes";
import { analyticsToken } from "@/lib/third-party";
import { personJsonLd } from "@/lib/structured-data";
import { pageFor, staticPaths } from "@/views";

const { site, projects } = contentFor("en");

it("uses an https origin without path", () => {
  expect(new URL(site.url).protocol).toBe("https:");
  expect(new URL(site.url).origin).toBe(site.url);
});

describe("metadata", () => {
  it("names the person and the title", () => {
    expect(siteTitle(site)).toBe(`${site.name} | ${site.professionalTitle}`);
  });

  it("allows indexing only after the release approval", () => {
    expect(buildSiteMetadata({ ...site, releaseApproved: false }).robots).toEqual({ index: false, follow: false });
    expect(buildSiteMetadata({ ...site, releaseApproved: true }).robots).toEqual({ index: true, follow: true });
  });

  it.each(locales)("links each page to its translation (%s)", (locale) => {
    const metadata = buildPageMetadata(site, locale, { path: "/about/", title: "About" });
    const url = `${site.url}${localePath(locale, "/about/")}`;
    expect(metadata.alternates).toMatchObject({
      canonical: url,
      languages: { en: `${site.url}/about/`, fr: `${site.url}/fr/about/`, "x-default": `${site.url}/about/` },
    });
    expect(metadata.openGraph).toMatchObject({ url, title: "About", description: site.description });
  });

  it("is different for every page and language", () => {
    const all = locales.flatMap((locale) => staticPaths().map(({ path }) => pageFor(locale, path).metadata.description));
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("sitemap and robots", () => {
  it("lists every page in every language once", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.toSorted()).toEqual(
      publicPaths(projects, readPosts("en")).flatMap((path) => locales.map((locale) => `${site.url}${localePath(locale, path)}`)).toSorted(),
    );
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.endsWith("/"))).toBe(true);
  });

  it("points crawlers to the sitemap", () => {
    expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);
  });
});

it("escapes markup in structured data", () => {
  const { profile } = contentFor("fr");
  expect(personJsonLd({ ...site, name: "</script>" }, profile, "fr")).not.toContain("<");
  expect(JSON.parse(personJsonLd(site, profile, "fr"))).toMatchObject({ url: `${site.url}/fr/` });
});

it("release check waits for the approval, the forms and the analytics token", () => {
  const ready = { releaseApproved: true, feedbackForm: { en: "abc123", fr: "def456" } };
  expect(releaseBlockers(ready, "token")).toEqual([]);
  expect(releaseBlockers({ ...ready, releaseApproved: false }, "token")).toHaveLength(1);
  expect(releaseBlockers({ ...ready, feedbackForm: { en: "abc123", fr: "" } }, "token")).toHaveLength(1);
  expect(releaseBlockers(ready, undefined)).toHaveLength(1);
});

it("accepts only a plain analytics token", () => {
  expect(analyticsToken("")).toBeUndefined();
  expect(analyticsToken(` ${"a1".repeat(16)}\n`)).toBe("a1".repeat(16));
  expect(() => analyticsToken("<script></script>")).toThrow(/32-character/);
});
