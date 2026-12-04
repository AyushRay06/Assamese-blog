"use client";

import * as React from "react";
import { Drawer } from "@lucasmarkes/hairline/react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface Specialization {
  title: string;
  description: string;
}

const SPECIALIZATIONS: Specialization[] = [
  {
    title: "Applied Mathematics",
    description: "Mathematical modeling and quantitative methodologies connecting abstract structures with concrete analytical problems.",
  },
  {
    title: "Cooperative Game Theory",
    description: "Coalitional structures, characteristic function games, core solutions, and fair value allocations.",
  },
  {
    title: "Network Games & Network Analysis",
    description: "Strategic interactions over complex graphs, network centrality metrics, and structural connectivity.",
  },
  {
    title: "Fuzzy Sets & Fuzzy Cooperative Games",
    description: "Decision-making and coalition formation under uncertainty, fuzzy coalitional worths, and generalized values.",
  },
  {
    title: "Aggregation Operators & Choquet Integrals",
    description: "Non-additive measures, criteria interactions, and non-linear mathematical aggregation frameworks.",
  },
  {
    title: "Multicriteria Decision Making (MCDM)",
    description: "Evaluation frameworks, axiomatic preference modeling, and ranking systems under multiple conflicting criteria.",
  },
  {
    title: "Biological & Communication Networks",
    description: "Game-theoretic applications in biological systems, metabolic networks, and communication routing protocols.",
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="relative py-16 sm:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        {/* Asymmetric Editorial Spread: Left Sticky Intro + Drawer Figure, Right Pinned Notes */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Section Header + Drawer Figure */}
          <ScrollReveal direction="left" className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Areas of Specialization &bull; Research
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                Research &amp;{" "}
                <span className="italic text-[#1b365d]">Mathematical Focus</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Specializing in applied mathematics, cooperative game theory, network games, fuzzy sets, and aggregation operators. Connecting foundational mathematical theory with applications in networks, multicriteria decision making, social choice, and biological/communication networks.
              </p>
            </div>

            <div className="w-full max-w-[260px] sm:max-w-[300px] mx-auto lg:mx-0">
              <div className="relative aspect-[5/4] w-full select-none cursor-pointer">
                <Drawer
                  intensity={0.7}
                  play={true}
                  className="w-full h-full"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: 7 Areas of Specialization styled as pinned paper notes */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
              {SPECIALIZATIONS.map((spec, i) => (
                <ScrollReveal key={i} delay={i * 60}>
                  <div className="group relative h-full p-4 sm:p-5 rounded-xl border border-border/75 bg-[var(--paper-cream)] paper-cutout-sm transition-all hover:border-[#1b365d]/40 hover:-translate-y-0.5 space-y-2.5">
                    <span
                      aria-hidden="true"
                      className="paper-pin absolute left-1/2 -top-1 z-10 -translate-x-1/2"
                    />
                    <div className="flex items-center border-b border-dashed border-border/80 pb-2">
                      <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground select-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-medium text-foreground leading-snug group-hover:text-[#1b365d] transition-colors">
                      {spec.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {spec.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResearchSection;
