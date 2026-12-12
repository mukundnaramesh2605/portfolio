import { heroStats } from "@/content/projects";
import { sections, site } from "@/content/site";
import { ResumeLink } from "./resume-link";
import { SplitFlap } from "./split-flap";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-20 lg:pt-20 lg:pb-28">
      <div className="grid-12">
        <p className="label col-span-4 lg:col-span-3 lg:pt-3">{site.role}</p>
        <div className="col-span-4 mt-6 lg:col-span-9 lg:mt-0">
          <h1
            id="hero-title"
            className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-semibold tracking-tight text-balance"
          >
            {site.idea}
          </h1>
          <p className="mt-6 max-w-[58ch] text-lg lg:mt-10 lg:text-xl">{site.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-6">
            <a href={`#${sections.work.id}`} className="button-solid">
              View work
            </a>
            <ResumeLink className="button-line" />
            <a href={site.github} className="inline-link inline-flex min-h-11 items-center">
              GitHub
            </a>
            <a href={site.linkedin} className="inline-link inline-flex min-h-11 items-center">
              LinkedIn
            </a>
          </div>
          <p className="label mt-8 text-soft">{site.status.join(" · ")}</p>
        </div>
      </div>

      <dl aria-label="Results from the RAG project" className="mt-14 border-y border-rule bg-paper lg:mt-20 lg:grid lg:grid-cols-12">
        {heroStats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-4 border-rule py-4 not-first:border-t lg:col-span-4 lg:flex-col-reverse lg:justify-end lg:gap-3 lg:py-7 lg:not-first:border-t-0 lg:not-first:border-l lg:not-first:pl-6"
          >
            <dt className="label text-soft">{stat.label}</dt>
            <dd className="order-first font-mono text-3xl whitespace-nowrap lg:order-none lg:text-5xl"><SplitFlap value={stat.value} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
