import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="label mx-auto flex w-[min(100%-2rem,80rem)] flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-soft lg:w-[min(100%-6rem,80rem)]">
        <p>
          {site.name}, {site.role}
        </p>
        <p>
          Built and tested like I test: Playwright · axe · Lighthouse CI.{" "}
          <a href={site.pipeline} className="inline-link inline-flex min-h-11 items-center">
            View the pipeline →
          </a>
        </p>
      </div>
    </footer>
  );
}
