import { expect, test } from "@playwright/test";
import { hydrate } from "./hydrate";
import { pages, ragPage } from "./pages";

for (const { name, path } of pages) {
  test(`Tab reaches every control on ${name}, with visible focus`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path, { waitUntil: "networkidle" });
    await hydrate(page);
    // Chrome starts tabbing from the last scroll position, so reload the focus start.
    await page.locator("body").evaluate((body) => { body.tabIndex = -1; body.focus(); body.removeAttribute("tabindex"); });

    // A radio group is one Tab stop: its checked option.
    const expected = await page.evaluate(() => {
      const controls = [...document.querySelectorAll<HTMLElement>("a[href], button, summary, input:checked, [tabindex='0']")].filter((element) =>
        element.checkVisibility(),
      );
      controls.forEach((element, index) => (element.dataset.tabTest = String(index)));
      return controls.map((element) => (element.textContent || (element as HTMLInputElement).value).trim().slice(0, 60));
    });

    const reached = new Set<number>();
    const withoutFocusRing: string[] = [];
    for (let i = 0; i < expected.length + 2; i++) {
      await page.keyboard.press("Tab");
      const stop = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement;
        // Radio inputs are visually hidden, so their label shows the ring.
        const ring = getComputedStyle(element instanceof HTMLInputElement ? element.closest("label")! : element);
        return { id: element.dataset.tabTest, ring: ring.outlineStyle !== "none" && parseFloat(ring.outlineWidth) >= 2 };
      });
      if (stop.id === undefined) continue;
      reached.add(Number(stop.id));
      if (!stop.ring) withoutFocusRing.push(expected[Number(stop.id)]);
    }

    expect(expected.length).toBeGreaterThan(8);
    expect(expected.filter((_, index) => !reached.has(index))).toEqual([]);
    expect(withoutFocusRing).toEqual([]);
  });
}

test("skip link moves focus past the header", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "View case studies" })).toBeFocused();
});

test("arrow keys work the Eval Console switch", async ({ page }) => {
  await page.goto(ragPage.path);
  await hydrate(page);
  const evalConsole = page.getByTestId("eval-console");
  await evalConsole.getByRole("radio", { name: "ON" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(evalConsole.getByRole("radio", { name: "OFF" })).toBeChecked();
});
