import { inflateSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import { site } from "../src/data/profile";
import { pages, projectLinks } from "./pages";

for (const { name, path } of pages) {
  test(`${name} loads without errors or sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

    const response = await page.goto(path, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(errors).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });
}

test("the 10-second scan fits on the first screen", async ({ page }) => {
  await page.goto("/");
  for (const item of [
    page.getByRole("heading", { level: 1, name: site.name }),
    page.getByText(site.specialty),
    page.getByText(site.proof),
    page.getByRole("link", { name: "View case studies" }),
    ...(site.resume ? [page.getByRole("link", { name: "Resume PDF" }).first()] : []),
    page.locator("main").getByRole("link", { name: "GitHub", exact: true }).first(),
    page.locator("main").getByRole("link", { name: "LinkedIn" }).first(),
  ]) {
    await expect(item).toBeInViewport({ ratio: 1 });
  }
});

test("homepage sections keep the order in SPEC.md", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main > section")).toHaveCount(7);
  await expect(page.locator("main > section h2")).toHaveText([
    "Core stack", "Case studies", "I build like QA, and test like QA", "Engineering notes", "Experience", "Hiring for this kind of work?",
  ]);
});

test("every internal link and anchor works", async ({ page, request }) => {
  const seen = new Map<string, Set<string>>();
  for (const { path } of pages) {
    await page.goto(path);
    const links = await page.locator("a[href]").evaluateAll((all) => all.map((link) => (link as HTMLAnchorElement).href));
    for (const link of links) {
      const url = new URL(link);
      if (url.origin !== new URL(page.url()).origin) continue;
      seen.set(url.pathname, (seen.get(url.pathname) ?? new Set()).add(url.hash.slice(1)));
    }
  }
  expect(seen.size).toBeGreaterThan(8);
  for (const [path, hashes] of seen) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    for (const hash of hashes) if (hash) expect(html, `${path}#${hash}`).toContain(`id="${hash}"`);
  }
});

test("home links to every profile, demo and repo", async ({ page }) => {
  await page.goto("/");
  const urls = [site.linkedin, site.github, site.pipeline, `mailto:${site.email}`, ...projectLinks.flatMap((p) => [p.demo, p.repo])];
  for (const url of urls) await expect(page.locator(`a[href="${url}"]`).first(), url).toBeVisible();
});

for (const project of projectLinks) {
  test(`home opens the ${project.title} case study, with its seven sections and links`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: `Case study for ${project.title}` }).click();
    await expect(page).toHaveURL(project.page.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.locator(".prose > h2")).toHaveText([
      "The problem", "Architecture", "Evaluation", "Decisions and tradeoffs", "Cost and latency", "Where it fails", "Reproduce it",
    ]);
    await expect(page.locator(`header a[href="${project.demo}"]`)).toBeVisible();
    await expect(page.locator(`footer a[href="${project.repo}"]`)).toBeVisible();
  });
}

test("resume downloads as a PDF", async ({ page, request }) => {
  test.skip(!site.resume, "No resume is published. Set site.resume in src/data/profile.ts.");
  await page.goto("/");
  const href = await page.getByRole("link", { name: "Resume PDF" }).first().getAttribute("href");
  const response = await request.get(href!);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test("phone number is not published", async ({ request }) => {
  for (const { path } of pages) {
    const html = await (await request.get(path)).text();
    expect(html).not.toMatch(/\+91[\s-]?\d/);
    expect(html).not.toContain("tel:");
  }
  if (!site.resume) return;
  const pdf = (await (await request.get(site.resume)).body()).toString("latin1");
  const streams = [...pdf.matchAll(/stream\n([\s\S]*?)\nendstream/g)];
  const text = streams.map(([, data = ""]) => inflateSync(Buffer.from(data, "latin1")).toString("latin1")).join("\n");
  expect(text).toContain(site.email);
  expect(text).not.toMatch(/\+91|\d{10}/);
});

test("sharing and search files work", async ({ page, request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  for (const { path } of pages.slice(1)) expect(sitemap).toContain(path);

  const feed = await (await request.get("/rss.xml")).text();
  expect(feed).toContain("https://www.mukundanramesh.com/writing/test-the-judge");

  await page.goto("/");
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person).toMatchObject({ "@type": "Person", name: site.name, jobTitle: site.role });

  const images = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.mukundanramesh.com${path}`);
    images.add(new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!).pathname);
  }
  expect(images.size).toBe(5);
  for (const image of images) expect((await request.get(image)).headers()["content-type"]).toBe("image/png");
});

test("dark is the default and the theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Light mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
