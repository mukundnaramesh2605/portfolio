import { site } from "@/content/site";
import { ResumeLink } from "./resume-link";

export function Contact() {
  return (
    <>
      <p className="max-w-[52ch] text-lg lg:text-xl">{site.contactLine}</p>
      <p className="mt-8">
        <a
          href={`mailto:${site.email}`}
          className="font-display text-[clamp(1.5rem,5vw,3.75rem)] leading-tight font-semibold underline decoration-gold decoration-2 underline-offset-8 hover:decoration-4"
        >
          {site.email}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-6">
        <a href={site.linkedin} className="inline-link inline-flex min-h-11 items-center">
          LinkedIn
        </a>
        <a href={site.github} className="inline-link inline-flex min-h-11 items-center">
          GitHub
        </a>
        <ResumeLink className="button-line" />
      </div>
    </>
  );
}
