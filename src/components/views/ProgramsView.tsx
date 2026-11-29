"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ALL_PROGRAMS, PROGRAM_FILTERS, normalizeCategory } from "@/data/allPrograms";

interface ProgramsViewProps {
  isActive?: boolean;
  initialFilter?: string;
  onNavigateToContact?: () => void;
}

export default function ProgramsView({
  isActive = true,
  initialFilter = "all",
}: ProgramsViewProps) {
  const [activeFilter, setActiveFilter] = useState(() => normalizeCategory(initialFilter));
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (initialFilter) {
      setActiveFilter(normalizeCategory(initialFilter));
    }
  }, [initialFilter]);

  const handleFilterClick = (filterId: string) => {
    const norm = normalizeCategory(filterId);
    setActiveFilter(norm);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("suncore_program_filter", norm);
      window.history.replaceState(
        null,
        "",
        norm === "all" ? "#programs" : `#programs?category=${norm}`
      );
    }
  };

  const filteredPrograms = useMemo(() => {
    const activeNorm = normalizeCategory(activeFilter);
    return ALL_PROGRAMS.filter((p) => {
      const pCatNorm = normalizeCategory(p.category);
      const matchesCategory = activeNorm === "all" || pCatNorm === activeNorm;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div id="v-programs" className={`v ${isActive ? "on" : ""}`}>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#ffffff] via-[#fff5f5] to-[#fde9ea] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="suncore-w">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200/60 shadow-sm text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🇨🇦</span>
              <span>All Pathways & Programs</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.15] mb-4">
              Every route to <span className="text-[var(--red)]">Canada & Abroad</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--mut)] max-w-2xl leading-relaxed mb-8">
              Explore our comprehensive portfolio of licensed immigration, business, study visa, family sponsorship, and citizenship pathways. Filter by category or search by keyword below.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mb-6">
              <input
                type="text"
                placeholder="Search programs (e.g. Express Entry, Start-Up, Study, Spousal)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white rounded-xl border border-[var(--line)] text-[var(--ink)] placeholder:text-slate-400 focus:outline-none focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20 shadow-sm transition-all"
              />
              <svg
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Filter Pills */}
            <div
              className="flex flex-wrap gap-2 pt-2"
              role="tablist"
              aria-label="Program categories"
            >
              {PROGRAM_FILTERS.map((f) => {
                const isSelected = normalizeCategory(activeFilter) === normalizeCategory(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFilterClick(f.id)}
                    aria-pressed={isSelected}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[var(--red)] text-white shadow-md shadow-red-500/25 scale-[1.02]"
                        : "bg-white text-[var(--ink)] border border-[var(--line)] hover:border-slate-400 hover:bg-slate-50"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Cards Grid */}
      <section className="py-12 md:py-16 bg-white min-h-[480px]">
        <div className="suncore-w">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[var(--line)]">
            <span className="text-sm font-bold text-[var(--mut)] uppercase tracking-wider">
              Showing {filteredPrograms.length} {filteredPrograms.length === 1 ? "Program" : "Programs"}
            </span>
            {activeFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleFilterClick("all")}
                className="text-xs font-bold text-[var(--red)] hover:underline"
              >
                Show all programs
              </button>
            )}
          </div>

          {filteredPrograms.length === 0 ? (
            <div className="text-center py-16 bg-[var(--soft)] rounded-2xl border border-[var(--line)]">
              <p className="text-lg font-bold text-[var(--ink)] mb-2">No programs match your search</p>
              <p className="text-sm text-[var(--mut)] mb-4">
                Try searching with different keywords or switch category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleFilterClick("all");
                  setSearchQuery("");
                }}
                className="suncore-btn text-sm"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program, idx) => (
                <Link
                  key={idx}
                  href={program.slug ? `/${program.slug}` : "/contact"}
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      sessionStorage.setItem("suncore_program_filter", activeFilter);
                    }
                  }}
                  className="group flex flex-col justify-between bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(216,6,33,0.12)] hover:border-[var(--red)]/40 hover:-translate-y-1 transition-all duration-300 no-underline"
                >
                  <div>
                    <div className="inline-block px-3 py-1 rounded-full bg-red-50 text-[var(--red)] text-xs font-extrabold tracking-wider uppercase mb-3">
                      {program.categoryLabel}
                    </div>
                    <h3 className="text-xl font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors mb-2.5 leading-snug">
                      {program.title}
                    </h3>
                    <p className="text-sm text-[var(--mut)] leading-relaxed mb-6">
                      {program.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--red)] group-hover:gap-2.5 transition-all">
                    <span>{program.slug ? "Read full guide" : "Ask about this"}</span>
                    <span>&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
