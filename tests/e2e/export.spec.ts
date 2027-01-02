import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test as base } from "@playwright/test";
import { navigation } from "../../content/navigation.ts";
import { site } from "../../content/site.ts";
import { ui } from "../../content/ui.ts";
import type { Navigation, Ui } from "../../src/lib/content/schemas.ts";
import { type Locale, localePath, locales, resolve } from "../../src/lib/i18n.ts";
import { analyticsScript, formBase } from "../../src/lib/third-party.ts";
import { exportedPages } from "./pages.ts";

// Tests never send data to Cloudflare or Tally.
const test = base.extend({
  context: async ({ context }, provide) => {
    await context.route(`${analyticsScript}*`, (route) => route.fulfill({ contentType: "text/javascript", body: "window.analyticsLoaded = true;" }));
    await context.route(`${formBase}**`, (route) =>
      route.fulfill({ contentType: "text/html", body: '<!DOCTYPE html><html lang="en"><title>Form</title><h1>Form</h1></html>' }),
    );
    await provide(context);
  },
});

const homeHeading = (locale: Locale) => exportedPages.find((page) => page.locale === locale)!.heading;

/** Collects browser errors, including blocked resources. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

for (const { locale, path, heading } of exportedPages) {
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
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("link[rel=alternate][hreflang]")).toHaveCount(3);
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

test("unknown address shows the 404 page in both languages, with links home", async ({ page }) => {
  for (const [locale, title, link] of [["en", "Page not found", "Go to the home page"], ["fr", "Page introuvable", "Aller à la page d’accueil"]] as const) {
    const response = await page.goto(localePath(locale, "/does-not-exist/"), { waitUntil: "networkidle" });
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await page.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(localePath(locale, "/"));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(homeHeading(locale));
  }
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(`<loc>${site.url}/</loc>`);
  expect(await sitemap.text()).toContain(`<loc>${site.url}/fr/</loc>`);
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${site.url}/sitemap.xml`);
});

test("each language has a feed with its articles", async ({ request }) => {
  for (const locale of locales) {
    const feed = await request.get(localePath(locale, "/feed.xml"));
    expect(feed.status()).toBe(200);
    expect(await feed.text()).toContain(`<link>${site.url}${localePath(locale, "/blog/")}`);
  }
});

test("former pages are gone, and article outlines are not served", async ({ request }) => {
  for (const path of ["/skills/", "/certifications/", "/fr/certifications/", "/blog/url-scanner-ssrf/"]) expect((await request.get(path)).status()).toBe(404);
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

    test("home page loads the portrait at once, and the screenshots when reached", async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto("/", { waitUntil: "networkidle" });
      const images = page.locator("main img");
      await expect(images).toHaveCount(3);
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      }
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

  for (const locale of locales) {
    test(`main navigation opens each page and marks it (${locale})`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.goto(localePath(locale, "/"), { waitUntil: "networkidle" });
      const main = page.getByRole("navigation", { name: locale === "en" ? "Main" : "Principale" });
      for (const item of resolve<Navigation>(navigation, locale)) {
        const path = localePath(locale, item.href);
        await main.getByRole("link", { name: item.label }).click();
        await expect(page).toHaveURL(path);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(exportedPages.find((entry) => entry.path === path)!.heading);
        await expect(main.locator("[aria-current=page]")).toHaveText(item.label);
      }
      expect(errors).toEqual([]);
    });
  }

  test("language link opens the same page in the other language, after navigation too", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL("/experience/");
    await page.getByRole("link", { name: "Français" }).click();
    await expect(page).toHaveURL("/fr/experience/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL("/experience/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("French pages link only to French pages", async ({ page }) => {
    for (const { path } of exportedPages.filter(({ locale }) => locale === "fr")) {
      await page.goto(path);
      const links = await page.locator("a[href^='/']:not([hreflang])").evaluateAll((all) => all.map((link) => link.getAttribute("href")!));
      expect(links.length).toBeGreaterThan(0);
      expect(links.filter((href) => !href.startsWith("/fr/"))).toEqual([]);
    }
  });

  test("home page leads to the case study, and its contents list works", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Read the case study: Security Headers Analyzer" }).click();
    await expect(page).toHaveURL("/projects/security-headers-analyzer/");
    await expect(page.getByRole("navigation", { name: "Main" }).locator("[aria-current=true]")).toHaveText("Projects");
    await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Limits" }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Limits" })).toBeInViewport();
  });

  test("an area of expertise leads to the work behind it", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/expertise/", { waitUntil: "networkidle" });
    await page.getByRole("main").getByRole("link", { name: "Active Directory detection lab" }).click();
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

test.describe("colour theme", () => {
  const canvas = { dark: "rgb(16, 18, 22)", light: "rgb(248, 249, 251)" };

  test("button switches to light mode, which stays on other pages and in the other language", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("body")).toHaveCSS("background-color", canvas.dark);
    await page.getByRole("button", { name: "Switch between dark and light mode" }).click();
    await expect(page.locator("body")).toHaveCSS("background-color", canvas.light);
    await page.getByRole("link", { name: "Français" }).click();
    await expect(page).toHaveURL("/fr/");
    await expect(page.locator("body")).toHaveCSS("background-color", canvas.light);
    await page.getByRole("button", { name: "Basculer entre mode sombre et mode clair" }).click();
    await page.reload();
    await expect(page.locator("body")).toHaveCSS("background-color", canvas.dark);
    expect(errors).toEqual([]);
  });

  for (const path of [...exportedPages.map((item) => item.path), "/404.html"]) {
    test(`${path} is accessible in light mode`, async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("theme", "light"));
      await page.goto(path);
      await expect(page.locator("body")).toHaveCSS("background-color", canvas.light);
      await revealAll(page);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }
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

test.describe("feedback", () => {
  for (const locale of locales) {
    const form = resolve<string>(site.feedbackForm, locale);
    const labels = resolve<Ui>(ui, locale).feedback;

    test(`form loads on request and confirms the submission (${locale})`, async ({ page }) => {
      test.skip(!form, "no form id yet");
      const errors = collectErrors(page);
      const requests: string[] = [];
      page.on("request", (request) => requests.push(request.url()));
      await page.goto(localePath(locale, "/"), { waitUntil: "networkidle" });
      await page.getByRole("contentinfo").getByRole("link", { name: labels.link }).click();
      await expect(page).toHaveURL(localePath(locale, "/feedback/"));
      expect(requests.filter((url) => url.startsWith("https://tally.so"))).toEqual([]);

      await page.getByRole("button", { name: labels.open }).click();
      const frame = page.locator("iframe");
      await expect(frame).toHaveAttribute("src", new RegExp(`^${formBase}${form}\\?`));
      await expect(page.frameLocator("iframe").getByRole("heading", { name: "Form" })).toBeVisible();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

      const message = JSON.stringify({ event: "Tally.FormSubmitted", payload: {} });
      // Another sender cannot fake the confirmation.
      await page.evaluate((data) => window.postMessage(data, "*"), message);
      await expect(frame).toBeVisible();
      await page.frames().at(-1)!.evaluate((data) => window.parent.postMessage(data, "*"), message);
      await expect(page.getByRole("heading", { name: labels.sent })).toBeFocused();
      await expect(frame).toHaveCount(0);
      expect(errors).toEqual([]);
    });
  }
});

test("analytics script runs under the CSP when the build has a token", async ({ page }) => {
  await page.goto("/fr/", { waitUntil: "networkidle" });
  const scripts = await page.locator(`script[src="${analyticsScript}"]`).count();
  expect(scripts).toBe(process.env.CLOUDFLARE_ANALYTICS_TOKEN ? 1 : 0);
  expect(await page.evaluate(() => "analyticsLoaded" in window)).toBe(scripts === 1);
});
