import { expect, test } from "@playwright/test";
import { projects } from "../content/projects";
import { site } from "../content/site";
import { pages, polisherPage, ragPage } from "./pages";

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

test("home links to every profile, demo and repo", async ({ page }) => {
  await page.goto("/");
  const urls = [
    site.linkedin,
    site.github,
    site.pipeline,
    `mailto:${site.email}`,
    ...Object.values(projects).flatMap((project) => [project.liveUrl, project.githubUrl]),
  ];
  for (const url of urls) {
    await expect(page.locator(`a[href="${url}"]`).first(), url).toBeVisible();
  }
});

for (const [target, project] of [
  [ragPage, projects.rag],
  [polisherPage, projects.repoPolisher],
] as const) {
  test(`${target.name} has demo and GitHub links at the top and bottom`, async ({ page }) => {
    await page.goto(target.path);
    await expect(page.locator(`a[href="${project.liveUrl}"]`)).toHaveCount(2);
    await expect(page.locator(`a[href="${project.githubUrl}"]`)).toHaveCount(2);
  });
}

test("home opens both case studies", async ({ page }) => {
  for (const project of Object.values(projects)) {
    await page.goto("/");
    await page.getByRole("link", { name: `Read the case study for ${project.title}` }).click();
    await expect(page).toHaveURL(`/work/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
  }
});

test("resume downloads as a PDF", async ({ page, request }) => {
  test.skip(!site.resume, "TODO: resume PDF not added yet. Set site.resume in content/site.ts.");
  await page.goto("/");
  const href = await page.getByRole("link", { name: "Download resume" }).first().getAttribute("href");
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
});

test("sharing and search files work", async ({ page, request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const { path } of pages.slice(1)) expect(sitemap).toContain(path);

  await page.goto("/");
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person).toMatchObject({ "@type": "Person", name: site.name, jobTitle: site.role });

  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const response = await request.get(new URL(image!).pathname);
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
