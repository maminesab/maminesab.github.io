import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readPosts } from "../../src/lib/content/documents.ts";

// Checks the article template with the drafts. Needs a build with SHOW_DRAFTS=1, which must not be published.
test.skip(process.env.SHOW_DRAFTS !== "1", "needs a build with drafts");

for (const post of readPosts().filter((item) => item.draft)) {
  test(`draft ${post.slug} is labelled, accessible and not indexed`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/blog/", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: post.title }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(post.title);
    await expect(page.getByText("Draft, not published")).toBeVisible();
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    for (const heading of post.headings) await expect(page.locator(`h2#${heading.id}`)).toHaveText(heading.text);
    expect(errors).toEqual([]);
  });
}
