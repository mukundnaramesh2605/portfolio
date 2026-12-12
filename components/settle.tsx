"use client";

import type { ReactNode } from "react";
import { useReveal } from "./use-reveal";

/** Fades and lifts its content into place once, as it scrolls into view. */
export function Settle({ children }: { children: ReactNode }) {
  return <div ref={useReveal<HTMLDivElement>("settle")}>{children}</div>;
}
