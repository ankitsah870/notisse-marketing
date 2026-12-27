"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Eases its content in when it scrolls into view (styles: .reveal-* in globals.css).
 * Content is only hidden after JS runs and only if it starts below the fold, so it
 * never disappears without JavaScript and never flashes what's already on screen.
 */
export function Reveal({ children, inset = "6%" }: { children: ReactNode; inset?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // An observer reports the box without a layout read, so many Reveals on one page never force reflow.
    let reveal: IntersectionObserver | undefined;
    const probe = new IntersectionObserver(
      ([first]) => {
        probe.disconnect();
        const { top } = first.boundingClientRect;
        if (first.isIntersecting || top < (first.rootBounds?.height ?? 0) * 0.9) return;

        el.classList.add("reveal-armed");
        reveal = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            el.classList.add("reveal-in");
            reveal?.disconnect();
          },
          // inset: how far up from the bottom edge the content must rise before it reveals (a list lower in a tall section waits for more).
          { rootMargin: `0px 0px -${inset} 0px` },
        );
        reveal.observe(el);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    probe.observe(el);
    return () => {
      probe.disconnect();
      reveal?.disconnect();
    };
  }, [inset]);

  return <div ref={ref}>{children}</div>;
}
