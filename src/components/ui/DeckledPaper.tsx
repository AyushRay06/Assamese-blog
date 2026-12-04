"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface DeckledPaperProps {
  children: React.ReactNode;
  tone?: "cream" | "forest" | "white";
  pinned?: boolean;
  scraps?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * A paper-cutout sheet with organic 4-sided deckled/torn edges,
 * optional tilted backing scraps, and an optional top-center pushpin.
 */
export function DeckledPaper({
  children,
  tone = "cream",
  pinned = false,
  scraps = false,
  className,
  contentClassName,
}: DeckledPaperProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `deckle-${uid}`;

  const toneClasses =
    tone === "forest"
      ? "bg-[#1b365d] text-[#f7f5ee]"
      : tone === "white"
        ? "bg-card text-foreground"
        : "bg-[var(--paper-cream)] text-foreground";

  return (
    <div
      className={cn("relative", className)}
      style={{
        filter: "drop-shadow(0 12px 24px var(--paper-shadow)) drop-shadow(0 2px 6px var(--paper-shadow))",
      }}
    >
      {/* Hidden SVG clipPath defining organic 4-sided torn paper edges */}
      <svg className="absolute h-0 w-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.006,0.012
                L 0.04,0.004 0.09,0.014 0.14,0.005 0.19,0.013 0.25,0.003 0.31,0.012 0.37,0.005 0.43,0.014 0.49,0.004 0.55,0.012 0.61,0.003 0.67,0.013 0.73,0.005 0.79,0.012 0.85,0.004 0.91,0.013 0.96,0.005 0.994,0.011
                L 0.997,0.09 0.992,0.18 0.998,0.28 0.993,0.39 0.998,0.51 0.992,0.62 0.997,0.74 0.993,0.86 0.996,0.988
                L 0.95,0.995 0.89,0.986 0.83,0.996 0.77,0.987 0.71,0.995 0.65,0.986 0.59,0.996 0.53,0.988 0.47,0.997 0.41,0.987 0.35,0.995 0.29,0.986 0.23,0.996 0.17,0.988 0.11,0.995 0.05,0.987 0.005,0.992
                L 0.002,0.88 0.007,0.77 0.002,0.65 0.007,0.53 0.002,0.41 0.008,0.29 0.002,0.17 0.006,0.07
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* Optional tilted paper scraps peeking behind */}
      {scraps && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 -rotate-[1.1deg] bg-[var(--paper-cream)] opacity-85 border border-border/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rotate-[0.9deg] bg-[var(--paper-b)] opacity-75 border border-border/40"
          />
        </>
      )}

      {/* Optional top-center 3D forest pushpin */}
      {pinned && (
        <span
          aria-hidden="true"
          className="paper-pin absolute left-1/2 -top-1.5 z-20 -translate-x-1/2"
        />
      )}

      {/* Main deckled sheet */}
      <div
        className={cn("relative", toneClasses, contentClassName)}
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>
    </div>
  );
}

export default DeckledPaper;
