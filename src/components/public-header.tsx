"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "cn";

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "";
  const isBlog = pathname?.startsWith("/blog");

  return (
    <header className="sticky top-2.5 sm:top-3 z-40 w-full px-3 sm:px-6 pointer-events-none">
      <div
        className="relative mx-auto max-w-6xl pointer-events-auto"
        style={{
          filter: "drop-shadow(0 8px 18px rgba(20, 32, 26, 0.1)) drop-shadow(0 1px 4px rgba(20, 32, 26, 0.06))",
        }}
      >
        {/* Top-center forest pushpin */}
        <span
          aria-hidden="true"
          className="paper-pin absolute left-1/2 -top-1 z-20 -translate-x-1/2"
        />

        {/* Main paper strip matching hero paper-sheet-a background */}
        <div className="relative flex h-14 sm:h-16 items-center justify-between bg-[var(--paper-a)] px-4 sm:px-7 border-x border-t border-border/50">
          {/* Brand / Academic Persona */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition-opacity hover:opacity-85"
          >
            <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#1b365d]/30 ring-2 ring-[#1b365d]/10">
              <Image
                src="/images/surajit-borkotokey-hero.jpg"
                alt="Prof. Surajit Borkotokey"
                fill
                sizes="32px"
                className="object-cover object-center"
                priority
              />
            </div>
            <span className="font-heading text-base sm:text-lg font-medium tracking-tight text-foreground">
              Home
            </span>
          </Link>

          {/* Right side navigation & 1-click Blogs access */}
          <div className="flex items-center gap-3 sm:gap-7">
            <nav className="hidden md:flex items-center gap-7 text-xs font-mono">
              <Link
                href="/#research"
                className="text-muted-foreground transition-colors hover:text-[#1b365d]"
              >
                Research
              </Link>
              <Link
                href="/#fellowships"
                className="text-muted-foreground transition-colors hover:text-[#1b365d]"
              >
                Fellowships
              </Link>
              <Link
                href="/#contact"
                className="text-muted-foreground transition-colors hover:text-[#1b365d]"
              >
                Contact
              </Link>
            </nav>

            {/* 1-Click Blogs Menu Button matching paper-cutout CTA */}
            <Link
              href="/blog"
              prefetch={true}
              className={cn(
                "inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all active:scale-95",
                isBlog
                  ? "bg-[#132744] text-white font-semibold"
                  : "bg-[#1b365d] text-white hover:bg-[#132744]"
              )}
              aria-label="Navigate to Blogs page"
            >
              <span>Blogs</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1b365d]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/80 bg-background/70 text-foreground md:hidden active:scale-95 transition-all"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Torn / deckled paper bottom edge */}
        <svg
          viewBox="0 0 1440 10"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-2 sm:h-2.5"
        >
          <path
            d="M0,0 L1440,0 L1440,5 L1408,9 1372,4 1336,8 1300,3 1264,9 1228,4 1192,8 1156,3 1120,9 1084,4 1048,8 1012,3 976,9 940,4 904,8 868,3 832,9 796,4 760,8 724,3 688,9 652,4 616,8 580,3 544,9 508,4 472,8 436,3 400,9 364,4 328,8 292,3 256,9 220,4 184,8 148,3 112,9 76,4 40,8 12,3 0,6 Z"
            fill="var(--paper-a)"
          />
        </svg>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mt-1 rounded-xl border border-border/70 bg-[var(--paper-cream)] px-4 py-4 md:hidden shadow-lg animate-in fade-in-50 slide-in-from-top-1 duration-150">
          <nav className="flex flex-col space-y-1 text-sm font-mono">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors",
                isHome
                  ? "bg-[#1b365d] text-white font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/60"
              )}
            >
              <span>Home</span>
              <span className="text-xs opacity-60">01</span>
            </Link>
            <Link
              href="/#research"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/60 transition-colors"
            >
              <span>Research</span>
              <span className="text-xs text-muted-foreground/60">02</span>
            </Link>
            <Link
              href="/#fellowships"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/60 transition-colors"
            >
              <span>Fellowships</span>
              <span className="text-xs text-muted-foreground/60">03</span>
            </Link>
            <Link
              href="/blog"
              prefetch={true}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors",
                isBlog
                  ? "bg-[#1b365d] text-white font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/60"
              )}
            >
              <span>Blogs</span>
              <span className={cn(
                "text-[10px] uppercase font-sans font-medium px-1.5 py-0.5 rounded",
                isBlog ? "bg-white/20 text-white" : "bg-[#1b365d]/10 text-[#1b365d]"
              )}>
                Bilingual
              </span>
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/60 transition-colors"
            >
              <span>Contact</span>
              <span className="text-xs text-muted-foreground/60">04</span>
            </Link>
          </nav>

          <div className="mt-3 pt-3 border-t border-border/40 px-3 flex items-center justify-between text-[11px] text-muted-foreground font-mono">
            <span>Dibrugarh University</span>
            <span>Assam, India</span>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}

export default PublicHeader;
