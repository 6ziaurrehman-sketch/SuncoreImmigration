import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getItemBySlug, getRecentItems } from "@/lib/publications";
import PublicationCard from "@/components/PublicationCard";

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getItemBySlug("posts", slug);

  if (!article) {
    return {
      title: "Article Not Found | Suncore Immigration Blogs",
    };
  }

  return {
    title: `${article.title} | Suncore Immigration Blog`,
    description: article.summary || article.title,
    openGraph: {
      title: article.title,
      description: article.summary || article.title,
      type: "article",
      publishedTime: article.published_at,
      authors: [article.author || "Suncore Immigration Team"],
      images: article.image_url ? [{ url: article.image_url }] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const [article, recentPosts] = await Promise.all([
    getItemBySlug("posts", slug),
    getRecentItems("posts", 3, slug),
  ]);

  if (!article) {
    notFound();
  }

  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <main className="min-h-screen bg-[#faf8f7] pb-20">
      {/* Article Header & Breadcrumbs */}
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-8">
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-6 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blogs" className="hover:text-[var(--red)] transition-colors">
                Blogs
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold truncate max-w-xs md:max-w-md">
                {article.title}
              </span>
            </nav>

            {/* Category & Meta */}
            <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-slate-500 mb-4 font-medium">
              {article.category && (
                <span className="bg-red-50 text-[var(--red)] border border-red-200/60 px-3.5 py-1 rounded-full font-bold uppercase tracking-wider text-[11px]">
                  {article.category}
                </span>
              )}
              {formattedDate && <span>{formattedDate}</span>}
              <span>&bull;</span>
              <span>By {article.author || "Suncore Immigration Specialist"}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.2] mb-6">
              {article.title}
            </h1>

            {/* Summary Lead */}
            {article.summary && (
              <p className="text-base sm:text-lg text-slate-600 font-medium italic border-l-4 border-[var(--red)] pl-4 py-1 mb-6 bg-slate-50/60 rounded-r-xl">
                {article.summary}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-10">
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto">
            {/* Featured Image */}
            {article.image_url && (
              <div className="rounded-3xl overflow-hidden mb-10 shadow-lg bg-slate-100 max-h-[480px]">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            )}

            {/* Body Content */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-[var(--line)] shadow-xs">
              <div
                className="publication-prose"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
                    Tagged In:
                  </span>
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Assessment Callout */}
              <div className="mt-10 bg-gradient-to-br from-red-50 to-orange-50 border border-red-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--ink)] mb-1">
                    Ready to explore your immigration options?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Check your eligibility across Canadian permanent residency, study, work, or business pathways with our free assessment.
                  </p>
                </div>
                <Link
                  href="/free-assessment"
                  className="whitespace-nowrap px-6 py-3 rounded-full bg-[var(--red)] hover:bg-[#b0051b] text-white font-bold text-xs shadow-md transition-all"
                >
                  Start Free Assessment &rarr;
                </Link>
              </div>
            </div>

            {/* Back link */}
            <div className="mt-8 flex items-center justify-between">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-xs font-bold text-[var(--ink)] hover:text-[var(--red)] transition-colors"
              >
                &larr; Back to all Blogs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {recentPosts.length > 0 && (
        <section className="py-12 border-t border-slate-200/80 bg-white">
          <div className="suncore-w">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold text-[var(--red)] uppercase tracking-wider block mb-1">
                    Recommended Reading
                  </span>
                  <h2 className="text-2xl font-extrabold text-[var(--ink)]">
                    More Guides & Insights
                  </h2>
                </div>
                <Link
                  href="/blogs"
                  className="text-xs font-bold text-[var(--red)] hover:underline inline-flex items-center gap-1"
                >
                  <span>View All</span> &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentPosts.map((item) => (
                  <PublicationCard key={item.id} item={item} type="blogs" />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
