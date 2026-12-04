"use client";

import * as React from "react";
import { Cabinet } from "@lucasmarkes/hairline/react";
import { Globe, Building2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DeckledPaper } from "@/components/ui/DeckledPaper";

interface Fellowship {
  institution: string;
  location: string;
  role: string;
  period?: string;
  active?: boolean;
}

const FELLOWSHIPS: Fellowship[] = [
  {
    institution: "Corvinus Institute for Advanced Studies (CIAS)",
    location: "Budapest, Hungary",
    role: "Senior Visiting Research Fellow",
    period: "2025 – Present",
    active: true,
  },
  {
    institution: "Queen's University Belfast",
    location: "Belfast, United Kingdom",
    role: "Visiting Research Fellow",
  },
  {
    institution: "Slovak University of Technology",
    location: "Bratislava, Slovakia",
    role: "Visiting Research Fellow",
  },
  {
    institution: "Beijing Institute of Technology",
    location: "Beijing, China",
    role: "Visiting Research Fellow",
  },
  {
    institution: "Louisiana State University",
    location: "Baton Rouge, USA",
    role: "Visiting Research Fellow",
  },
];

export function FellowshipsSection() {
  return (
    <section id="fellowships" className="relative py-16 sm:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 space-y-12 sm:space-y-14">
        {/* Top Split: Header on Left, Cabinet Figure on Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal direction="left" className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              Academic Engagements &bull; Global Appointments
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Fellowships &amp;{" "}
              <span className="italic text-[#1b365d]">Institutional Leadership</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              Senior Visiting Research Fellow at CIAS Budapest (2025–Present) alongside international visiting research appointments, university governance, and institutional leadership.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[250px] sm:max-w-[290px]">
              <div className="relative aspect-[5/4] w-full select-none cursor-pointer">
                <Cabinet
                  intensity={0.7}
                  play={true}
                  className="w-full h-full"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Split: Visiting Fellowships on Left, Administrative Leadership on Right */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: International Visiting Appointments */}
          <ScrollReveal delay={80} className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <Globe className="h-3.5 w-3.5 text-[#1b365d]" />
              <span>Visiting Research Fellowships</span>
            </div>

            <div className="relative rounded-2xl border border-border/75 bg-[var(--paper-cream)] p-5 sm:p-7 paper-cutout-sm">
              <span
                aria-hidden="true"
                className="paper-pin absolute left-1/2 -top-1 z-10 -translate-x-1/2"
              />
              <div className="divide-y divide-dashed divide-border/80">
                {FELLOWSHIPS.map((f, i) => (
                  <div
                    key={i}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {f.active && (
                          <span className="h-2 w-2 rounded-full bg-[#1b365d] shrink-0" />
                        )}
                        <h3 className="text-sm sm:text-[15px] font-semibold text-foreground leading-snug">
                          {f.institution}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3 shrink-0 text-[#1b365d]/70" />
                        <span>{f.location}</span>
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-mono shrink-0">
                      <span
                        className={cn(
                          "block text-[11px] tracking-wide",
                          f.active
                            ? "text-[#1b365d] font-semibold"
                            : "text-muted-foreground"
                        )}
                      >
                        {f.role}
                      </span>
                      {f.period && (
                        <span className="block text-[11px] text-muted-foreground/75 mt-0.5">
                          {f.period}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Administrative Leadership */}
          <ScrollReveal direction="right" delay={160} className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <Building2 className="h-3.5 w-3.5 text-[#1b365d]" />
              <span>Administrative Leadership &bull; Dibrugarh University</span>
            </div>

            <DeckledPaper
              tone="forest"
              pinned={true}
              contentClassName="p-6 sm:p-7 space-y-5"
            >
              <div className="space-y-1.5">
                <span className="font-heading text-xl font-medium text-white block leading-snug">
                  Dean of Student Affairs
                </span>
                <span className="text-xs sm:text-[13px] text-white/75 leading-relaxed block">
                  Senior Administrative &amp; Student Affairs Leadership
                </span>
              </div>

              <div className="border-t border-dashed border-white/20 pt-5 space-y-1.5">
                <span className="font-heading text-xl font-medium text-white block leading-snug">
                  Director, Office of International Affairs
                </span>
                <span className="text-xs sm:text-[13px] text-white/75 leading-relaxed block">
                  International Engagement, Global MOUs &amp; Research Linkages
                </span>
              </div>
            </DeckledPaper>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default FellowshipsSection;
