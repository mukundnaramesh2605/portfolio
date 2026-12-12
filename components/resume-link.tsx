import { site } from "@/content/site";

/** Shows a visible TODO until the resume file is added. See content/site.ts. */
export function ResumeLink({ className }: { className: string }) {
  if (!site.resume) {
    return (
      <span className="label inline-flex min-h-12 items-center border border-dashed border-warn bg-paper px-4 text-warn">
        TODO: resume PDF
      </span>
    );
  }
  return (
    <a href={site.resume} download className={className}>
      Download resume
    </a>
  );
}
