import type { ReactNode } from "react";

/** A visible gap in the content. Search for "TODO" to list what is still open. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <div className="label mt-6 max-w-[80ch] border border-dashed border-warn bg-paper p-4 text-warn">TODO: {children}</div>
  );
}
