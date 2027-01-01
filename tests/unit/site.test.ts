import { describe, expect, it } from "vitest";
import { site } from "@content/site";
import { releaseBlockers } from "../../scripts/lib/release.ts";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { buildPageMetadata, buildSiteMetadata, siteTitle } from "@/lib/metadata";
import { projects } from "@content/projects";
import { publicRoutes } from "@/lib/routes";

const complete = { ...site, professionalTitle: "Example Title", professionalTitleConfirmed: true, releaseApproved: true };

describe("site configuration", () => {
  it("uses an https origin without path", () => {
    expect(new URL(site.url).protocol).toBe("https:");
    expect(new URL(site.url).origin).toBe(site.url);
  });
});

describe("metadata", () => {
  it("leaves out a missing title and shows a given one", () => {
    expect(siteTitle({ ...site, professionalTitle: null })).toBe(site.name);
    expect(siteTitle(complete)).toBe(`${site.name} | Example Title`);
  });

  it("allows indexing only after the release approval", () => {
    expect(buildSiteMetadata({ ...site, releaseApproved: false }).robots).toEqual({ index: false, follow: false });
    expect(buildSiteMetadata(complete).robots).toEqual({ index: true, follow: true });
  });

  it("can keep one page out of search engines, but never open one alone", () => {
    expect(buildPageMetadata(complete, { path: "/a/", index: false }).robots).toEqual({ index: false, follow: true });
    expect(buildPageMetadata(site, { path: "/a/", index: true })).not.toHaveProperty("robots");
  });

  it("builds absolute canonical and Open Graph addresses", () => {
    const metadata = buildPageMetadata(site, { path: "/about/", title: "About" });
    expect(metadata.alternates?.canonical).toBe(`${site.url}/about/`);
    expect(metadata.openGraph).toMatchObject({ url: `${site.url}/about/`, title: "About", description: site.description });
  });
});

describe("sitemap and robots", () => {
  it("lists every route once, absolute and with trailing slash", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual(publicRoutes(projects, []).map((route) => `${site.url}${route}`));
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.every((url) => url.endsWith("/"))).toBe(true);
  });

  it("points crawlers to the sitemap", () => {
    expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`);
  });
});

describe("release check", () => {
  it("blocks a missing or provisional title and a missing approval", () => {
    expect(releaseBlockers({ ...complete, professionalTitle: null })).toHaveLength(1);
    expect(releaseBlockers({ ...complete, professionalTitleConfirmed: false })).toHaveLength(1);
    expect(releaseBlockers({ ...complete, releaseApproved: false })).toHaveLength(1);
    expect(releaseBlockers(complete)).toEqual([]);
  });
});
