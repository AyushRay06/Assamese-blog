import { getCachedPublishedPosts, getCachedPostCounts, getPublishedPosts, getPostCounts } from "@/lib/posts";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { PostCard } from "@/components/blog/PostCard";
import { LanguageFilter } from "@/components/blog/LanguageFilter";
import { Pagination } from "@/components/blog/Pagination";
import { EmptyState } from "@/components/blog/EmptyState";
import BookshelfFigure from "@/components/hairline/BookshelfFigure";
import { TornPaperDivider } from "@/components/ui/TornPaperDivider";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blogs & Writings | Prof. Surajit Borkotokey",
  description:
    "Bilingual scholarly archive of essays, mathematical reflections, and cultural writings across English and Assamese (অসমীয়া) by Prof. Surajit Borkotokey.",
  alternates: {
    canonical: "/blog",
  },
  keywords: [
    "Prof. Surajit Borkotokey Blogs",
    "Assamese Blog",
    "অসমীয়া ব্লগ",
    "অসমীয়া প্ৰবন্ধ",
    "Cooperative Game Theory Essays",
    "Mathematical Reflections",
    "Dibrugarh University Publications",
    "Bilingual Writings",
  ],
  openGraph: {
    title: "Blogs & Writings | Prof. Surajit Borkotokey",
    description:
      "Bilingual scholarly archive of essays, mathematical reflections, and cultural writings across English and Assamese by Prof. Surajit Borkotokey.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/images/surajit-borkotokey-hero.jpg",
        width: 800,
        height: 800,
        alt: "Prof. Surajit Borkotokey - Blogs & Writings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs & Writings | Prof. Surajit Borkotokey",
    description:
      "Bilingual scholarly archive of essays and reflections across English and Assamese by Prof. Surajit Borkotokey.",
    images: ["/images/surajit-borkotokey-hero.jpg"],
  },
};

interface BlogArchivePageProps {
  searchParams: Promise<{
    lang?: string;
    page?: string;
  }>;
}

export default async function BlogArchivePage({ searchParams }: BlogArchivePageProps) {
  const params = await searchParams;
  const rawLang = params.lang?.toUpperCase();
  const activeLang = rawLang === "EN" || rawLang === "AS" ? rawLang : undefined;
  const currentPage = Math.max(1, parseInt(params.page || "1", 10) || 1);

  // Dual-resilient queries with ISR caching & live fallback
  let [postsData, counts] = await Promise.all([
    getCachedPublishedPosts(activeLang, currentPage, 12),
    getCachedPostCounts(),
  ]);

  if (!postsData || postsData.posts.length === 0) {
    postsData = await getPublishedPosts({ language: activeLang, page: currentPage, limit: 12 });
  }

  if (counts.all === 0) {
    counts = await getPostCounts();
  }

  const { posts, totalPages } = postsData;

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-foreground selection:text-background">
      <PublicHeader />

      <main className="flex-1">
        {/* Editorial Header Section with Bookshelf Figure (Paper Sheet A) */}
        <section className="paper-sheet-a py-12 sm:py-16">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Title, Intro, Language Tabs */}
              <ScrollReveal direction="left" className="space-y-6 lg:col-span-7">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Bilingual Archive &bull; দ্বিভাষিক সংগ্ৰহ
                  </div>
                  <h1 className="font-heading text-4xl sm:text-5xl font-medium tracking-tight text-foreground">
                    Blogs &amp;{" "}
                    <span className="italic text-[#1b365d]">Writings</span>
                  </h1>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                    Essays and critical reflections on the Academic, Societal and Scientific Paradigms.
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="pt-2">
                  <LanguageFilter
                    currentLang={activeLang || "ALL"}
                    basePath="/blog"
                    totalCounts={{
                      all: counts.all,
                      en: counts.en,
                      as: counts.as,
                    }}
                  />
                </div>
              </ScrollReveal>

              {/* Right Column: Bookshelf Figure (Free-standing, pure figure) */}
              <ScrollReveal direction="right" delay={100} className="flex flex-col items-center lg:items-end lg:col-span-5">
                <div className="w-full max-w-[320px] sm:max-w-[350px]">
                  <div className="relative aspect-[5/4] w-full select-none cursor-pointer">
                    <BookshelfFigure
                      intensity={0.7}
                      play={true}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Torn Paper Seam: Sheet A -> Sheet B */}
        <TornPaperDivider from="a" to="b" variant={1} />

        {/* Article Grid Section (Paper Sheet B) */}
        <section className="paper-sheet-b py-14 sm:py-20">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post, idx) => (
                  <ScrollReveal key={post.id} delay={(idx % 6) * 70} className="h-full">
                    <PostCard
                      post={post}
                      priority={idx < 3}
                      showPlaceholder={true}
                    />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="py-20">
                <EmptyState activeLang={activeLang} />
              </div>
            )}

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              lang={activeLang}
              basePath="/blog"
            />
          </div>
        </section>

        {/* Torn Paper Seam: Sheet B -> Forest Green Footer */}
        <TornPaperDivider from="b" to="forest" variant={3} />
      </main>

      <PublicFooter />
    </div>
  );
}
