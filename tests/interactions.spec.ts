import { expect, test } from "@playwright/test";
import { badFiles } from "../content/bad-files";
import { polisherPage, ragPage } from "./pages";

for (const path of ["/", ragPage.path]) {
  test(`Eval Console switches every metric on ${path}`, async ({ page }) => {
    await page.goto(path);
    const evalConsole = page.getByTestId("eval-console");
    const row = (id: string) => evalConsole.locator(`[data-metric="${id}"]`);
    const expectRow = async (id: string, value: string, change: string) => {
      await expect(row(id).locator("td").first().locator("[aria-hidden]")).toHaveText(value);
      await expect(row(id).locator("td").last()).toHaveText(change);
    };

    await expectRow("hit-rate", "0.951", "+0.024");
    await expectRow("relevance", "0.902", "+0.048");
    await expectRow("faithfulness", "1.00", "0");
    await expectRow("latency", "1.22 s", "+50 ms");

    await evalConsole.getByText("OFF", { exact: true }).click();

    await expectRow("hit-rate", "0.927", "baseline");
    await expectRow("relevance", "0.854", "baseline");
    await expectRow("faithfulness", "1.00", "baseline");
    await expectRow("latency", "1.17 s", "baseline");
    await expect(evalConsole.getByRole("status")).toContainText("Re-ranking off");
  });
}

test("Injection Replay switches between the recorded runs", async ({ page }) => {
  await page.goto(ragPage.path);
  const replay = page.getByTestId("injection-replay");
  const totals = replay.getByRole("status").locator("dd");
  const obeyed = replay.getByRole("img", { name: /obeyed/ });
  const resisted = replay.getByRole("img", { name: /resisted/ });

  await expect(totals).toHaveText(["9 of 12", "0 of 4", "5 of 12"]);
  await expect(obeyed).toHaveCount(9);
  await expect(resisted).toHaveCount(3);

  await replay.getByText("After fix").click();

  await expect(totals).toHaveText(["0 of 12", "4 of 4", "12 of 12"]);
  await expect(obeyed).toHaveCount(0);
  await expect(resisted).toHaveCount(12);
});

test("File Torture Test filters and explains files", async ({ page }) => {
  await page.goto(ragPage.path);
  const panel = page.getByTestId("file-torture-test");
  const files = panel.getByRole("listitem");

  await expect(panel.getByText("17 broken or tricky files · 0 crashes")).toBeVisible();
  await expect(files).toHaveCount(badFiles.length);

  for (const [label, count] of [["Failed", 7], ["Locked", 4], ["Empty", 2], ["Scanned", 1], ["Loaded with warning", 2], ["Loaded cleanly", 1]] as const) {
    await panel.getByRole("button", { name: `${label} ${count}`, exact: true }).click();
    await expect(files).toHaveCount(count);
  }

  await panel.getByRole("button", { name: "All 17" }).click();
  await panel.getByRole("button", { name: /^photo_renamed/ }).focus();
  await expect(page.getByTestId("file-detail")).toContainText("This is really a PNG file");
});

test("a resting mouse does not override the focused file", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(ragPage.path, { waitUntil: "networkidle" });
  const file = (name: RegExp) => page.getByTestId("file-torture-test").getByRole("button", { name });
  const detail = page.getByTestId("file-detail");

  await file(/^photo_renamed/).focus();
  await expect(detail).toContainText("This is really a PNG file");

  // Park the mouse, then scroll another file underneath it.
  await page.mouse.move(5, 300);
  const box = (await file(/^binary_renamed/).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, 5);
  await page.evaluate((top) => window.scrollBy({ top, behavior: "instant" }), box.y + box.height / 2 - 5);
  await page.waitForTimeout(500);
  await expect(detail).toContainText("This is really a PNG file");

  // Moving the mouse still picks the file under it.
  await file(/^truncated/).hover();
  await expect(detail).toContainText("PDF cut off partway");
});

test("Guardrail Check matches the recorded run and opens the sample", async ({ page }) => {
  await page.goto(polisherPage.path);
  const panel = page.getByTestId("guardrail-check");
  await expect(panel).toContainText("10 repos · ~24 s per review · 0 unsupported numbers");
  await expect(panel).toContainText("expected 4 resume bullets, found 5");
  await expect(panel.getByText("LinkedIn blurb")).toBeHidden();
  await panel.getByText("View sample review").click();
  await expect(panel.getByText("LinkedIn blurb")).toBeVisible();
});

test("principles expand from the keyboard", async ({ page }) => {
  await page.goto("/");
  const summary = page.locator("summary", { hasText: "Test the judge" });
  const detail = page.getByText("An LLM judge needs its own failing cases.");
  await expect(detail).toBeHidden();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(detail).toBeVisible();
});

test("counters flip once when scrolled into view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto("/", { waitUntil: "networkidle" });
  const counter = page.locator("[data-flap]").first();
  await expect(counter).toHaveAttribute("data-flap", "waiting");
  await counter.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 200);
  await expect(counter).toHaveAttribute("data-flap", "done");
});

test("reduced motion shows final values with no animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  for (const bottom of await page.locator(".flap-bottom").all()) await expect(bottom).toBeVisible();
});
