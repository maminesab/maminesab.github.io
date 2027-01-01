"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Lets content rise into place when it scrolls into view. The page is delivered with the content visible;
 * only content below the screen gets hidden, and never with reduced motion or without JavaScript.
 * Uses CSS, because a motion library would add weight to every page load.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      const below = !entry.isIntersecting && entry.boundingClientRect.top > 0;
      setHidden(below);
      if (!below) observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={hidden ? "translate-y-6 opacity-0" : "transition-[opacity,translate] duration-500 ease-out"}
    >
      {children}
    </div>
  );
}
