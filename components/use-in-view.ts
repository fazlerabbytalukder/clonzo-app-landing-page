"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Becomes true once the element has scrolled `offset` (fraction of the viewport
 * height) into view, then stays true. Mirrors Webflow's "scroll into view" trigger.
 */
export function useInView<T extends Element>(offset = 0) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: `0px 0px -${Math.round(offset * 100)}% 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [offset, inView]);

  return [ref, inView] as const;
}
