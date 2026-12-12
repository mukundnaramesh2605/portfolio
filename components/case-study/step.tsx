import type { ReactNode } from "react";
import { Settle } from "../settle";

/** One part of a case study: the heading in the left margin, the writing beside it. */
export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid-12 border-t border-ink pt-6 pb-20 lg:pb-28">
      <h2 className="col-span-4 font-display text-3xl leading-tight font-semibold lg:col-span-3 lg:pr-6">{title}</h2>
      <div className="col-span-4 mt-6 lg:col-span-9 lg:mt-1">
        <Settle>{children}</Settle>
      </div>
    </section>
  );
}
