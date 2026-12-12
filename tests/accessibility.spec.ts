import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { pages, ragPage } from "./pages";

async function expectNoViolations(page: Page) {
  // axe cannot measure text contrast over a CSS gradient, so drop the faint grid lines first.
  await page.addStyleTag({ content: ".sheet { background-image: none !important; }" });
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
}

for (const colorScheme of ["light", "dark"] as const) {
  for (const { name, path } of [...pages, { name: "404", path: "/missing" }]) {
    test(`axe: ${name}, ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      await page.evaluate(() => document.querySelectorAll("details").forEach((details) => (details.open = true)));
      await expectNoViolations(page);
    });
  }

  test(`axe: RAG widgets switched, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto(ragPage.path);
    await page.getByText("After fix").click();
    await page.getByTestId("eval-console").getByText("OFF", { exact: true }).click();
    await page.getByRole("button", { name: "Loaded cleanly 1" }).click();
    await expectNoViolations(page);
  });
}
