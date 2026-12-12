"use client";

import { useEffect, useRef } from "react";

/**
 * Marks an element `data-{name}="waiting"` if it starts below the screen, then "done"
 * the first time it scrolls into view. Content is never hidden before JavaScript runs.
 */
export function useReveal<T extends HTMLElement>(name: "flap" | "settle") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || element.dataset[name]) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset[name] = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset[name] = "done";
        observer.disconnect();
      },
      // The tall top margin also reveals anything jumped past, such as after a menu link.
      { rootMargin: "100000px 0px -8% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset[name];
    };
  }, [name]);

  return ref;
}
