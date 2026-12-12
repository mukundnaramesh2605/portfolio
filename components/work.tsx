import { projects } from "@/content/projects";
import { EvalConsole } from "./eval-console";
import { ProjectLinks } from "./project-links";

export function Work() {
  const { rag, repoPolisher } = projects;
  return (
    <>
      <article aria-labelledby="rag-title">
        <h3
          id="rag-title"
          className="max-w-[14ch] font-display text-5xl leading-[0.95] font-semibold tracking-tight lg:text-8xl"
        >
          {rag.title} <span className="text-soft">({rag.kind})</span>
        </h3>
        <div className="grid-12 mt-8 lg:mt-14">
          <div className="col-span-4 lg:col-span-5 lg:pr-12">
            <p className="text-xl leading-snug font-medium text-pretty lg:text-2xl">{rag.result}</p>
            <p className="mt-5">{rag.summary}</p>
            <p className="label mt-5 text-soft">{rag.stack.join(", ")}</p>
            <div className="mt-8">
              <ProjectLinks project={rag} lead />
            </div>
          </div>
          <div className="col-span-4 mt-10 lg:col-span-7 lg:mt-0">
            <EvalConsole />
          </div>
        </div>
      </article>

      <article aria-labelledby="polisher-title" className="grid-12 mt-20 lg:mt-28">
        <div className="col-span-4 border-t border-rule pt-5 lg:col-span-7 lg:col-start-6">
          <p className="label text-soft uppercase">Also built / agents</p>
          <h3 id="polisher-title" className="mt-3 font-display text-4xl leading-none font-semibold">
            {repoPolisher.title}
          </h3>
          <p className="mt-4 max-w-[62ch]">{repoPolisher.summary}</p>
          <p className="label mt-4 text-soft">{repoPolisher.stack.join(", ")}</p>
          <div className="mt-4">
            <ProjectLinks project={repoPolisher} />
          </div>
        </div>
      </article>
    </>
  );
}
