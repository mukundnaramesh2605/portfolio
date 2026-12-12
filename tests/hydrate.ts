import { expect, type Page } from "@playwright/test";

/** Interactive pieces load when scrolled to. This scrolls to each one, waits for it, and returns to the top. */
export async function hydrate(page: Page) {
  for (const island of await page.locator("astro-island").all()) {
    await island.locator(":scope > *").first().scrollIntoViewIfNeeded();
    await expect(island).not.toHaveAttribute("ssr");
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
}
