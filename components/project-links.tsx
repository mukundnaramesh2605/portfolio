import Link from "next/link";
import type { Project } from "@/content/projects";

type Props = {
  project: Project;
  /** Makes the first link the solid button. */
  lead?: boolean;
  /** On the case study itself, the live demo leads and the case study link is dropped. */
  onCaseStudy?: boolean;
};

const line = "inline-link inline-flex min-h-11 items-center";

export function ProjectLinks({ project, lead = false, onCaseStudy = false }: Props) {
  const about = <span className="sr-only"> for {project.title}</span>;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-6">
      {!onCaseStudy && (
        <Link href={`/work/${project.slug}`} className={lead ? "button-solid" : line}>
          Read the case study{about}
        </Link>
      )}
      <a href={project.liveUrl} className={onCaseStudy ? "button-solid" : line}>
        Live demo{about}
      </a>
      <a href={project.githubUrl} className={onCaseStudy ? "button-line" : line}>
        GitHub{about}
      </a>
    </div>
  );
}
