"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "./use-in-view";

type Variant = "fade" | "slide";

const variants: Record<
  Variant,
  { hidden: string; transition: string; offset: number; baseDelay: number }
> = {
  // "Fade In On Scroll": 20px rise, 1.2s ease after a 300ms pause.
  fade: {
    hidden: "translate3d(0, 20px, 0)",
    transition: "1200ms ease",
    offset: 0,
    baseDelay: 300,
  },
  // Webflow "Slide in bottom" preset: 100px rise, 1s outQuart.
  slide: {
    hidden: "translate3d(0, 100px, 0)",
    transition: "1000ms cubic-bezier(0.165, 0.84, 0.44, 1)",
    offset: 0.1,
    baseDelay: 0,
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  /** Extra delay in ms, added to the variant's own delay. */
  delay?: number;
};

export function Reveal({
  children,
  className,
  variant = "fade",
  delay = 0,
}: RevealProps) {
  const v = variants[variant];
  const [ref, inView] = useInView<HTMLDivElement>(v.offset);
  const totalDelay = v.baseDelay + delay;

  const style: CSSProperties = inView
    ? {
        opacity: 1,
        transform: "translate3d(0, 0, 0)",
        transition: `opacity ${v.transition} ${totalDelay}ms, transform ${v.transition} ${totalDelay}ms`,
      }
    : { opacity: 0, transform: v.hidden };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
