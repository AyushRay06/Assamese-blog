"use client";

import * as React from "react";
import Image from "next/image";
import { HeroBlogMarquee, type MarqueePost } from "./HeroBlogMarquee";
import { HeroVisitorBadge } from "./HeroVisitorBadge";

interface HeroSectionProps {
  posts?: MarqueePost[];
  visitorCount?: number;
}

export function HeroSection({ posts, visitorCount }: HeroSectionProps) {
  return (
    <section className="relative pt-4 pb-8 sm:pt-6 sm:pb-12 lg:pt-6 lg:pb-14">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center lg:items-end gap-8 lg:grid-cols-12 lg:gap-6">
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

          {/* Column: Larger Torn-Paper Cutout Portrait overlapping the marquee & leveled at bottom */}
          <div className="relative z-20 lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end lg:-ml-14 xl:-ml-16 lg:translate-y-2 xl:translate-y-3 pointer-events-none">
            <div className="relative aspect-square w-72 sm:w-[390px] lg:w-[480px] xl:w-[515px] shrink-0 transition-transform duration-300">
              <Image
                src="/images/surajit-borkotokey-cutout.png"
                alt="Prof. Surajit Borkotokey - Professor of Mathematics, Dibrugarh University"
                fill
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 390px, 515px"
                className="object-contain object-bottom drop-shadow-[0_16px_26px_rgba(20,32,26,0.18)] drop-shadow-[0_4px_10px_rgba(20,32,26,0.12)]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
