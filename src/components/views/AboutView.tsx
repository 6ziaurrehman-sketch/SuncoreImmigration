"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface AboutViewProps {
  isActive?: boolean;
}

const SERVICES_LIST = [
  {
    title: "Study Permit (Canada)",
    desc: "Admissions to premier Canadian DLIs, Student Direct Stream (SDS) fast-track, and up to 3-year PGWP.",
    slug: "study-in-canada",
    tag: "Education",
  },
  {
    title: "Work Permit (Canada)",
    desc: "Temporary Foreign Worker Program (TFWP), LMIA compliance, and LMIA-exempt IMP work permits.",
    slug: "work-visa",
    tag: "Employment",
  },
  {
    title: "Family Sponsorship",
    desc: "Spousal, common-law, dependent child, and parent/grandparent permanent residency sponsorship.",
    slug: "spousal-sponsorship",
    tag: "Family",
  },
  {
    title: "Business Immigration",
    desc: "Start-Up Visa (SUV), designated angel/VC funding, and provincial PNP entrepreneur streams.",
    slug: "start-up-visa",
    tag: "Business",
  },
  {
    title: "Express Entry",
    desc: "Federal Skilled Worker (FSWP), Canadian Experience Class (CEC), and Federal Skilled Trades (FSTP).",
    slug: "express-entry",
    tag: "Federal PR",
  },
  {
    title: "Provincial Nominee Program (PNP)",
    desc: "Province-specific nomination streams across Ontario, BC, Alberta, Saskatchewan, and Manitoba.",
    slug: "provincial-nominee-program",
    tag: "Provincial PR",
  },
  {
    title: "Documentation & Naturalization",
    desc: "Canadian citizenship applications (3 in 5 years), PR card renewals, visa extensions, and GCMS notes.",
    slug: "documentation-and-naturalization-services",
    tag: "Legal Status",
  },
  {
    title: "LMIA Services for Employers",
    desc: "Comprehensive Labor Market Impact Assessment (ESDC) filings and foreign talent compliance.",
    slug: "work-visa",
    tag: "Employer",
  },
  {
    title: "Study Visa for Australia & Europe",
    desc: "University admissions across the UK, Germany, France, Italy, and Australian Subclass 500 visas.",
    slug: "study-in-europe",
    tag: "Global Study",
  },
  {
    title: "Hong Kong Immigration Stream",
    desc: "Dedicated Canadian pathways (Stream A & Stream B) for Hong Kong SAR and BNO passport holders.",
    slug: "hong-kong-to-canada",
    tag: "Special Policy",
  },
  {
    title: "Visitor Visa & Super Visa",
    desc: "Single and 10-year multiple-entry tourist visas, plus 10-year Super Visas for parents and grandparents.",
    slug: "visitor-visa",
    tag: "Travel & Family",
  },
  {
    title: "Atlantic Immigration Program (AIP)",
    desc: "Employer-driven direct permanent residency pathway for New Brunswick, Nova Scotia, PEI, and NL.",
    slug: "atlantic-immigration-program",
    tag: "Regional PR",
  },
  {
    title: "Agri-Food Pilot Stream",
    desc: "Specialized direct PR pathways for experienced workers in meat processing, greenhouse, and farming.",
    slug: "agri-food-immigration-program",
    tag: "Industry",
  },
  {
    title: "Spousal Open Work Permit (SOWP)",
    desc: "Open work permits for spouses of international students, skilled workers, and inland PR applicants.",
    slug: "spousal-sponsorship",
    tag: "Work Rights",
  },
  {
    title: "Caregiver & Special Streams",
    desc: "Dedicated Home Child Care Provider and Home Support Worker pathways leading to direct PR.",
    slug: "permanent-residence",
    tag: "Caregiver",
  },
];

export default function AboutView({ isActive = true }: AboutViewProps) {
  return (
    <div id="v-about" className={`v ${isActive ? "on" : ""}`}>
      {/* Page Hero Header */}
      <div className="ph bg-[var(--soft)] py-12 md:py-16 border-b border-[var(--line)]">
        <div className="suncore-w">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-4 font-medium"
          >
            <Link href="/" className="hover:text-[var(--red)] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--ink)] font-semibold">About Us</span>
          </nav>

          <span className="suncore-ey inline-flex items-center gap-2">
            <Image
              src="/images/flag.png"
              alt="Canada"
              width={16}
              height={16}
              className="object-contain"
            />
            Licensed Canadian Immigration Consultancy • Calgary, Alberta
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--ink)] tracking-tight mt-3 mb-4 leading-[1.12]">
            Bringing the World <span className="text-[var(--red)]">To You!</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[var(--mut)] max-w-3xl leading-relaxed mb-8">
            If you are someone looking to invest in your prosperous future, equal job opportunities,
            and a stable life, then choosing Suncore Immigration Solutions is your trusted move! We
            are here to bring the world to your doorstep by providing quality immigration services,
            student permits, business visas, and family sponsorship.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/#contact"
              className="bg-[#d80621] hover:bg-[#a30417] text-white font-bold px-6 py-3.5 rounded-xl shadow-[0_10px_26px_rgba(216,6,33,0.3)] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2 text-sm sm:text-base"
            >
              Book a Session Now &rarr;
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=15873062066"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--card)] hover:bg-[var(--soft)] text-[var(--ink)] font-bold px-5 py-3.5 rounded-xl border border-[var(--line)] shadow-sm hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
            >
              <Image
                src="/images/whatsapp.png"
                alt="WhatsApp"
                width={18}
                height={18}
                className="object-contain"
              />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* About the Firm Overview Section */}
      <section className="py-14 md:py-20 bg-[var(--bg)]">
        <div className="suncore-w">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                About the Firm
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight">
                Global Immigration Services, Rooted in Calgary, Canada
              </h2>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                <strong>Suncore Immigration Solutions</strong> is based in Calgary, Alberta, Canada, and
                proudly offers legal immigration and visa services around the world. We specialize in
                guiding individuals and families from different parts of the world—including Pakistan,
                India, Dubai, the Philippines, Nepal, and across all of Asia—to Canada, as well as to
                destinations such as Australia and Europe.
              </p>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                Whether you are seeking skilled permanent residence, study permits, investor and
                entrepreneur streams, or family reunification, we work diligently to ensure you stay
                100% compliant with all immigration laws and statutory policies of foreign lands,
                especially Canada, Australia, and the USA.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--line)]">
                <div className="p-4 rounded-xl bg-[var(--soft)] border border-[var(--line)]">
                  <span className="block text-2xl font-extrabold text-[var(--red)]">R531818</span>
                  <span className="text-xs font-semibold text-[var(--mut)]">CICC Licensed RCIC</span>
                </div>
                <div className="p-4 rounded-xl bg-[var(--soft)] border border-[var(--line)]">
                  <span className="block text-2xl font-extrabold text-[var(--ink)]">Calgary</span>
                  <span className="text-xs font-semibold text-[var(--mut)]">Alberta HQ Office</span>
                </div>
                <div className="p-4 rounded-xl bg-[var(--soft)] border border-[var(--line)] col-span-2 sm:col-span-1">
                  <span className="block text-2xl font-extrabold text-[var(--ink)]">100%</span>
                  <span className="text-xs font-semibold text-[var(--mut)]">Statutory Compliance</span>
                </div>
              </div>
            </div>

            {/* RCIC Verification Box */}
            <div className="lg:col-span-5">
              <div className="p-8 rounded-2xl bg-[var(--soft)] border-2 border-[var(--line)] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--red)]/5 rounded-full -mr-16 -mt-16 pointer-events-none" />
                <div className="flex items-center gap-3 mb-5">
                  <Image
                    src="/images/flag.png"
                    alt="Canada"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink)] leading-tight">
                      RCIC Arisha Azib
                    </h3>
                    <span className="text-xs font-semibold text-[var(--red)]">
                      Licence Number: R531818
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[var(--mut)] leading-relaxed mb-5">
                  A licensed Canadian immigration consultant with formal immigration law, policy, and
                  procedures training from the <strong>University of British Columbia (UBC)</strong> and
                  a business management background from <strong>SAIT in Alberta</strong>.
                </p>

                <div className="space-y-2.5 text-xs font-semibold text-[var(--ink)] mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--red)]">✔</span>
                    <span>College of Immigration and Citizenship Consultants (CICC)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--red)]">✔</span>
                    <span>Canadian Association of Professional Immigration Consultants (CAPIC)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--red)]">✔</span>
                    <span>World Citizenship Council Member</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[var(--card)] border border-[var(--line)] text-xs text-[var(--mut)]">
                  <span className="font-bold text-[var(--ink)] block mb-1">Verify Before You Trust:</span>
                  You can confirm any licensed consultant on the public register of the College of
                  Immigration and Citizenship Consultants (CICC) using licence <strong>R531818</strong>.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Do We Offer? Services Section */}
      <section className="py-14 md:py-20 bg-[var(--soft)]/60 border-y border-[var(--line)]">
        <div className="suncore-w">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
              Comprehensive Immigration Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-3">
              What Do We Offer?
            </h2>
            <p className="text-base text-[var(--mut)] leading-relaxed">
              Our consultants offer a complete range of services covering everything from permanent
              residency and business immigration to travel and student visas at competitive, transparent
              pricing. We deal with the complex legalities and carefully study each profile to offer
              tailored, viable solutions for every applicant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_LIST.map((service, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--line)] hover:border-[var(--red)]/40 hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold text-[var(--red)] uppercase tracking-wider bg-[var(--soft)] px-2.5 py-1 rounded-full">
                      {service.tag}
                    </span>
                    <span className="text-xs font-bold text-[var(--mut)] opacity-50">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[var(--mut)] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[var(--line)]/60">
                  <Link
                    href={`/${service.slug}`}
                    className="text-xs font-bold text-[var(--red)] hover:text-[var(--red2)] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Learn details</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-center text-[var(--mut)] mt-10">
            And the list continues—because Suncore is dedicated to assisting you in every way possible
            and helping you navigate the immigration journey with ease!
          </p>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-14 md:py-20 bg-[var(--bg)]">
        <div className="suncore-w">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 md:p-10 rounded-2xl bg-[var(--soft)] border border-[var(--line)] relative overflow-hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                Our Foundation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-4">
                Our Mission
              </h2>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                With the mission to make the process of immigration as <strong>safe, seamless, and reliable</strong> as
                possible, we strive to maximize your chances of moving to your dream country and assist
                you with study, work, business, or travel visa purposes. We eliminate guesswork by
                applying meticulous statutory review to every application.
              </p>
            </div>

            <div className="p-8 md:p-10 rounded-2xl bg-[var(--soft)] border border-[var(--line)] relative overflow-hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                Core Principles
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-4">
                Our Values
              </h2>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                We value <strong>our customer experience and their peace of mind</strong> above everything else.
                We ensure that through our quality consultancy, you have every resource and fact at your
                disposal to successfully achieve your goals of living in a foreign land, excelling in
                your career, and building a prosperous life you love.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team & Result-Driven Approach */}
      <section className="py-14 md:py-20 bg-[var(--soft)]/50 border-t border-[var(--line)]">
        <div className="suncore-w">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--line)] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                Experienced Counsel
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-4">
                Our Team
              </h2>
              <p className="text-base text-[var(--mut)] leading-relaxed mb-4">
                The professional team at Suncore has accumulated years of extensive experience working
                across diverse immigration agencies and navigating complex individual visa and
                permanent residency cases.
              </p>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                We have made considerable contributions to the successful immigration and relocation of
                families, students, entrepreneurs, and skilled job-seekers across the globe. We are
                dedicated to making your dreams come alive with commendable consultancy that shapes a
                brighter future.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--line)] shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                Outcome-Focused Legal Practice
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] tracking-tight mt-2 mb-4">
                Result-Driven Approach
              </h2>
              <p className="text-base text-[var(--mut)] leading-relaxed mb-4">
                Suncore is fundamentally <strong>result-oriented</strong>. Our ultimate commitment is to provide
                you with legal consultancy that stands up to all your expectations.
              </p>
              <p className="text-base text-[var(--mut)] leading-relaxed">
                After thoroughly analyzing your background, qualifications, and goals, we design viable,
                individualized strategies that specifically work for your case. At the end of the day,
                we ensure you receive what you came to us for: dependable, honest, and successful
                immigration guidance!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-14 md:py-16 bg-[#1c2230] text-white">
        <div className="suncore-w text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs font-bold px-3 py-1 rounded-full mb-4">
            <Image
              src="/images/flag.png"
              alt="Canada"
              width={16}
              height={16}
              className="object-contain"
            />
            Start Your Canadian Journey Today
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ready to Build Your Future in Canada?
          </h2>
          <p className="text-base text-[#cbd5e1] leading-relaxed mb-8">
            Speak directly with our licensed Canadian immigration team. We evaluate your profile,
            advise on optimal pathways, and guide you through every milestone.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/#contact"
              className="bg-[#d80621] hover:bg-[#a30417] text-white font-bold px-7 py-3.5 rounded-xl shadow-[0_10px_26px_rgba(216,6,33,0.3)] hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
            >
              Book Consultation Now &rarr;
            </a>
            <a
              href="tel:+15873062066"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3.5 rounded-xl border border-white/20 hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
            >
              <Image
                src="/images/phone.png"
                alt="Phone"
                width={16}
                height={16}
                className="object-contain"
              />
              <span>Call +1-587-306-2066</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
