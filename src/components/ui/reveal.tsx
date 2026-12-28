"use client";

import { inView } from "motion";
import { animate } from "motion/mini";
import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = { children: ReactNode; className?: string };

/**
 * Fades content in as it scrolls into view. The server markup is fully visible: only
 * content still below the fold is hidden, after hydration, so a page without working
 * JavaScript or with reduced motion shows everything.
 */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.style.opacity = "0";
    const stopWatching = inView(
      element,
      () => {
        animate(
          element,
          { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
          { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
        );
      },
      { margin: "0px 0px -80px 0px" },
    );

    return () => {
      stopWatching();
      element.style.opacity = "";
    };
  }, []);

  return (
    <div ref={ref} data-reveal className={className}>
      {children}
    </div>
  );
}
