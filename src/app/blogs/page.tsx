import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import PublicationCard from "@/components/PublicationCard";
import { getPaginatedItems, getAllCategories } from "@/lib/publications";

export const revalidate = 60; // Cache and revalidate every 60 seconds (ISR)

export const metadata: Metadata = {
  title: "Canadian Immigration Blogs & Step-by-Step Guides | Suncore Immigration",
  description:
    "Explore comprehensive guides, student visa advice, permanent residency strategies, and expert Canadian immigration articles published by Suncore Immigration specialists.",
  openGraph: {
    title: "Canadian Immigration Blogs & Guides | Suncore Immigration",
    description:
      "Expert immigration strategies, step-by-step PR guides, CRS score optimization tips, and international student resources.",
    type: "website",
  },
};

interface BlogsPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    q?: string;
  }>;
}

export default async function BlogsPage({ searchParams }: BlogsPageProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const selectedCategory = params.category || "all";
  const searchQuery = params.q || "";

  const [{ items, totalCount, totalPages }, categories] = await Promise.all([
    getPaginatedItems("posts", currentPage, 9, selectedCategory, searchQuery),
    getAllCategories("posts"),
  ]);

  return (
    <main className="min-h-screen bg-[#faf8f7] pb-20">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#ffffff] via-[#fff5f5] to-[#fde9ea] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="suncore-w">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-4 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold">Blogs & Articles</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200/60 shadow-xs text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🍁</span>
              <span>Expert Canadian Immigration Guides</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.18] mb-4">
              Immigration <span className="text-[var(--red)]">Blogs & Guides</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--mut)] leading-relaxed">
              In-depth articles, actionable checklists, and strategic insights to guide you from initial planning to landing in Canada as a permanent resident.
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="py-8 border-b border-slate-200/80 bg-white">
        <div className="suncore-w">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              <Link
                href="/blogs"
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === "all"
                    ? "bg-[#d80621] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                All Articles
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blogs?category=${encodeURIComponent(cat)}${
                    searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""
                  }`}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-[#d80621] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>

            {/* Search Input */}
            <form action="/blogs" method="GET" className="relative min-w-[260px] md:w-80">
              {selectedCategory !== "all" && (
                <input type="hidden" name="category" value={selectedCategory} />
              )}
              <input
                type="text"
                name="q"
                defaultValue={searchQuery}
                placeholder="Search articles and topics..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-[var(--red)] bg-slate-50/50"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </form>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-12">
        <div className="suncore-w">
          {items.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
              <span className="text-4xl block mb-3">✍️</span>
              <h2 className="text-xl font-bold text-slate-800 mb-2">No articles found</h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                We couldn&apos;t find any blog posts matching your search criteria. Try a different search keyword or browse all topics.
              </p>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--red)] text-white font-bold text-xs hover:bg-[#b0051b] transition-all"
              >
                Clear Filters
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {items.map((item) => (
                  <PublicationCard key={item.id} item={item} type="blogs" />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-14 flex items-center justify-center gap-2">
                  {currentPage > 1 ? (
                    <Link
                      href={`/blogs?page=${currentPage - 1}${
                        selectedCategory !== "all"
                          ? `&category=${encodeURIComponent(selectedCategory)}`
                          : ""
                      }${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""}`}
                      className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      &larr; Previous
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-bold text-slate-300 cursor-not-allowed">
                      &larr; Previous
                    </span>
                  )}

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Link
                      key={p}
                      href={`/blogs?page=${p}${
                        selectedCategory !== "all"
                          ? `&category=${encodeURIComponent(selectedCategory)}`
                          : ""
                      }${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""}`}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                        currentPage === p
                          ? "bg-[var(--red)] text-white shadow-xs"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {p}
                    </Link>
                  ))}

                  {currentPage < totalPages ? (
                    <Link
                      href={`/blogs?page=${currentPage + 1}${
                        selectedCategory !== "all"
                          ? `&category=${encodeURIComponent(selectedCategory)}`
                          : ""
                      }${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""}`}
                      className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Next &rarr;
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-bold text-slate-300 cursor-not-allowed">
                      Next &rarr;
                    </span>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Box */}
      <section className="suncore-w mt-8">
        <div className="bg-gradient-to-r from-[#1c2230] to-[#2a3040] text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-700">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-2">
              Start Your Application Today
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
              Ready to begin your journey to Canada?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Find out which program fits your background with our quick free assessment, or speak directly with our licensed consultants.
            </p>
          </div>
          <Link
            href="/free-assessment"
            className="whitespace-nowrap px-8 py-3.5 rounded-full bg-[#d80621] hover:bg-[#b0051b] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Start Free Assessment &rarr;
          </Link>
        </div>
      </section>
    </main>
  );
}
