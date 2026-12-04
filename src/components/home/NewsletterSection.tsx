"use client";

import * as React from "react";
import { Mail, CheckCircle2, ArrowRight, Loader2, BellRing, Users } from "lucide-react";
import { toast } from "sonner";
import { DeckledPaper } from "@/components/ui/DeckledPaper";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface NewsletterSectionProps {
  initialSubscriberCount?: number;
}

export function NewsletterSection({ initialSubscriberCount = 0 }: NewsletterSectionProps) {
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [subscriberCount, setSubscriberCount] = React.useState<number>(initialSubscriberCount);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  // Sync count on mount and periodically
  React.useEffect(() => {
    let isMounted = true;
    async function loadSubscriberCount() {
      try {
        const res = await fetch("/api/subscribe");
        if (res.ok) {
          const data = await res.json();
          if (isMounted && typeof data.count === "number") {
            setSubscriberCount(data.count);
          }
        }
      } catch {
        // Fallback silently
      }
    }

    loadSubscriberCount();
    const interval = setInterval(loadSubscriberCount, 60000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name.trim() || undefined }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to subscribe. Please try again.");
      }

      setIsSubscribed(true);
      if (typeof data.count === "number") {
        setSubscriberCount(data.count);
      }
      setEmail("");
      setName("");
      toast.success(data.message || "Thank you for subscribing!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to subscribe. Please try again.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="subscribe" className="relative py-16 sm:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <DeckledPaper
            tone="forest"
            scraps={true}
            contentClassName="p-8 sm:p-12 lg:p-16 paper-grain"
          >
          <div className="relative mx-auto max-w-2xl text-center space-y-6">
            {/* Top pill badges */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-[11px] font-mono uppercase tracking-widest text-white/90">
                <BellRing className="h-3 w-3 text-[#b5cceb] shrink-0" />
                <span>Publication Alerts &bull; প্ৰকাশনৰ জাননী</span>
              </div>

              {/* Live Subscriber Count Badge */}
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-white/10 text-[11px] font-mono text-[#dce8f7]"
                title="Current active subscribers receiving new essay alerts"
              >
                <Users className="h-3 w-3 text-[#b5cceb] shrink-0" />
                <span className="font-semibold">{subscriberCount.toLocaleString()}</span>
                <span>{subscriberCount === 1 ? "Subscriber" : "Subscribers"}</span>
              </div>
            </div>

            {/* Heading and subtext */}
            <div className="space-y-3">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-white">
                Subscribe to{" "}
                <span className="italic text-[#cbdcf2]">Academic Publications</span>
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mx-auto">
                Get email notifications whenever a new research essay, mathematical reflection, or Assamese cultural narrative is published by Prof. Surajit Borkotokey.
              </p>
            </div>

            {/* Subscription Form */}
            {isSubscribed ? (
              <div className="mx-auto max-w-md rounded-2xl border border-white/25 bg-white/10 p-6 text-center space-y-2">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1b365d]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-medium text-white">
                  You are subscribed!
                </h3>
                <p className="text-xs text-white/80">
                  You will receive email notifications directly to your inbox whenever a new blog is published.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubscribed(false)}
                  className="mt-2 text-xs font-mono text-[#cbdcf2] underline hover:text-white cursor-pointer"
                >
                  Subscribe another email address
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto max-w-lg space-y-3">
                <div className="flex flex-col sm:flex-row items-center gap-2.5 rounded-2xl sm:rounded-full border border-white/25 bg-[var(--paper-cream)] paper-grain p-1.5 shadow-sm">
                  <div className="relative w-full flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#1b365d]/60" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="w-full rounded-full bg-transparent pl-10 pr-4 py-2.5 text-sm text-[#1b365d] placeholder:text-[#1b365d]/50 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1b365d] text-white pl-5 pr-2 py-2 text-xs font-mono uppercase tracking-wider font-semibold transition-all hover:bg-[#132744] active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1b365d]">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] font-mono text-white/65">
                  Zero spam &bull; Unsubscribe at any time with 1 click
                </p>
              </form>
            )}
          </div>
          </DeckledPaper>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default NewsletterSection;
