import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import { ProjectLinks } from "../project-links";

type Props = { project: Project; next: Project; children: ReactNode };

export function CaseStudyLayout({ project, next, children }: Props) {
  return (
    <article>
      <header className="grid-12 pt-12 pb-16 lg:pt-24 lg:pb-24">
        <p className="label col-span-4 uppercase text-soft lg:col-span-3 lg:pt-2">Case study / {project.kind}</p>
        <div className="col-span-4 mt-6 lg:col-span-9 lg:mt-0">
          <h1 className="font-display text-5xl leading-[0.95] font-semibold tracking-tight text-balance lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg lg:mt-8 lg:text-xl">{project.summary}</p>
          <p className="label mt-5 max-w-[80ch] text-soft">{project.stack.join(", ")}</p>
          <div className="mt-6">
            <ProjectLinks project={project} onCaseStudy />
          </div>
        </div>
      </header>

      {children}

      <footer className="grid-12 border-t border-ink pt-6 pb-20">
        <p className="label col-span-4 uppercase lg:col-span-3">Try it</p>
        <div className="col-span-4 mt-4 lg:col-span-9 lg:mt-0">
          <ProjectLinks project={project} onCaseStudy />
          <p className="mt-10">
            <Link href={`/work/${next.slug}`} className="inline-link inline-flex min-h-11 items-center">
              Next case study: {next.title}
            </Link>
          </p>
        </div>
      </footer>
    </article>
  );
}
