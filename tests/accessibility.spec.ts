import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { hydrate } from "./hydrate";
import { pages, ragPage } from "./pages";

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
}

/** Dark is the default, so light needs a saved choice. */
const useTheme = (page: Page, theme: string) => page.addInitScript((value) => localStorage.setItem("theme", value), theme);

for (const theme of ["light", "dark"] as const) {
  for (const { name, path } of [...pages, { name: "404", path: "/missing" }]) {
    test(`axe: ${name}, ${theme}`, async ({ page }) => {
      await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      await page.evaluate(() => document.querySelectorAll("details").forEach((details) => (details.open = true)));
      await expectNoViolations(page);
    });
  }

  test(`axe: RAG widgets switched, ${theme}`, async ({ page }) => {
    await useTheme(page, theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(ragPage.path, { waitUntil: "networkidle" });
    await hydrate(page);
    await page.getByText("After fix").click();
    await page.getByTestId("eval-console").getByText("OFF", { exact: true }).click();
    await page.getByRole("button", { name: "Loaded cleanly 1" }).click();
    await page.getByTestId("trace-explorer").getByRole("button", { name: "Failed 4" }).click();
    await expectNoViolations(page);
  });

  test(`axe: search open, ${theme}`, async ({ page }) => {
    await useTheme(page, theme);
    await page.goto("/");
    await page.keyboard.press("Control+k");
    await page.getByRole("searchbox").fill("injection");
    await expect(page.locator("#search mark").first()).toBeVisible();
    await expectNoViolations(page);
  });
}
