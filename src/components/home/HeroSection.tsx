"use client";

import * as React from "react";
import { HeroBlogMarquee, type MarqueePost } from "./HeroBlogMarquee";
import { HeroVisitorBadge } from "./HeroVisitorBadge";

interface HeroSectionProps {
  posts?: MarqueePost[];
  visitorCount?: number;
}

export function HeroSection({ posts, visitorCount }: HeroSectionProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `hero-torn-circle-${uid}`;

  // Deterministic hand-torn circular paper rim (outer cream backing + inner photo circle)
  const { outerCirclePath, innerCirclePath } = React.useMemo(() => {
    const ptsOuter: string[] = [];
    const ptsInner: string[] = [];
    const n = 72;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const noise =
        Math.sin(a * 7 + 0.4) * 1.3 +
        Math.cos(a * 13 - 0.8) * 0.9 +
        Math.sin(a * 23 + 1.7) * 0.5;
      const rOut = 47.2 + noise;
      const rIn = 44.2 + noise * 0.65;
      const xOut = (50 + Math.cos(a) * rOut).toFixed(2);
      const yOut = (50 + Math.sin(a) * rOut).toFixed(2);
      const xIn = (50 + Math.cos(a) * rIn).toFixed(2);
      const yIn = (50 + Math.sin(a) * rIn).toFixed(2);
      ptsOuter.push(`${i === 0 ? "M" : "L"}${xOut},${yOut}`);
      ptsInner.push(`${i === 0 ? "M" : "L"}${xIn},${yIn}`);
    }
    return {
      outerCirclePath: ptsOuter.join(" ") + " Z",
      innerCirclePath: ptsInner.join(" ") + " Z",
    };
  }, []);

  return (
    <section className="relative pt-4 pb-8 sm:pt-6 sm:pb-12 lg:pt-6 lg:pb-14">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center lg:items-end gap-8 lg:grid-cols-12 lg:gap-2">
          {/* Column: Academic Persona & Bio */}
          <div className="relative z-10 space-y-4 sm:space-y-5 lg:col-span-7 order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
            <div className="space-y-2.5 sm:space-y-3 w-full">
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-medium tracking-tight text-foreground leading-[1.12]">
                Prof.{" "}
                <span className="italic text-[#1b365d]">
                  Surajit Borkotokey
                </span>
              </h1>

              {/* Academic Credentials & Bio */}
              <div className="space-y-1.5 text-center lg:text-left text-sm sm:text-[15px] leading-snug">
                <p className="font-semibold text-foreground text-base sm:text-lg">
                  Professor of Mathematics
                </p>
                <p className="font-medium text-foreground/85">
                  Dean Student Affairs &bull; Director, Office of International Affairs
                </p>
                <p className="text-muted-foreground">
                  Former Senior Visiting Research Fellow at CIAS, Corvinus University, Budapest
                </p>
                <p className="text-muted-foreground">
                  Former Indo-US Fellow at Louisiana State University, USA
                </p>
              </div>
            </div>

            {/* Clean inline metadata line (no tag boxes) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs font-mono text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1b365d] shrink-0" />
                <span>Dibrugarh University, Assam, India</span>
              </span>
              <span aria-hidden="true" className="text-border">&bull;</span>
              <HeroVisitorBadge initialCount={visitorCount} />
            </div>

            {/* Larger Blogs Marquee placed directly under the metadata line */}
            <HeroBlogMarquee posts={posts} className="w-full" />
          </div>

          {/* Column: Circular Torn-Paper Cutout Portrait (with original background) */}
          <div className="relative z-20 lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              className="relative aspect-square w-72 sm:w-[360px] lg:w-[410px] xl:w-[440px] shrink-0 transition-transform duration-300 hover:scale-[1.015]"
              style={{
                filter:
                  "drop-shadow(0 14px 24px rgba(18, 28, 45, 0.14)) drop-shadow(0 3px 8px rgba(18, 28, 45, 0.08))",
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Prof. Surajit Borkotokey - Professor of Mathematics, Dibrugarh University"
              >
                <defs>
                  <clipPath id={clipId}>
                    <path d={innerCirclePath} />
                  </clipPath>
                </defs>

                {/* Hand-torn circular paper backing matching the marquee sheet */}
                <path
                  d={outerCirclePath}
                  fill="var(--paper-cream)"
                  stroke="var(--border)"
                  strokeWidth="0.35"
                />

                {/* Original portrait with its initial background clipped inside torn circle */}
                <image
                  href="/images/surajit-borkotokey-hero.jpg"
                  x="4"
                  y="4"
                  width="92"
                  height="92"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#${clipId})`}
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
