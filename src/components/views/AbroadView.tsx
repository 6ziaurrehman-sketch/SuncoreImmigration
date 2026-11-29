"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROFESSIONS_DATA } from "@/data/professions";

interface AbroadViewProps {
  isActive?: boolean;
  onNavigateToContact?: () => void;
  onNavigateToProgramsStudy?: () => void;
}

export default function AbroadView({
  isActive = true,
  onNavigateToContact,
  onNavigateToProgramsStudy,
}: AbroadViewProps) {
  const professionsList = Object.keys(PROFESSIONS_DATA);
  const [selectedProfession, setSelectedProfession] = useState<string | null>(
    professionsList[0] || null
  );

  return (
    <div id="v-abroad" className={`v ${isActive ? "on" : ""}`}>
      {/* Header Banner */}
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
              <span className="text-[var(--ink)] font-semibold">Move Abroad & Licensed Professions</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200/60 shadow-sm text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🎓</span>
              <span>For Students & Professionals Worldwide</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.15] mb-4">
              Study abroad. <br />
              <span className="text-[var(--red)]">Keep your licence path open.</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--mut)] max-w-2xl leading-relaxed">
              Regulated careers like Medicine, Nursing, Law, and Engineering require Canadian provincial licensing. Choose your profession below to see what to check before you enroll overseas.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 md:py-16 bg-white">
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto">
            {/* Profession Selector */}
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-2">
                Choose your profession
              </h2>
              <p className="text-sm text-[var(--mut)] mb-5">
                Select your intended field of study or current profession to view Canadian credential recognition requirements:
              </p>

              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Licensed professions"
              >
                {professionsList.map((prof) => {
                  const isSelected = selectedProfession === prof;
                  return (
                    <button
                      key={prof}
                      type="button"
                      onClick={() => setSelectedProfession(prof)}
                      aria-pressed={isSelected}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-[var(--red)] text-white shadow-lg shadow-red-500/25 scale-[1.02]"
                          : "bg-white text-[var(--ink)] border border-[var(--line)] hover:border-slate-400 hover:bg-slate-50"
                      }`}
                    >
                      {prof}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Profession Route Details Box */}
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-[var(--red)]" />
              {selectedProfession ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--red)] bg-red-100/60 px-2.5 py-1 rounded-md">
                      Licensing Pathway
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                      {selectedProfession}: The Typical Route
                    </h3>
                  </div>
                  <p className="text-[var(--mut)] leading-relaxed text-sm sm:text-base mb-5">
                    {PROFESSIONS_DATA[selectedProfession]}
                  </p>
                  <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-slate-700 font-medium">
                      <b className="text-[var(--ink)]">Need expert advice?</b> Tell us the country and program you are considering, and our RCIC team will verify provincial recognition before you pay tuition fees.
                    </p>
                    <Link
                      href="/contact"
                      className="suncore-btn text-xs sm:text-sm whitespace-nowrap px-4 py-2.5 flex-shrink-0"
                    >
                      Verify My Route &rarr;
                    </Link>
                  </div>
                </>
              ) : (
                <p className="text-slate-600 font-semibold mb-0">
                  Select a profession above to see the typical licence route.
                </p>
              )}
            </div>

            {/* Regulatory Caution Notice */}
            <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-5 sm:p-6 mb-14 flex items-start gap-3.5">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                <strong className="text-amber-950 font-bold block mb-1">
                  Check before you enrol overseas
                </strong>
                Requirements differ by province and change periodically. The respective Canadian provincial regulator decides whether your foreign degree and clinical hours are recognized. Always confirm accreditation standards prior to enrolling.
              </div>
            </div>

            {/* 4-Step Plan */}
            <div className="mb-14">
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="text-xs font-bold text-[var(--red)] uppercase tracking-widest block mb-2">
                  Step-by-Step Roadmap
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                  Our Licence-First Plan
                </h2>
                <p className="text-sm text-[var(--mut)] mt-2">
                  A four-stage methodology to ensure your overseas education smoothly converts into Canadian licensure and permanent residency.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    step: "01",
                    title: "Find Your Regulator",
                    desc: "Identify the provincial or national regulatory body that licenses your specific profession in Canada.",
                  },
                  {
                    step: "02",
                    title: "Verify the School",
                    desc: "Verify that the overseas degree and university curriculum meet Canadian licensing accreditation requirements.",
                  },
                  {
                    step: "03",
                    title: "Map Exams & Placements",
                    desc: "Plan qualifying examinations, clinical rotations, bridging courses, and internship hours ahead of time.",
                  },
                  {
                    step: "04",
                    title: "Plan Visa & Return",
                    desc: "Secure your overseas student visa, followed by your return strategy to Canada with post-graduate pathways.",
                  },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[var(--red)]/30 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xl font-extrabold text-[var(--red)] block mb-3 font-mono">
                        {s.step}
                      </span>
                      <h3 className="text-base font-bold text-[var(--ink)] mb-2">
                        {s.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--mut)] leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div>
                <h3 className="text-2xl font-extrabold text-white mb-2">
                  Ready to plan your international education?
                </h3>
                <p className="text-slate-300 text-sm max-w-lg leading-relaxed">
                  Book a consultation with our experienced educational advisors and licensed Canadian immigration consultants.
                </p>
              </div>
              <div className="flex flex-wrap gap-3.5 flex-shrink-0">
                <Link
                  href="/contact"
                  onClick={(e) => {
                    if (onNavigateToContact) {
                      e.preventDefault();
                      onNavigateToContact();
                    }
                  }}
                  className="px-6 py-3.5 rounded-xl bg-[var(--red)] hover:bg-[var(--red2)] text-white font-bold text-sm shadow-lg shadow-red-500/30 transition-all hover:-translate-y-0.5 no-underline"
                >
                  Plan My Study Abroad &rarr;
                </Link>
                <Link
                  href="/programs"
                  onClick={(e) => {
                    if (onNavigateToProgramsStudy) {
                      e.preventDefault();
                      onNavigateToProgramsStudy();
                    }
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all hover:-translate-y-0.5 no-underline"
                >
                  Explore Study Programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}