import type { ReactNode } from "react";
import { Settle } from "./settle";

type Props = { id: string; number: string; title: string; wide?: boolean; children: ReactNode };

/** A report-style section. The header sits in the left margin, or above the content when `wide`. */
export function ReportSection({ id, number, title, wide = false, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-ink">
      <div className="grid-12 pt-4 pb-24 lg:pb-36">
        <h2 id={`${id}-title`} className={`label col-span-4 uppercase ${wide ? "lg:col-span-12" : "lg:col-span-3"}`}>
          <span className="text-link">§ {number}</span> / {title}
        </h2>
        <div className={`col-span-4 mt-10 ${wide ? "lg:col-span-12 lg:mt-16" : "lg:col-span-9 lg:mt-0"}`}>
          <Settle>{children}</Settle>
        </div>
      </div>
    </section>
  );
}
