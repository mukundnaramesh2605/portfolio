import { principles } from "@/content/site";

export function Principles() {
  return (
    <ol className="border-b border-rule">
      {principles.map((principle, index) => (
        <li key={principle.title} className="border-rule not-first:border-t">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-baseline gap-4 py-5 lg:gap-8 [&::-webkit-details-marker]:hidden">
              <span className="label text-soft" aria-hidden="true">
                {index + 1}
              </span>
              <span className="flex-1 font-display text-3xl leading-tight font-semibold decoration-gold decoration-2 underline-offset-4 group-hover:underline lg:text-4xl">
                {principle.title}
              </span>
              <span className="font-mono text-xl text-link" aria-hidden="true">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">-</span>
              </span>
            </summary>
            <p className="max-w-[64ch] pt-3 pr-6 pb-8 pl-6 lg:pl-10">{principle.detail}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}
