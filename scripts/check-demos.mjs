// Opens each live demo, wakes it if it is asleep, and fails if the app does not render.
import { chromium } from "@playwright/test";

const demos = [
  ["Personal AI Knowledge Assistant", "https://personal-ai-knowledge-assistant-using-rag.streamlit.app/"],
  ["Repo Polisher", "https://repo-polisher-mukundanramesh26.streamlit.app/"],
  ["RecycleVision", "https://recyclevision-garbage-image-classification-using-deep-learning.streamlit.app/"],
  ["Real Estate Investment Advisor", "https://real-estate-investment-advisor-26.streamlit.app/"],
  ["Brand Visibility Dashboard", "https://brandvisibilityintelligencedashboard-fbeqxeh4gzkjqddteoey2v.streamlit.app/"],
];

const channel = process.env.PLAYWRIGHT_CHANNEL;
const browser = await chromium.launch(channel ? { channel } : {});
let failed = false;

for (const [name, url] of demos) {
  const page = await browser.newPage();
  const started = Date.now();
  try {
    await page.goto(url, { timeout: 60_000 });
    const wake = page.getByRole("button", { name: /get this app back up/i });
    // The app itself renders inside a frame on Streamlit Community Cloud.
    const app = page.frameLocator('iframe[src*="/~/"]').locator('[data-testid="stApp"] h1').first();
    const first = await Promise.race([
      wake.waitFor({ timeout: 60_000 }).then(() => "asleep", () => "timeout"),
      app.waitFor({ timeout: 60_000 }).then(() => "awake", () => "timeout"),
    ]);
    if (first === "asleep") await wake.click();
    await app.waitFor({ timeout: 180_000 });
    console.log(`ok    ${name} (${first}, ready in ${Math.round((Date.now() - started) / 1000)} s)`);
  } catch (error) {
    failed = true;
    console.error(`FAIL  ${name}: ${error.message.split("\n")[0]}`);
  }
  await page.close();
}

await browser.close();
process.exit(failed ? 1 : 0);
