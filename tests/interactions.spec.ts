import { expect, test } from "@playwright/test";
import { badFiles } from "../src/data/bad-files";
import { hydrate } from "./hydrate";
import { polisherPage, ragPage } from "./pages";

test("Eval Console switches every metric", async ({ page }) => {
  await page.goto(ragPage.path);
  await hydrate(page);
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

test("Injection Replay switches between the recorded runs", async ({ page }) => {
  await page.goto(ragPage.path);
  await hydrate(page);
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
  await hydrate(page);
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
  await hydrate(page);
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

test("Trace Explorer filters passes and failures and shows the evidence", async ({ page }) => {
  await page.goto(ragPage.path);
  await hydrate(page);
  const explorer = page.getByTestId("trace-explorer");
  const questions = explorer.getByRole("list", { name: "Questions" }).getByRole("button");
  const detail = page.getByTestId("trace-detail");
  await expect(questions).toHaveCount(41);

  await explorer.getByRole("button", { name: "Failed 4" }).click();
  await expect(questions).toHaveCount(4);
  await questions.filter({ hasText: "current firmware version" }).click();
  await expect(detail).toContainText("Source not retrieved");
  await expect(detail).toContainText("The chunk with the answer is not in the list.");

  await explorer.getByText("Off", { exact: true }).click();
  await expect(explorer.getByRole("button", { name: "Failed 6" })).toHaveAttribute("aria-pressed", "true");
  await questions.filter({ hasText: "How long is the free trial?" }).click();
  await expect(detail).toContainText("Re-ranking onanswered");

  await explorer.getByRole("button", { name: "Answered 35" }).click();
  await expect(questions).toHaveCount(35);
});

test("search opens from the keyboard and finds case studies and notes", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search this site" });
  await expect(dialog.getByRole("searchbox")).toBeFocused();
  await expect(dialog.getByRole("link", { name: "Repo Polisher" })).toBeVisible();

  await page.keyboard.type("firmware");
  await expect(dialog.getByRole("link").first()).toContainText(/firmware/i);
  await page.keyboard.press("ArrowDown");
  await expect(dialog.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/rag-assistant/);
});

test("search says when nothing matches, and Escape returns focus", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Search/ }).click();
  await page.getByRole("searchbox").fill("zzqxv");
  await expect(page.getByText("Nothing found for")).toBeVisible();
  await page.getByRole("searchbox").fill("");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("button", { name: /^Search/ })).toBeFocused();
});

test("project filter shows one type at a time", async ({ page }) => {
  await page.goto("/projects");
  await page.getByText("Agents", { exact: true }).first().click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article")).toContainText("Repo Polisher");
});

test("smaller projects show a result, a limit, and their links", async ({ page }) => {
  for (const path of ["/", "/projects"]) {
    await page.goto(path);
    const items = page.locator("[data-more-projects] > ul > li");
    await expect(items).toHaveCount(4);
    for (const item of await items.all()) {
      await expect(item.getByText("Result", { exact: true })).toBeVisible();
      await expect(item.getByText("Limit", { exact: true })).toBeVisible();
      await expect(item.getByRole("link", { name: /^GitHub/ })).toHaveCount(1);
    }
    // The first one runs locally only, so it has no demo link.
    await expect(items.first()).toContainText("Vectorless RAG AI System");
    await expect(items.first().getByRole("link", { name: /^Live demo/ })).toHaveCount(0);
    await expect(items.nth(1).getByRole("link", { name: /^Live demo/ })).toHaveCount(1);
  }
});

test("BibTeX copies to the clipboard", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/writing/test-the-judge");
  await page.getByRole("button", { name: "Copy BibTeX" }).click();
  await expect(page.getByText("Copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("@misc{ramesh2026test,");
});

test("proof stats flip once when scrolled into view", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const stat = page.locator("[data-flap]").first();
  await expect(stat).toHaveAttribute("data-flap", "");
  await stat.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 200);
  await expect(stat).toHaveAttribute("data-flap", "done");
});

test("reduced motion shows final values with no animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("[data-flap]").last().scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  for (const bottom of await page.locator(".flap-bottom").all()) await expect(bottom).toBeVisible();
});
