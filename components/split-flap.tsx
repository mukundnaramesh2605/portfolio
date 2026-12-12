"use client";

import type { CSSProperties } from "react";
import { useReveal } from "./use-reveal";

/** Flip-clock counter for key metrics only: at most 4 to 6 on the whole site. */
export function SplitFlap({ value }: { value: string }) {
  const ref = useReveal<HTMLSpanElement>("flap");

  return (
    <span ref={ref} className="inline-block whitespace-nowrap">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex items-center leading-none">
        {[...value].map((char, index) =>
          /\d/.test(char) ? (
            <span key={index} className="flap" style={{ "--flap-delay": `${200 + index * 60}ms` } as CSSProperties}>
              <span className="flap-top">{char}</span>
              <span className="flap-bottom">{char}</span>
              <span className="flap-cover" />
            </span>
          ) : (
            <span key={index} className="mr-[0.06em] w-[0.4em] text-center leading-[1.24]">
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
