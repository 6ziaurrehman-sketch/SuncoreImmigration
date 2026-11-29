"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/faq";
import Link from "next/link";

export default function ConsultantFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First FAQ open by default

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="suncore-s" id="about">
      <div className="suncore-w suncore-two">
        {/* Left: Consultant Profile */}
        <div>
          <span className="suncore-ey suncore-rv">Your consultant</span>
          <h2 className="suncore-rv">
            Licensed advice.
            <br />
            <span className="suncore-r">Personal attention.</span>
          </h2>
          <p className="suncore-lead suncore-rv">
            RCIC Arisha Azib studied immigration law, policy and procedures at the
            University of British Columbia and business management at SAIT in
            Alberta.
          </p>
          <div className="suncore-bd suncore-rv">
            <span>🛡 Licensed RCIC</span>
            <span>🤝 CAPIC member</span>
            <span>🌍 World Citizenship Council</span>
          </div>
          <p className="suncore-rv" style={{ marginTop: "24px" }}>
            <Link href="/about-us" className="suncore-btn">
              Meet the team &rarr;
            </Link>
          </p>
        </div>

        {/* Right: Frequently Asked Questions */}
        <div id="faq" className="space-y-3">
          <h2 className="suncore-rv text-2xl font-bold mb-4">
            Straight answers
          </h2>
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200/90 rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-xs hover:border-[var(--red)]/40"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-[var(--ink)] hover:text-[var(--red)] transition-colors gap-3 select-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-[0.95rem] leading-snug">{faq.question}</span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-red-50 text-[var(--red)] rotate-180"
                        : "bg-slate-100 text-slate-500 rotate-0"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-1 text-sm text-[var(--mut)] leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
