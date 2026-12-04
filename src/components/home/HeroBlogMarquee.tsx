"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import { DeckledPaper } from "@/components/ui/DeckledPaper";

export interface MarqueePost {
  id: string;
  title: string;
  slug: string;
  language: "EN" | "AS" | string;
  readingTime?: number | null;
}

interface HeroBlogMarqueeProps {
  posts?: MarqueePost[];
  className?: string;
}

// Curated scholarly posts if the database currently has few entries
const DEFAULT_SCHOLARLY_TOPICS: MarqueePost[] = [
  {
    id: "topic-1",
    title: "Cooperative Game Theory: Mathematical Models & Applications",
    slug: "blog",
    language: "EN",
    readingTime: 6,
  },
  {
    id: "topic-2",
    title: "গণিত চিন্তা আৰু অসমীয়া সংস্কৃতিৰ ঐতিহাসিক সংযোগ",
    slug: "blog",
    language: "AS",
    readingTime: 8,
  },
  {
    id: "topic-3",
    title: "Network Games & Strategic Coalitions in Social Structures",
    slug: "blog",
    language: "EN",
    readingTime: 5,
  },
];

export function HeroBlogMarquee({ posts = [], className }: HeroBlogMarqueeProps) {
  const displayPosts = useMemo(() => {
    if (posts && posts.length >= 3) {
      return posts;
    }
    if (posts && posts.length > 0) {
      const realSlugs = new Set(posts.map((p) => p.slug));
      const filteredDefaults = DEFAULT_SCHOLARLY_TOPICS.filter((t) => !realSlugs.has(t.slug));
      return [...posts, ...filteredDefaults];
    }
    return DEFAULT_SCHOLARLY_TOPICS;
  }, [posts]);

  const repeatedPosts = useMemo(() => {
    let list: MarqueePost[] = [];
    while (list.length < 6) {
      list = [...list, ...displayPosts];
    }
    return list;
  }, [displayPosts]);

  const renderPostRow = (post: MarqueePost, uniqueKey: string) => {
    const isAssamese = post.language === "AS";
    const href = post.slug === "blog" ? "/blog" : `/blog/${post.slug}`;

    return (
      <Link
        key={uniqueKey}
        href={href}
        className="group/row flex items-center justify-between gap-4 py-4 border-b border-dashed border-border/75 hover:border-[#1b365d]/45 transition-colors select-none cursor-pointer"
        title={post.title}
      >
        <div className="flex items-center gap-3.5 min-w-0 flex-1 text-left">
          <span className="h-2 w-2 rounded-full bg-[#1b365d]/65 group-hover/row:bg-[#1b365d] group-hover/row:scale-125 transition-all shrink-0" />
          <h4
            className={cn(
              "font-heading text-base sm:text-[17px] font-medium tracking-tight text-foreground/90 group-hover/row:text-[#1b365d] transition-colors truncate",
              isAssamese && "font-assamese"
            )}
          >
            {post.title}
          </h4>
        </div>

        <ArrowUpRight className="h-4 w-4 text-muted-foreground/55 group-hover/row:text-[#1b365d] group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 transition-all shrink-0" />
      </Link>
    );
  };

  return (
    <div className={cn("w-full pt-2", className)}>
      <DeckledPaper
        tone="cream"
        pinned={true}
        contentClassName="paper-grain"
      >
        {/* Full-height Vertical Marquee Window */}
        <div className="relative h-[235px] sm:h-[260px] overflow-hidden px-5 sm:px-7 py-2">
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[var(--paper-cream)] via-[var(--paper-cream)]/85 to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[var(--paper-cream)] via-[var(--paper-cream)]/85 to-transparent z-10"
            aria-hidden="true"
          />

          <div
            className="flex flex-col animate-marquee-vertical hover:[animation-play-state:paused] active:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
            style={{ animationDuration: "38s" }}
          >
            <div className="flex flex-col shrink-0">
              {repeatedPosts.map((post, idx) =>
                renderPostRow(post, `v-track-a-${post.id}-${idx}`)
              )}
            </div>

            <div className="flex flex-col shrink-0" aria-hidden="true">
              {repeatedPosts.map((post, idx) =>
                renderPostRow(post, `v-track-b-${post.id}-${idx}`)
              )}
            </div>
          </div>
        </div>
      </DeckledPaper>
    </div>
  );
}

export default HeroBlogMarquee;
