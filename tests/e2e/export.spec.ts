import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { navigation } from "../../content/navigation.ts";
import { profile } from "../../content/profile.ts";
import { site } from "../../content/site.ts";
import { readPosts } from "../../src/lib/content/documents.ts";
import { exportedPages } from "./pages.ts";

/** Collects browser errors, including blocked resources. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

for (const { path, heading } of exportedPages) {
  test(`${path} loads without errors under the CSP, within the JavaScript budget`, async ({ page }) => {
    const errors = collectErrors(page);
    const scripts: Promise<number>[] = [];
    page.on("requestfinished", (request) => {
      if (request.resourceType() === "script") scripts.push(request.sizes().then((size) => size.responseBodySize));
    });
    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", `${site.url}${path}`);
    if (!site.releaseApproved) await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
    await expect(page.locator("body")).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    // React starts only if the CSP allows its inline scripts.
    const hydrated = await page.locator("h1").evaluate((el) => Object.keys(el).some((key) => key.startsWith("__react")));
    expect(hydrated).toBe(true);
    const kilobytes = (await Promise.all(scripts)).reduce((sum, size) => sum + size, 0) / 1024;
    expect(kilobytes).toBeGreaterThan(0);
    // React and Next.js need about 145 KB compressed. This leaves little room for new libraries.
    expect(kilobytes).toBeLessThan(155);
    expect(errors).toEqual([]);
  });
}

test("CSP blocks an injected inline script", async ({ page }) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const violation = new Promise<string>((resolve) => {
      document.addEventListener("securitypolicyviolation", (event) => resolve(event.effectiveDirective), { once: true });
    });
    const script = document.createElement("script");
    script.textContent = "window.injected = true";
    document.body.append(script);
    return { directive: await violation, ran: "injected" in window };
  });
  expect(result).toEqual({ directive: "script-src-elem", ran: false });
});

test("unknown address shows the 404 page with a working link home", async ({ page }) => {
  const response = await page.goto("/does-not-exist/", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");

  const errors = collectErrors(page);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.headline);
  expect(errors).toEqual([]);
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(`<loc>${site.url}/</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${site.url}/sitemap.xml`);
});

test("drafts are not published", async ({ page, request }) => {
  await page.goto("/blog/");
  await expect(page.getByText("No articles have been published yet.")).toBeVisible();
  for (const draft of readPosts().filter((post) => post.draft)) {
    expect((await request.get(`/blog/${draft.slug}/`)).status()).toBe(404);
  }
  const feed = await request.get("/feed.xml");
  expect(feed.status()).toBe(200);
  expect(await feed.text()).not.toContain("<item>");
});

/** Scrolls through the page, so that every animated part has appeared. */
async function revealAll(page: Page) {
  for (const part of await page.locator("[data-reveal]").all()) {
    await part.scrollIntoViewIfNeeded();
    await expect(part).toHaveCSS("opacity", "1");
  }
}

const sizes = { mobile: { width: 320, height: 640 }, desktop: { width: 1280, height: 800 } };
for (const [size, viewport] of Object.entries(sizes)) {
  test.describe(size, () => {
    test.use({ viewport });

    for (const path of [...exportedPages.map((item) => item.path), "/404.html"]) {
      test(`${path} is accessible and fits the width`, async ({ page }) => {
        await page.goto(path);
        await revealAll(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      });
    }

    test("home page loads its images", async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto("/", { waitUntil: "networkidle" });
      const image = page.locator("main img");
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      expect(errors).toEqual([]);
    });
  });
}

test.describe("navigation", () => {
  test("first Tab reaches the skip link, which moves focus to the content", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("main navigation opens each page and marks it", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    const main = page.getByRole("navigation", { name: "Main" });
    for (const item of navigation.main.filter((entry) => !entry.needsPosts)) {
      await main.getByRole("link", { name: item.label }).click();
      await expect(page).toHaveURL(item.href);
      await expect(page.getByRole("heading", { level: 1, name: item.label })).toBeVisible();
      await expect(main.locator("[aria-current=page]")).toHaveText(item.label);
    }
    expect(errors).toEqual([]);
  });

  test("home page leads to the case study, and its contents list works", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Read the case study" }).click();
    await expect(page).toHaveURL("/projects/security-headers-analyzer/");
    await expect(page.getByRole("navigation", { name: "Main" }).locator("[aria-current=true]")).toHaveText("Projects");
    await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Limits" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Limits" })).toBeInViewport();
  });

  test("a skill leads to the work behind it", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/skills/", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Active Directory detection lab" }).first().click();
    await expect(page).toHaveURL("/projects/#active-directory-detection-lab");
    await expect(page.getByRole("heading", { name: "Active Directory detection lab" })).toBeInViewport();
  });

  test("mobile menu works by keyboard", async ({ page }) => {
    await page.setViewportSize(sizes.mobile);
    await page.goto("/", { waitUntil: "networkidle" });
    const button = page.getByRole("button", { name: "Menu" });
    const menu = page.getByRole("navigation", { name: "Main" });

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();
    expect((await new AxeBuilder({ page }).include("header").analyze()).violations).toEqual([]);

    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await menu.getByRole("link", { name: "Contact" }).click();
    await expect(menu).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
  });
});

test.describe("motion", () => {
  const last = "[data-reveal] >> nth=-1";

  test("content below the screen appears when it is reached", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator(last)).toHaveCSS("opacity", "0");
    await page.locator(last).scrollIntoViewIfNeeded();
    await expect(page.locator(last)).toHaveCSS("opacity", "1");
  });

  test("nothing is hidden with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator(last)).toHaveCSS("opacity", "1");
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });
    test("all content is visible", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator(last)).toHaveCSS("opacity", "1");
      await expect(page.getByRole("navigation", { name: "Footer" })).toBeVisible();
    });
  });
});
