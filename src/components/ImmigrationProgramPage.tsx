"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ImmigrationProgram,
  IMMIGRATION_PROGRAM_LIST,
  SPONSORSHIP_PROGRAM_LIST,
  BUSINESS_PROGRAM_LIST,
  STUDY_PROGRAM_LIST,
  SERVICES_PROGRAM_LIST,
  ASYLUM_PROGRAM_LIST,
  ALL_PROGRAM_LIST,
} from "@/data/immigrationPrograms";

interface Props {
  program: ImmigrationProgram;
}

export default function ImmigrationProgramPage({ program }: Props) {
  const isWork = program.slug === "work-visa";
  const isBusiness = program.category === "business";
  const isStudy = program.category === "study";
  const isServices = !isWork && program.category === "services";
  const isSponsorship = program.category === "sponsorship";
  const isAsylum = program.category === "asylum" || program.slug === "refugee-and-asylum";

  const parentLabel = isAsylum
    ? "Asylum & Refugee"
    : isSponsorship
    ? "Sponsorship"
    : isWork
    ? "Work in Canada"
    : isServices
    ? "Visitor Visa"
    : isStudy
    ? "Study Visa"
    : isBusiness
    ? "Business"
    : "Immigrate";

  const parentUrl = isAsylum
    ? "https://suncoreimmigration.com/refugee-and-asylum"
    : isSponsorship
    ? "https://suncoreimmigration.com/spousal-sponsorship"
    : isWork
    ? "https://suncoreimmigration.com/work-visa"
    : isServices
    ? "https://suncoreimmigration.com/visitor-visa"
    : isStudy
    ? "https://suncoreimmigration.com/study-in-canada"
    : isBusiness
    ? "https://suncoreimmigration.com/start-up-visa"
    : "https://suncoreimmigration.com/#programs";

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryParam = isAsylum
    ? "asylum"
    : isSponsorship
    ? "family"
    : isWork
    ? "work"
    : isServices
    ? "visit"
    : isStudy
    ? "study"
    : isBusiness
    ? "business"
    : "pr";

  const parentLinkHref = `/#programs?category=${categoryParam}`;

  const otherPrograms = (
    isSponsorship
      ? [...SPONSORSHIP_PROGRAM_LIST, ...IMMIGRATION_PROGRAM_LIST, ...BUSINESS_PROGRAM_LIST, ...STUDY_PROGRAM_LIST, ...SERVICES_PROGRAM_LIST]
      : isServices
      ? [...SERVICES_PROGRAM_LIST, ...IMMIGRATION_PROGRAM_LIST, ...SPONSORSHIP_PROGRAM_LIST, ...STUDY_PROGRAM_LIST, ...BUSINESS_PROGRAM_LIST]
      : isStudy
      ? [...STUDY_PROGRAM_LIST, ...SPONSORSHIP_PROGRAM_LIST, ...SERVICES_PROGRAM_LIST, ...BUSINESS_PROGRAM_LIST, ...IMMIGRATION_PROGRAM_LIST]
      : isBusiness
      ? [...BUSINESS_PROGRAM_LIST, ...SPONSORSHIP_PROGRAM_LIST, ...SERVICES_PROGRAM_LIST, ...STUDY_PROGRAM_LIST, ...IMMIGRATION_PROGRAM_LIST]
      : [...IMMIGRATION_PROGRAM_LIST, ...SPONSORSHIP_PROGRAM_LIST, ...SERVICES_PROGRAM_LIST, ...STUDY_PROGRAM_LIST, ...BUSINESS_PROGRAM_LIST]
  ).filter(
    (p) =>
      p.slug !== program.slug &&
      p.slug !== "provisional-program" &&
      p.slug !== "study-visa" &&
      p.slug !== "study-in-australia" &&
      p.slug !== "naturalization-services" &&
      p.slug !== "child-and-adopted-child-sponsorship" &&
      p.slug !== "parent-and-grandparent-sponsorship"
  );

  // Generate BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://suncoreimmigration.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: parentLabel,
        item: parentUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: program.title,
        item: `https://suncoreimmigration.com/${program.slug}/`,
      },
    ],
  };

  // Generate FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: program.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // Generate Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: program.title,
    provider: {
      "@type": "LegalService",
      name: "Suncore Immigration Solutions",
      url: "https://suncoreimmigration.com",
      telephone: "+1-587-306-2066",
      email: "info@suncoreimmigration.com",
    },
    description: program.metaDescription,
    serviceType: "Canadian Immigration Consultation",
    areaServed: ["Canada", "Pakistan", "India", "Worldwide"],
  };

  return (
    <>
      {/* Schema.org Microdata for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <article className="min-h-screen">
        {/* Page Hero Header */}
        <header className="ph">
          <div className="suncore-w">
            {/* Breadcrumbs with Back to Programs */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] font-medium"
              >
                <Link href="/" className="hover:text-[var(--red)] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <a
                  href="/#programs"
                  onClick={(e) => {
                    e.preventDefault();
                    if (typeof window !== "undefined") {
                      sessionStorage.setItem("suncore_program_filter", "all");
                    }
                    window.location.href = "/#programs";
                  }}
                  className="hover:text-[var(--red)] transition-colors"
                >
                  Programs
                </a>
                <span>/</span>
                <a
                  href={parentLinkHref}
                  onClick={(e) => {
                    e.preventDefault();
                    if (typeof window !== "undefined") {
                      sessionStorage.setItem("suncore_program_filter", categoryParam);
                    }
                    window.location.href = parentLinkHref;
                  }}
                  className="hover:text-[var(--red)] transition-colors"
                >
                  {parentLabel}
                </a>
                <span>/</span>
                <span className="text-[var(--ink)] font-semibold truncate max-w-[200px] sm:max-w-none">
                  {program.shortTitle}
                </span>
              </nav>

              <a
                href={parentLinkHref}
                onClick={(e) => {
                  e.preventDefault();
                  if (typeof window !== "undefined") {
                    sessionStorage.setItem("suncore_program_filter", categoryParam);
                  }
                  window.location.href = parentLinkHref;
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--red)] hover:underline bg-red-50 hover:bg-red-100/70 border border-red-200/60 px-3.5 py-1.5 rounded-full transition-colors"
              >
                <span>&larr;</span>
                <span>Back to {parentLabel}</span>
              </a>
            </div>

            <span className="suncore-ey">{program.badge}</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-4 leading-tight">
              {program.headline}
            </h1>
            <p className="text-base md:text-lg text-[var(--mut)] max-w-3xl leading-relaxed !mb-8">
              {program.subtitle}
            </p>

            {/* Quick Hero Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mt-8 md:mt-10">
              <a href="/#contact" className="suncore-btn">
                Book Free Assessment &rarr;
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=15873062066"
                target="_blank"
                rel="noopener noreferrer"
                className="suncore-btn suncore-btn-o inline-flex items-center gap-2"
              >
                <Image
                  src="/images/whatsapp.png"
                  alt="WhatsApp"
                  width={18}
                  height={18}
                  className="object-contain"
                />
                <span>WhatsApp an RCIC</span>
              </a>
            </div>
          </div>
        </header>

        {/* Quick Snapshot Matrix */}
        <section className="bg-[var(--soft)] border-b border-[var(--line)] py-10 md:py-14">
          <div className="suncore-w">
            <h2 className="!text-sm sm:!text-base md:!text-lg font-extrabold uppercase tracking-wider text-[var(--red)] !leading-relaxed !mb-5 md:!mb-7 block">
              Program Snapshot &amp; Key Metrics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="suncore-c !p-4">
                <span className="text-xs font-bold text-[var(--mut)] block mb-1">
                  Program Type
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {program.snapshot.programType}
                </span>
              </div>
              <div className="suncore-c !p-4">
                <span className="text-xs font-bold text-[var(--mut)] block mb-1">
                  Processing Route
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {program.snapshot.processingRoute}
                </span>
              </div>
              <div className="suncore-c !p-4">
                <span className="text-xs font-bold text-[var(--mut)] block mb-1">
                  Min Language
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {program.snapshot.minLanguageCLB}
                </span>
              </div>
              <div className="suncore-c !p-4">
                <span className="text-xs font-bold text-[var(--mut)] block mb-1">
                  Work Experience
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {program.snapshot.workExperience}
                </span>
              </div>
              <div className="suncore-c !p-4 col-span-2 md:col-span-1">
                <span className="text-xs font-bold text-[var(--mut)] block mb-1">
                  Settlement Funds
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {program.snapshot.settlementFunds}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content & Sidebar Layout */}
        <div className="suncore-w py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Primary Content (2 Columns) */}
            <div className="lg:col-span-2 space-y-10">
              {/* Introduction Section */}
              <section>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] mb-4">
                  Overview & Strategic Pathway
                </h2>
                {program.introParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-base text-[var(--mut)] leading-relaxed mb-4"
                  >
                    {para}
                  </p>
                ))}

                {/* Key Benefits / Highlights Box */}
                <div className="res !mt-6">
                  <h3 className="text-lg font-bold text-[var(--ink)] mb-3 flex items-center gap-2">
                    <span className="text-[var(--red)]">★</span> Key Program Advantages
                  </h3>
                  <ul className="space-y-2">
                    {program.keyHighlights.map((hl, idx) => (
                      <li
                        key={idx}
                        className="text-sm md:text-base text-[var(--ink)] flex items-start gap-2.5"
                      >
                        <span className="text-green-600 font-bold">✔</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Requirements & Eligibility Cards */}
              <section>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] mb-6">
                  Eligibility Criteria & Mandatory Requirements
                </h2>
                <div className="space-y-6">
                  {program.requirements.map((req, idx) => (
                    <div
                      key={idx}
                      className="suncore-c hover:!transform-none hover:!border-[var(--line)]"
                    >
                      <h3 className="text-xl font-bold text-[var(--ink)] mb-2">
                        {req.title}
                      </h3>
                      <p className="text-sm text-[var(--mut)] leading-relaxed mb-4">
                        {req.description}
                      </p>
                      <ul className="space-y-2 border-t border-[var(--line)] pt-3">
                        {req.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="text-sm text-[var(--ink)] flex items-start gap-2.5"
                          >
                            <span className="text-[var(--red)] font-bold mt-0.5">•</span>
                            <span className="leading-relaxed">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Additional Specific Sections (if any, like Family Class, RNIP communities, etc.) */}
              {program.additionalSections &&
                program.additionalSections.map((sec, idx) => (
                  <section key={idx} className="warn !p-6 rounded-2xl">
                    <h3 className="text-xl font-bold text-[var(--ink)] mb-3">
                      {sec.title}
                    </h3>
                    <p className="text-sm text-[var(--mut)] leading-relaxed mb-3">
                      {sec.content}
                    </p>
                    {sec.list && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                        {sec.list.map((item, lIdx) => (
                          <li
                            key={lIdx}
                            className="text-sm font-semibold text-[var(--ink)] flex items-center gap-2"
                          >
                            <span className="text-[var(--red)]">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

              {/* 4-Step Roadmap */}
              <section>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] mb-6">
                  Step-by-Step Application Process
                </h2>
                <div className="suncore-steps">
                  {program.processSteps.map((step, idx) => (
                    <div key={idx} className="suncore-sp">
                      <h3 className="font-bold text-[var(--ink)] mt-1 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[var(--mut)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Regulatory CICC Accreditation Callout */}
              <div className="res !border-l-4 !border-l-green-600 bg-green-50/40 dark:bg-green-950/20">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/flag.png"
                    alt="Canada"
                    width={24}
                    height={24}
                    className="object-contain mt-1"
                  />
                  <div>
                    <h4 className="font-bold text-[var(--ink)] text-base mb-1">
                      Licensed Representation by RCIC Arisha Azib (Licence R531818)
                    </h4>
                    <p className="text-sm text-[var(--mut)] leading-relaxed mb-0">
                      As a regulated member of the College of Immigration and
                      Citizenship Consultants (CICC), Suncore Immigration provides
                      legally authorized Canadian immigration advocacy, ensuring zero
                      costly oversights, verified NOC matchings, and rapid file processing.
                    </p>
                  </div>
                </div>
              </div>

              {/* Accordion FAQ Section */}
              <section>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {program.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-slate-200/90 rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-xs hover:border-[var(--red)]/40"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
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
              </section>
            </div>

            {/* Sticky Sidebar (1 Column) */}
            <aside className="space-y-6 lg:sticky lg:top-24">
              {/* Direct Reach / Consultation Card */}
              <div className="suncore-c border-2 !border-[var(--red)] shadow-lg !p-6">
                <span className="suncore-ey">Direct RCIC Assistance</span>
                <h3 className="text-xl font-extrabold text-[var(--ink)] mb-3">
                  Have questions about {program.shortTitle}?
                </h3>
                <p className="text-sm text-[var(--mut)] mb-6 leading-relaxed">
                  Our licensed consultants evaluate your profile against current
                  IRCC draw benchmarks and guide you step by step.
                </p>

                <div className="space-y-3 mb-6">
                  <a
                    href="https://api.whatsapp.com/send?phone=15873062066"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-bold text-sm hover:opacity-90 transition-opacity"
                  >
                    <Image
                      src="/images/whatsapp.png"
                      alt="WhatsApp"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                    <span>Chat on WhatsApp (+1-587-306-2066)</span>
                  </a>

                  <a
                    href="tel:+15873062066"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[var(--soft)] border border-[var(--line)] text-[var(--ink)] font-bold text-sm hover:text-[var(--red)] transition-colors"
                  >
                    <Image
                      src="/images/phone.png"
                      alt="Phone"
                      width={18}
                      height={18}
                      className="object-contain"
                    />
                    <span>Call Canada: +1 587 306 2066</span>
                  </a>

                  <a
                    href="mailto:info@suncoreimmigration.com"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[var(--soft)] border border-[var(--line)] text-[var(--ink)] font-bold text-sm hover:text-[var(--red)] transition-colors"
                  >
                    <Image
                      src="/images/email.png"
                      alt="Email"
                      width={18}
                      height={18}
                      className="object-contain"
                    />
                    <span>info@suncoreimmigration.com</span>
                  </a>
                </div>

                <a
                  href="/#contact"
                  className="suncore-btn block w-full text-center"
                >
                  Request Assessment &rarr;
                </a>
              </div>

              {/* Other Immigration Programs Navigation */}
              <div className="suncore-c !p-6">
                <h3 className="text-base font-bold text-[var(--ink)] mb-4 pb-2 border-b border-[var(--line)]">
                  Explore Other Immigration Programs
                </h3>
                <nav className="space-y-2">
                  {otherPrograms.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/${p.slug}`}
                      className="block text-sm font-semibold text-[var(--mut)] hover:text-[var(--red)] hover:translate-x-1 transition-all py-1.5"
                    >
                      &rarr; {p.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>

        {/* Global Bottom CTA */}
        <section className="suncore-s !py-12 bg-[var(--soft)] border-t border-[var(--line)]">
          <div className="suncore-w">
            <div className="suncore-cta suncore-rv text-center">
              <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4">
                Begin Your Journey under {program.shortTitle}
              </h2>
              <p className="text-white/90 max-w-xl mx-auto mb-6">
                Get an expert assessment from our licensed Canadian team. We
                review your credentials and map out your optimal immigration route.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/#contact" className="suncore-btn !bg-white !text-[var(--red)]">
                  Get Free Assessment &rarr;
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=15873062066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="suncore-btn suncore-btn-o !border-white !text-white"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
