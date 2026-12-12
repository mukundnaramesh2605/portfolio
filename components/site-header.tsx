import Link from "next/link";
import { sections, site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex w-[min(100%-2rem,80rem)] flex-wrap items-center justify-between gap-x-4 py-3 sm:gap-x-8 lg:w-[min(100%-6rem,80rem)]">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-xl min-[360px]:text-2xl font-semibold">
          {site.name}
        </Link>
        <nav aria-label="Main" className="order-last w-full sm:order-none sm:ml-auto sm:w-auto">
          <ul className="flex gap-x-6">
            {Object.values(sections).map((section) => (
              <li key={section.id}>
                <Link
                  href={`/#${section.id}`}
                  className="label inline-flex min-h-11 items-center decoration-gold decoration-2 underline-offset-8 hover:underline"
                >
                  {section.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
