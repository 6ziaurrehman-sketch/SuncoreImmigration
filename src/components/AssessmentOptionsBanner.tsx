"use client";

import React from "react";
import Link from "next/link";

export interface AssessmentOptionItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName: "maple" | "business" | "student" | "visitor" | "family";
}

export const HOME_ASSESSMENT_OPTIONS: AssessmentOptionItem[] = [
  {
    id: "skilled-worker",
    title: "Skilled Worker Assessment",
    description:
      "Choose this option for assessment as a skilled worker under Provincial Nominee and Federal Skilled Worker Programs",
    href: "/free-assessment?type=skilled-worker",
    iconName: "maple",
  },
  {
    id: "business",
    title: "Business Immigration Assessment",
    description:
      "Choose this option for assessment as a businessman or a senior manager to qualify under Entrepreneur or Investor Programs",
    href: "/free-assessment?type=business",
    iconName: "business",
  },
  {
    id: "student",
    title: "Student Assessment",
    description:
      "Choose this option for assessment as an international student to secure admission and apply for study permit application.",
    href: "/free-assessment?type=student",
    iconName: "student",
  },
  {
    id: "visitor",
    title: "Visitor Visa Assessment",
    description:
      "Choose this option for assessment as a visitor to visit Canada for family visit business visit or tourism",
    href: "/free-assessment?type=visitor",
    iconName: "visitor",
  },
  {
    id: "family",
    title: "Family Sponsorship Assessment",
    description:
      "Choose this option for assessment as a sponsor for spouse, kids, parents and grandparents",
    href: "/free-assessment?type=family",
    iconName: "family",
  },
];

export default function AssessmentOptionsBanner() {
  return (
    <section className="py-14 md:py-20 bg-gradient-to-b from-[#8b0616] via-[#b8071e] to-[#740512] text-white shadow-inner relative overflow-hidden">
      {/* Decorative subtle dot grid */}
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
          {HOME_ASSESSMENT_OPTIONS.map((opt) => (
            <Link
              key={opt.id}
              href={opt.href}
              className="group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 text-center select-none bg-white/[0.08] hover:bg-white/[0.18] backdrop-blur-xs border border-white/20 hover:border-white/50 hover:shadow-2xl hover:-translate-y-1.5"
            >
              <div>
                {/* Circular Icon Container matching reference image */}
                <div className="w-20 h-20 mx-auto mb-5 rounded-full border-2 border-white flex items-center justify-center text-white transition-all duration-300 group-hover:bg-white group-hover:text-[var(--red)] group-hover:scale-105 shadow-sm">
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
                <h3 className="text-base sm:text-lg font-bold text-white underline underline-offset-4 decoration-white/70 group-hover:decoration-white mb-3 leading-snug">
                  {opt.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-red-100/90 leading-relaxed mb-6">
                  {opt.description}
                </p>
              </div>

              <div>
                {/* Button */}
                <span className="w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 bg-white/15 text-white border border-white/30 group-hover:bg-white group-hover:text-[var(--red)]">
                  <span>Start Assessment</span>
                  <span>&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
