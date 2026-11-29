"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import SkilledWorkerAssessmentForm from "@/components/forms/SkilledWorkerAssessmentForm";
import BusinessAssessmentForm from "@/components/forms/BusinessAssessmentForm";
import StudentAssessmentForm from "@/components/forms/StudentAssessmentForm";
import VisitorVisaAssessmentForm from "@/components/forms/VisitorVisaAssessmentForm";
import FamilySponsorshipAssessmentForm from "@/components/forms/FamilySponsorshipAssessmentForm";

export type AssessmentCategory =
  | "skilled-worker"
  | "business"
  | "student"
  | "visitor"
  | "family";

export interface AssessmentOption {
  id: AssessmentCategory;
  title: string;
  slug: string;
  description: string;
  badge: string;
  iconName: string;
  programs: string[];
}

export const ASSESSMENT_OPTIONS: AssessmentOption[] = [
  {
    id: "skilled-worker",
    title: "Skilled Worker Assessment",
    slug: "assessment-for-skilled-workers",
    description:
      "Choose this option for assessment as a skilled worker under Provincial Nominee and Federal Skilled Worker Programs",
    badge: "Express Entry & PNP",
    iconName: "maple",
    programs: [
      "Federal Skilled Worker (FSW)",
      "Canadian Experience Class (CEC)",
      "Provincial Nominee Program (PNP)",
      "Federal Skilled Trades (FST)",
    ],
  },
  {
    id: "business",
    title: "Business Immigration Assessment",
    slug: "assessment-for-business-individuals",
    description:
      "Choose this option for assessment as a businessman or a senior manager to qualify under Entrepreneur or Investor Programs",
    badge: "Start-Up & Investor",
    iconName: "business",
    programs: [
      "Start-Up Visa Program (SUV)",
      "Provincial Entrepreneur Streams",
      "Self-Employed Persons",
      "Owner-Operator & LMIA",
    ],
  },
  {
    id: "student",
    title: "Student Assessment",
    slug: "students",
    description:
      "Choose this option for assessment as an international student to secure admission and apply for study permit application.",
    badge: "Study Permits & SDS",
    iconName: "student",
    programs: [
      "Canadian DLI University/College",
      "Student Direct Stream (SDS)",
      "Post-Graduation Work Permit (PGWP)",
      "Study in Europe & Australia",
    ],
  },
  {
    id: "visitor",
    title: "Visitor Visa Assessment",
    slug: "visitor-visa-assessment",
    description:
      "Choose this option for assessment as a visitor to visit Canada for family visit business visit or tourism",
    badge: "TRV & Super Visa",
    iconName: "visitor",
    programs: [
      "10-Year Multiple Entry Visa",
      "Parent & Grandparent Super Visa",
      "Business Visitor & Delegations",
      "Tourism & Family Reunions",
    ],
  },
  {
    id: "family",
    title: "Family Sponsorship Assessment",
    slug: "family-sponsorship-assessment",
    description:
      "Choose this option for assessment as a sponsor for spouse, kids, parents and grandparents",
    badge: "Family Class Sponsorship",
    iconName: "family",
    programs: [
      "Spouse & Common-Law Partner",
      "Dependent & Adopted Children",
      "Parents & Grandparents (PGP)",
      "Spousal Open Work Permit (SOWP)",
    ],
  },
];

interface FreeAssessmentViewProps {
  initialCategory?: AssessmentCategory;
}

export default function FreeAssessmentView({
  initialCategory = "skilled-worker",
}: FreeAssessmentViewProps) {
  const [activeCategory, setActiveCategory] = useState<AssessmentCategory>(initialCategory);
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const paramCat = params.get("type") || params.get("category");
      if (
        paramCat &&
        ["skilled-worker", "business", "student", "visitor", "family"].includes(paramCat)
      ) {
        setActiveCategory(paramCat as AssessmentCategory);
      } else if (initialCategory) {
        setActiveCategory(initialCategory);
      }
    }
  }, [initialCategory]);

  const handleSelectOption = (cat: AssessmentCategory) => {
    setActiveCategory(cat);
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentOption =
    ASSESSMENT_OPTIONS.find((o) => o.id === activeCategory) || ASSESSMENT_OPTIONS[0];

  return (
    <div className="min-h-screen bg-white">
      {/* 1. HERO HEADER SECTION */}
      <section className="bg-gradient-to-b from-[#ffffff] via-[#fff5f5] to-[#fde9ea] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto text-center">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-4 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold">Free Assessment</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-red-200/80 shadow-sm text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🍁</span>
              <span>Authorized CICC Representatives • Toronto & Calgary Legal Team</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.12] mb-4">
              Free Canada Immigration <span className="text-[var(--red)]">Assessment</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[var(--mut)] max-w-3xl mx-auto leading-relaxed mb-8">
              Choose one of the following options for free assessment by our Toronto and Calgary
              team of authorized citizenship and immigration experts. We evaluate your profile
              under current Canadian immigration streams and respond within 1 business day.
            </p>

            {/* Reassurance Metric Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2 text-xs sm:text-sm font-bold text-slate-700">
              <div className="flex items-center gap-2 bg-white/80 px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-xs">
                <span className="text-[var(--red)] text-base">✓</span>
                <span>100% Free • No Obligation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-xs">
                <span className="text-[var(--red)] text-base">⚡</span>
                <span>24-Hour Review Turnaround</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 px-3.5 py-1.5 rounded-xl border border-slate-200/80 shadow-xs">
                <span className="text-[var(--red)] text-base">⚖️</span>
                <span>CICC RCIC Licensed (#R710344 / #R531941)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 5 CORE ASSESSMENT OPTIONS (Reddish Brand Theme) */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-[#8b0616] via-[#b8071e] to-[#740512] text-white shadow-inner relative overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="suncore-w relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-white bg-white/15 border border-white/30 px-3.5 py-1 rounded-full mb-3 backdrop-blur-xs">
              🍁 Free Canada Assessment
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Free Canada Immigration Assessment
            </h2>
            <p className="text-sm sm:text-base text-red-100/95 mt-3 leading-relaxed max-w-2xl mx-auto">
              Choose one of the following options for free assessment by our Toronto team of authorized citizenship and immigration experts
            </p>
          </div>

          {/* 5-Column Responsive Cards Grid matching User's Theme & Spec */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ASSESSMENT_OPTIONS.map((opt) => {
              const isSelected = activeCategory === opt.id;
              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer text-center select-none ${
                    isSelected
                      ? "bg-white text-[var(--ink)] shadow-[0_22px_50px_rgba(0,0,0,0.35)] -translate-y-2 ring-4 ring-white/50 border-2 border-white"
                      : "bg-white/[0.08] hover:bg-white/[0.18] backdrop-blur-xs border border-white/20 hover:border-white/50 hover:shadow-xl hover:-translate-y-1 text-white"
                  }`}
                >
                  {/* Selected Badge */}
                  {isSelected && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--red)] text-white text-[11px] font-extrabold px-3.5 py-0.5 rounded-full shadow-md tracking-wider uppercase flex items-center gap-1">
                      <span>✓</span>
                      <span>Active Form</span>
                    </div>
                  )}

                  <div>
                    {/* Circular Icon Container matching reference image */}
                    <div
                      className={`w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isSelected
                          ? "bg-[var(--red)] text-white shadow-xl ring-4 ring-red-100 scale-105"
                          : "border-2 border-white text-white group-hover:bg-white group-hover:text-[var(--red)] group-hover:scale-105 shadow-sm"
                      }`}
                    >
                      {opt.iconName === "maple" && (
                        <svg className="w-9 h-9 fill-current" viewBox="0 0 100 100">
                          <path d="M50 3l8 19 12-6-4 25 18-10-2 14 14-2-12 16 6 6-32 6v28h-16V66l-32-6 6-6L4 42l14 2-2-14 18 10-4-25 12 6z" />
                        </svg>
                      )}
                      {opt.iconName === "business" && (
                        <svg className="w-9 h-9 fill-none stroke-current" strokeWidth="2" viewBox="0 0 28 24">
                          <rect x="2" y="5" width="24" height="14" rx="2" strokeWidth="2" />
                          <rect x="5.5" y="8.5" width="5.5" height="7" rx="1" strokeWidth="1.5" />
                          <text x="8.2" y="14" fontSize="6.5" fontWeight="900" fill="currentColor" stroke="none" textAnchor="middle">$</text>
                          <line x1="14" y1="10" x2="22" y2="10" strokeWidth="2" strokeLinecap="round" />
                          <line x1="14" y1="14" x2="20" y2="14" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      )}
                      {opt.iconName === "student" && (
                        <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
                          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                          <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
                        </svg>
                      )}
                      {opt.iconName === "visitor" && (
                        <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                          <rect x="2" y="21" width="20" height="2" rx="1" />
                        </svg>
                      )}
                      {opt.iconName === "family" && (
                        <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
                          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                        </svg>
                      )}
                    </div>

                    {/* Title with Underline */}
                    <h3
                      className={`text-base sm:text-lg font-bold underline underline-offset-4 mb-3 leading-snug transition-colors ${
                        isSelected
                          ? "text-[var(--ink)] decoration-[var(--red)]"
                          : "text-white decoration-white/70 group-hover:decoration-white"
                      }`}
                    >
                      {opt.title}
                    </h3>

                    {/* Description */}
                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                        isSelected ? "text-slate-600 font-medium" : "text-red-100/90"
                      }`}
                    >
                      {opt.description}
                    </p>
                  </div>

                  <div>
                    {/* Interactive Button */}
                    <button
                      type="button"
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-[var(--red)] text-white shadow-lg shadow-red-600/40"
                          : "bg-white/15 text-white border border-white/30 group-hover:bg-white group-hover:text-[var(--red)]"
                      }`}
                    >
                      <span>{isSelected ? "Active Form Below" : "Select Assessment"}</span>
                      <span>&darr;</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DYNAMIC EMBEDDED FORM SECTION */}
      <section
        ref={formSectionRef}
        id="assessment-form-section"
        className="py-12 md:py-16 bg-[#faf9f8] border-t border-b border-[var(--line)] scroll-mt-20"
      >
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto">
            {/* Quick Switch Tab Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {ASSESSMENT_OPTIONS.map((opt) => {
                const isSelected = activeCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[var(--ink)] text-white shadow-md scale-[1.02]"
                        : "bg-white text-[var(--ink)] border border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    {opt.title.replace(" Assessment", "")}
                  </button>
                );
              })}
            </div>

            {/* Render the Active Form */}
            {activeCategory === "skilled-worker" && (
              <SkilledWorkerAssessmentForm embedded={true} />
            )}

            {activeCategory === "business" && (
              <BusinessAssessmentForm embedded={true} />
            )}

            {activeCategory === "student" && (
              <StudentAssessmentForm embedded={true} />
            )}

            {activeCategory === "visitor" && (
              <VisitorVisaAssessmentForm embedded={true} />
            )}

            {activeCategory === "family" && (
              <FamilySponsorshipAssessmentForm embedded={true} />
            )}
          </div>
        </div>
      </section>

      {/* 4. TRUST & PROCESS ASSURANCE */}
      <section className="py-14 md:py-18 bg-white">
        <div className="suncore-w">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl border border-slate-200/90 bg-[#faf9f8] text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 text-[var(--red)] flex items-center justify-center text-xl font-bold mx-auto mb-3">
                1
              </div>
              <h4 className="font-bold text-base text-[var(--ink)] mb-1">
                Profile Submission
              </h4>
              <p className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
                You submit your educational, work, and personal immigration details through our secure portal.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200/90 bg-[#faf9f8] text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 text-[var(--red)] flex items-center justify-center text-xl font-bold mx-auto mb-3">
                2
              </div>
              <h4 className="font-bold text-base text-[var(--ink)] mb-1">
                Authorized RCIC Review
              </h4>
              <p className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
                Licensed Canadian immigration consultants in Toronto and Calgary review your case against active quotas.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200/90 bg-[#faf9f8] text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 text-[var(--red)] flex items-center justify-center text-xl font-bold mx-auto mb-3">
                3
              </div>
              <h4 className="font-bold text-base text-[var(--ink)] mb-1">
                Actionable Assessment
              </h4>
              <p className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
                You receive a clear, personalized assessment outlining your qualifying streams and immediate next steps.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
