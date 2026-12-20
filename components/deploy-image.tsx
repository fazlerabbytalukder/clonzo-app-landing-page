"use client";

import { Phone } from "./ui";
import { useInView } from "./use-in-view";

/**
 * Soft brand-gradient panel with an app screen that flips in from the side
 * once the panel is 38% into the viewport.
 */
export function ShowcasePanel({
  src,
  alt,
  tone = "violet",
}: {
  src: string;
  alt: string;
  tone?: "violet" | "sky";
}) {
  const [ref, inView] = useInView<HTMLDivElement>(0.38);
  const glow =
    tone === "violet"
      ? "bg-[radial-gradient(50%_50%_at_30%_30%,#8b7cf8_0%,#8b7cf800_100%),radial-gradient(50%_50%_at_75%_70%,#c4b5fd_0%,#c4b5fd00_100%),linear-gradient(135deg,#ece9ff,#dcd6ff)]"
      : "bg-[radial-gradient(50%_50%_at_70%_30%,#7dd3fc_0%,#7dd3fc00_100%),radial-gradient(50%_50%_at_25%_75%,#8b7cf8_0%,#8b7cf800_100%),linear-gradient(135deg,#e8f4ff,#e4e0ff)]";

  return (
    <div
      ref={ref}
      className="relative flex h-full min-h-[600px] w-full items-center justify-center overflow-hidden rounded-sheet py-12 max-md:min-h-[520px] max-sm:min-h-0 max-sm:py-10"
    >
      <div
        style={{
          transform: inView ? "rotate(0deg) scale(1.4)" : "rotate(50deg) scale(1.4)",
          transition: "transform 1200ms ease 100ms",
        }}
        className={`absolute inset-0 blur-[30px] ${glow}`}
      />
      <div className="relative w-full perspective-[1500px]">
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translate3d(0, 0, 0) rotateY(0deg)"
              : "translate3d(80%, 0, 0) rotateY(-120deg)",
            transition: "transform 900ms ease, opacity 900ms ease",
          }}
          className="relative z-[1] mx-auto w-[270px] max-sm:w-[220px]"
        >
          <Phone src={src} alt={alt} />
        </div>
      </div>
    </div>
  );
}
