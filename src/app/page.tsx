import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { FellowshipsSection } from "@/components/home/FellowshipsSection";
import { BlogsSection } from "@/components/home/BlogsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { ContactSection } from "@/components/home/ContactSection";
import { TornPaperDivider } from "@/components/ui/TornPaperDivider";
import { getCachedPublishedPosts } from "@/lib/posts";
import { getActiveSubscribersCount } from "@/lib/subscribers";
import { getLiveVisitorCount } from "@/lib/visitor-count";

export const revalidate = 60; // revalidate every 60s or on demand

export default async function HomePage() {
  const [{ posts }, subscriberCount, visitorStats] = await Promise.all([
    getCachedPublishedPosts(undefined, 1, 8),
    getActiveSubscribersCount().catch(() => 0),
    getLiveVisitorCount().catch(() => ({ totalCount: 1840 })),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-foreground selection:text-background">
      <PublicHeader />

      <main className="flex-1">
        {/* 1. Academic Hero with Portrait & Blogs Marquee (Paper Sheet A) */}
        <div className="paper-sheet-a">
          <HeroSection posts={posts} visitorCount={visitorStats.totalCount} />
        </div>

        {/* Torn Paper Seam: Sheet A -> Sheet B */}
        <TornPaperDivider from="a" to="b" variant={0} />

        {/* 2. Blogs & Writings Gateway Section (Paper Sheet B) */}
        <div className="paper-sheet-b">
          <BlogsSection initialPosts={posts.slice(0, 3)} totalCount={posts.length} />
        </div>

        {/* Torn Paper Seam: Sheet B -> Sheet A */}
        <TornPaperDivider from="b" to="a" variant={1} />

        {/* 3. Research Focus & Mathematical Work with Drawer Figure (Paper Sheet A) */}
        <div className="paper-sheet-a">
          <ResearchSection />
        </div>

        {/* Torn Paper Seam: Sheet A -> Sheet B */}
        <TornPaperDivider from="a" to="b" variant={2} />

        {/* 4. International Fellowships & Governance with Cabinet Figure (Paper Sheet B) */}
        <div className="paper-sheet-b">
          <FellowshipsSection />
        </div>

        {/* Torn Paper Seam: Sheet B -> Sheet A */}
        <TornPaperDivider from="b" to="a" variant={3} />

        {/* 5. Subscription & Newsletter Section (Paper Sheet A) */}
        <div className="paper-sheet-a">
          <NewsletterSection initialSubscriberCount={subscriberCount} />
        </div>

        {/* Torn Paper Seam: Sheet A -> Sheet B */}
        <TornPaperDivider from="a" to="b" variant={0} />

        {/* 6. Aesthetic Contact Section with Riffle Figure (Paper Sheet B) */}
        <div className="paper-sheet-b">
          <ContactSection />
        </div>

        {/* Torn Paper Seam: Sheet B -> Forest Green Footer */}
        <TornPaperDivider from="b" to="forest" variant={2} />
      </main>

      <PublicFooter />
    </div>
  );
}
