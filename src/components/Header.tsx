"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IMMIGRATION_PROGRAM_LIST,
  SPONSORSHIP_PROGRAM_LIST,
  BUSINESS_PROGRAM_LIST,
  STUDY_PROGRAM_LIST,
  SERVICES_PROGRAM_LIST,
} from "@/data/immigrationPrograms";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [immigrateDropdownOpen, setImmigrateDropdownOpen] = useState(false);
  const [mobileImmigrateOpen, setMobileImmigrateOpen] = useState(false);
  const [sponsorshipDropdownOpen, setSponsorshipDropdownOpen] = useState(false);
  const [mobileSponsorshipOpen, setMobileSponsorshipOpen] = useState(false);
  const [businessDropdownOpen, setBusinessDropdownOpen] = useState(false);
  const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false);
  const [studyDropdownOpen, setStudyDropdownOpen] = useState(false);
  const [mobileStudyOpen, setMobileStudyOpen] = useState(false);
  const [otherServicesDropdownOpen, setOtherServicesDropdownOpen] = useState(false);
  const [mobileOtherServicesOpen, setMobileOtherServicesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const sponsorshipDropdownRef = useRef<HTMLDivElement>(null);
  const businessDropdownRef = useRef<HTMLDivElement>(null);
  const studyDropdownRef = useRef<HTMLDivElement>(null);
  const otherServicesDropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<Record<string, NodeJS.Timeout>>({});
  const pathname = usePathname();

  const handleOpenDropdown = (menu: string) => {
    if (closeTimeoutRef.current[menu]) {
      clearTimeout(closeTimeoutRef.current[menu]);
      delete closeTimeoutRef.current[menu];
    }
    if (menu === "immigrate") setImmigrateDropdownOpen(true);
    else if (menu === "sponsorship") setSponsorshipDropdownOpen(true);
    else if (menu === "business") setBusinessDropdownOpen(true);
    else if (menu === "study") setStudyDropdownOpen(true);
    else if (menu === "otherServices") setOtherServicesDropdownOpen(true);
  };

  const handleCloseDropdown = (menu: string) => {
    if (closeTimeoutRef.current[menu]) {
      clearTimeout(closeTimeoutRef.current[menu]);
    }
    closeTimeoutRef.current[menu] = setTimeout(() => {
      if (menu === "immigrate") setImmigrateDropdownOpen(false);
      else if (menu === "sponsorship") setSponsorshipDropdownOpen(false);
      else if (menu === "business") setBusinessDropdownOpen(false);
      else if (menu === "study") setStudyDropdownOpen(false);
      else if (menu === "otherServices") setOtherServicesDropdownOpen(false);
      delete closeTimeoutRef.current[menu];
    }, 180);
  };

  // Determine active navigation state based on path and hash
  useEffect(() => {
    if (
      pathname.includes("/free-assessment") ||
      pathname.includes("/assessment") ||
      pathname.includes("/students") ||
      pathname.includes("/visitor-visa-assessment") ||
      pathname.includes("/family-sponsorship-assessment")
    ) {
      setActiveNav("assessment");
      return;
    }
    if (pathname.includes("/about")) {
      setActiveNav("about");
      return;
    }
    if (pathname.includes("/contact")) {
      setActiveNav("contact");
      return;
    }
    if (pathname.includes("/book-a-consultation") || pathname.includes("/consultation")) {
      setActiveNav("consultation");
      return;
    }
    if (pathname.startsWith("/news")) {
      setActiveNav("news");
      return;
    }
    if (pathname.startsWith("/blog") || pathname.startsWith("/blogs")) {
      setActiveNav("blogs");
      return;
    }

    const isSponsorshipPage =
      SPONSORSHIP_PROGRAM_LIST.some(
        (p) => pathname === `/${p.slug}` || pathname === `/${p.slug}/`
      ) ||
      pathname === "/child-and-adopted-child-sponsorship" ||
      pathname === "/child-and-adopted-child-sponsorship/" ||
      pathname === "/parent-and-grandparent-sponsorship" ||
      pathname === "/parent-and-grandparent-sponsorship/";

    if (isSponsorshipPage) {
      setActiveNav("sponsorship");
      return;
    }

    const isServicesPage =
      SERVICES_PROGRAM_LIST.some(
        (p) => pathname === `/${p.slug}` || pathname === `/${p.slug}/`
      ) ||
      pathname === "/naturalization-services" ||
      pathname === "/naturalization-services/";

    if (isServicesPage) {
      setActiveNav("other-services");
      return;
    }

    const isStudyPage =
      STUDY_PROGRAM_LIST.some(
        (p) => pathname === `/${p.slug}` || pathname === `/${p.slug}/`
      ) ||
      pathname === "/study-visa" ||
      pathname === "/study-visa/" ||
      pathname === "/study-in-australia" ||
      pathname === "/study-in-australia/";

    if (isStudyPage) {
      setActiveNav("study");
      return;
    }

    const isBusinessPage =
      BUSINESS_PROGRAM_LIST.some(
        (p) => pathname === `/${p.slug}` || pathname === `/${p.slug}/`
      ) ||
      pathname === "/provisional-program" ||
      pathname === "/provisional-program/";

    if (isBusinessPage) {
      setActiveNav("business");
      return;
    }

    const isProgramPage = IMMIGRATION_PROGRAM_LIST.some(
      (p) => pathname === `/${p.slug}` || pathname === `/${p.slug}/`
    );

    if (isProgramPage) {
      setActiveNav("immigrate");
      return;
    }

    const handleHash = () => {
      const h = (window.location.hash || "#home").replace("#", "");
      if (h === "contact" || h === "assessment" || h === "offices") {
        setActiveNav("contact");
      } else if (["home", "about"].includes(h)) {
        setActiveNav(h);
      } else {
        setActiveNav("home");
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [pathname]);

  // Click outside to close desktop dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setImmigrateDropdownOpen(false);
      }
      if (
        sponsorshipDropdownRef.current &&
        !sponsorshipDropdownRef.current.contains(event.target as Node)
      ) {
        setSponsorshipDropdownOpen(false);
      }
      if (
        businessDropdownRef.current &&
        !businessDropdownRef.current.contains(event.target as Node)
      ) {
        setBusinessDropdownOpen(false);
      }
      if (
        studyDropdownRef.current &&
        !studyDropdownRef.current.contains(event.target as Node)
      ) {
        setStudyDropdownOpen(false);
      }
      if (
        otherServicesDropdownRef.current &&
        !otherServicesDropdownRef.current.contains(event.target as Node)
      ) {
        setOtherServicesDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      Object.values(closeTimeoutRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="suncore-topbar bg-[#1c2230] text-[#cbd5e1] text-xs py-2 border-b border-gray-800">
        <div className="suncore-w flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="tel:+15873062066"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Call Canada office"
            >
              <Image src="/images/flag.png" alt="Canada" width={18} height={18} className="object-contain" />
              <Image src="/images/phone.png" alt="Phone" width={14} height={14} className="object-contain" />
              <span>+1-587-306-2066</span>
            </a>
            <span className="opacity-30" aria-hidden="true">|</span>
            <a
              href="tel:03041114480"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Call Pakistan office"
            >
              <Image src="/images/phone.png" alt="Phone" width={14} height={14} className="object-contain" />
              <span>🇵🇰 UAN: 0304-111-4480</span>
            </a>
            <span className="opacity-30" aria-hidden="true">|</span>
            <a
              href="mailto:info@suncoreimmigration.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Send email"
            >
              <Image src="/images/email.png" alt="Email" width={14} height={14} className="object-contain" />
              <span>info@suncoreimmigration.com</span>
            </a>
            <span className="opacity-30" aria-hidden="true">|</span>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Latest Immigration News"
            >
              <Image src="/images/news.png" alt="News" width={18} height={18} className="object-contain w-[18px] h-[18px]" />
              <span className="font-medium">News</span>
            </Link>
          </div>
          <a
            href="https://api.whatsapp.com/send?phone=15873062066"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#4ade80] hover:text-[#86efac] font-bold transition-colors"
            aria-label="Contact us on WhatsApp"
          >
            <Image src="/images/whatsapp.png" alt="WhatsApp" width={16} height={16} className="object-contain" />
            <span>WhatsApp us</span>
          </a>
        </div>
      </div>

      {/* Main Website Header Navigation Matching Image 1 */}
      <header className="sticky top-0 z-40 bg-[var(--bg)] border-b border-[var(--line)] backdrop-blur-md">
        <div className="suncore-w flex items-center justify-between h-[76px] sm:h-[80px]">
          {/* Logo */}
          <Link
            href="/#home"
            className="flex items-center text-decoration-none group outline-none py-1"
            aria-label="Suncore Immigration Homepage"
          >
            <Image
              src="/logo.png"
              alt="Suncore Immigration"
              width={180}
              height={60}
              priority
              className="h-12 sm:h-14 lg:h-[58px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            id="nav"
            className="hidden xl:flex items-center gap-1 2xl:gap-1.5"
            aria-label="Primary navigation"
          >
            <Link
              href="/#home"
              className={`text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none select-none ${
                activeNav === "home"
                  ? "border-[1.5px] border-[var(--ink)] text-[var(--ink)] font-bold px-3 py-1.5 rounded-full"
                  : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
              }`}
            >
              Home
            </Link>

            {/* Immigrate Tab with Rich Animated Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => handleOpenDropdown("immigrate")}
              onMouseLeave={() => handleCloseDropdown("immigrate")}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none cursor-pointer ${
                  activeNav === "immigrate" || immigrateDropdownOpen
                    ? "border-[1.5px] border-[var(--ink)] text-[var(--red)] font-bold px-3 py-1.5 rounded-full"
                    : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
                }`}
                onClick={() => setImmigrateDropdownOpen(!immigrateDropdownOpen)}
                aria-expanded={immigrateDropdownOpen}
                aria-haspopup="true"
              >
                <span>Immigrate</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    immigrateDropdownOpen ? "rotate-180 text-[var(--red)]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Dropdown Panel */}
              {immigrateDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:content-['']"
                  onMouseEnter={() => handleOpenDropdown("immigrate")}
                  onMouseLeave={() => handleCloseDropdown("immigrate")}
                >
                  <div className="w-[520px] bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="col-span-2 pb-2 mb-1 border-b border-[var(--line)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                        Canadian Immigration Pathways
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--mut)] bg-[var(--soft)] px-2 py-0.5 rounded-full">
                        10 Programs
                      </span>
                    </div>
                    {IMMIGRATION_PROGRAM_LIST.map((prog) => (
                      <Link
                        key={prog.slug}
                        href={`/${prog.slug}`}
                        onClick={() => setImmigrateDropdownOpen(false)}
                        className="group p-2.5 rounded-xl hover:bg-[var(--soft)] transition-colors flex flex-col outline-none"
                      >
                        <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors line-clamp-1">
                          {prog.shortTitle}
                        </span>
                        <span className="text-[11px] text-[var(--mut)] line-clamp-1 mt-0.5">
                          {prog.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sponsorship Tab with Animated Dropdown */}
            <div
              ref={sponsorshipDropdownRef}
              className="relative"
              onMouseEnter={() => handleOpenDropdown("sponsorship")}
              onMouseLeave={() => handleCloseDropdown("sponsorship")}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none cursor-pointer ${
                  activeNav === "sponsorship" || sponsorshipDropdownOpen
                    ? "border-[1.5px] border-[var(--ink)] text-[var(--red)] font-bold px-3 py-1.5 rounded-full"
                    : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
                }`}
                onClick={() => setSponsorshipDropdownOpen(!sponsorshipDropdownOpen)}
                aria-expanded={sponsorshipDropdownOpen}
                aria-haspopup="true"
              >
                <span>Sponsorship</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    sponsorshipDropdownOpen ? "rotate-180 text-[var(--red)]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Sponsorship Dropdown Panel */}
              {sponsorshipDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:content-['']"
                  onMouseEnter={() => handleOpenDropdown("sponsorship")}
                  onMouseLeave={() => handleCloseDropdown("sponsorship")}
                >
                  <div className="w-[460px] bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-2xl p-4 flex flex-col gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="pb-2 mb-1 border-b border-[var(--line)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                        Family Class Sponsorship
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--mut)] bg-[var(--soft)] px-2 py-0.5 rounded-full">
                        3 Pathways
                      </span>
                    </div>
                    {SPONSORSHIP_PROGRAM_LIST.map((prog) => (
                      <Link
                        key={prog.slug}
                        href={`/${prog.slug}`}
                        onClick={() => setSponsorshipDropdownOpen(false)}
                        className="group p-2.5 rounded-xl hover:bg-[var(--soft)] transition-colors flex flex-col outline-none"
                      >
                        <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors line-clamp-1">
                          {prog.shortTitle}
                        </span>
                        <span className="text-[11px] text-[var(--mut)] line-clamp-1 mt-0.5">
                          {prog.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Business Tab with Animated Dropdown */}
            <div
              ref={businessDropdownRef}
              className="relative"
              onMouseEnter={() => handleOpenDropdown("business")}
              onMouseLeave={() => handleCloseDropdown("business")}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none cursor-pointer ${
                  activeNav === "business" || businessDropdownOpen
                    ? "border-[1.5px] border-[var(--ink)] text-[var(--red)] font-bold px-3 py-1.5 rounded-full"
                    : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
                }`}
                onClick={() => setBusinessDropdownOpen(!businessDropdownOpen)}
                aria-expanded={businessDropdownOpen}
                aria-haspopup="true"
              >
                <span>Business</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    businessDropdownOpen ? "rotate-180 text-[var(--red)]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Business Dropdown Panel */}
              {businessDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:content-['']"
                  onMouseEnter={() => handleOpenDropdown("business")}
                  onMouseLeave={() => handleCloseDropdown("business")}
                >
                  <div className="w-[440px] bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-2xl p-4 flex flex-col gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="pb-2 mb-1 border-b border-[var(--line)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                        Business & Entrepreneur Visas
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--mut)] bg-[var(--soft)] px-2 py-0.5 rounded-full">
                        2 Programs
                      </span>
                    </div>
                    {BUSINESS_PROGRAM_LIST.map((prog) => (
                      <Link
                        key={prog.slug}
                        href={`/${prog.slug}`}
                        onClick={() => setBusinessDropdownOpen(false)}
                        className="group p-2.5 rounded-xl hover:bg-[var(--soft)] transition-colors flex flex-col outline-none"
                      >
                        <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors line-clamp-1">
                          {prog.shortTitle}
                        </span>
                        <span className="text-[11px] text-[var(--mut)] line-clamp-1 mt-0.5">
                          {prog.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Study Visa Tab with Animated Dropdown */}
            <div
              ref={studyDropdownRef}
              className="relative"
              onMouseEnter={() => handleOpenDropdown("study")}
              onMouseLeave={() => handleCloseDropdown("study")}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none cursor-pointer ${
                  activeNav === "study" || studyDropdownOpen
                    ? "border-[1.5px] border-[var(--ink)] text-[var(--red)] font-bold px-3 py-1.5 rounded-full"
                    : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
                }`}
                onClick={() => setStudyDropdownOpen(!studyDropdownOpen)}
                aria-expanded={studyDropdownOpen}
                aria-haspopup="true"
              >
                <span>Study Visa</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    studyDropdownOpen ? "rotate-180 text-[var(--red)]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Study Visa Dropdown Panel */}
              {studyDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:content-['']"
                  onMouseEnter={() => handleOpenDropdown("study")}
                  onMouseLeave={() => handleCloseDropdown("study")}
                >
                  <div className="w-[460px] bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-2xl p-4 flex flex-col gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="pb-2 mb-1 border-b border-[var(--line)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                        International Student Visas & Permits
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--mut)] bg-[var(--soft)] px-2 py-0.5 rounded-full">
                        3 Pathways
                      </span>
                    </div>
                    {STUDY_PROGRAM_LIST.map((prog) => (
                      <Link
                        key={prog.slug}
                        href={`/${prog.slug}`}
                        onClick={() => setStudyDropdownOpen(false)}
                        className="group p-2.5 rounded-xl hover:bg-[var(--soft)] transition-colors flex flex-col outline-none"
                      >
                        <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors line-clamp-1">
                          {prog.shortTitle}
                        </span>
                        <span className="text-[11px] text-[var(--mut)] line-clamp-1 mt-0.5">
                          {prog.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other Services Tab with Animated Dropdown */}
            <div
              ref={otherServicesDropdownRef}
              className="relative"
              onMouseEnter={() => handleOpenDropdown("otherServices")}
              onMouseLeave={() => handleCloseDropdown("otherServices")}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none cursor-pointer ${
                  activeNav === "other-services" || otherServicesDropdownOpen
                    ? "border-[1.5px] border-[var(--ink)] text-[var(--red)] font-bold px-3 py-1.5 rounded-full"
                    : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
                }`}
                onClick={() => setOtherServicesDropdownOpen(!otherServicesDropdownOpen)}
                aria-expanded={otherServicesDropdownOpen}
                aria-haspopup="true"
              >
                <span>Other Services</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    otherServicesDropdownOpen ? "rotate-180 text-[var(--red)]" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Other Services Dropdown Panel */}
              {otherServicesDropdownOpen && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 before:absolute before:-top-3 before:left-0 before:w-full before:h-4 before:content-['']"
                  onMouseEnter={() => handleOpenDropdown("otherServices")}
                  onMouseLeave={() => handleCloseDropdown("otherServices")}
                >
                  <div className="w-[460px] bg-[var(--card)] border border-[var(--line)] rounded-2xl shadow-2xl p-4 flex flex-col gap-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="pb-2 mb-1 border-b border-[var(--line)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                        Work, Visitor & Status Services
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--mut)] bg-[var(--soft)] px-2 py-0.5 rounded-full">
                        3 Services
                      </span>
                    </div>
                    {SERVICES_PROGRAM_LIST.map((prog) => (
                      <Link
                        key={prog.slug}
                        href={`/${prog.slug}`}
                        onClick={() => setOtherServicesDropdownOpen(false)}
                        className="group p-2.5 rounded-xl hover:bg-[var(--soft)] transition-colors flex flex-col outline-none"
                      >
                        <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--red)] transition-colors line-clamp-1">
                          {prog.shortTitle}
                        </span>
                        <span className="text-[11px] text-[var(--mut)] line-clamp-1 mt-0.5">
                          {prog.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/news"
              className={`text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none select-none ${
                activeNav === "news"
                  ? "border-[1.5px] border-[var(--ink)] text-[var(--ink)] font-bold px-3 py-1.5 rounded-full"
                  : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
              }`}
            >
              News
            </Link>

            <Link
              href="/blogs"
              className={`text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none select-none ${
                activeNav === "blogs"
                  ? "border-[1.5px] border-[var(--ink)] text-[var(--ink)] font-bold px-3 py-1.5 rounded-full"
                  : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
              }`}
            >
              Blogs
            </Link>

            <Link
              href="/contact"
              className={`text-[0.82rem] 2xl:text-[0.88rem] transition-all duration-200 outline-none select-none ${
                activeNav === "contact"
                  ? "border-[1.5px] border-[var(--ink)] text-[var(--ink)] font-bold px-3 py-1.5 rounded-full"
                  : "text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--soft)] px-2.5 py-1.5 rounded-full font-semibold"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Button */}
          <div className="hidden xl:flex items-center">
            <Link
              href="/free-assessment"
              className={`bg-[#d80621] hover:bg-[#b0051b] text-white font-bold text-[0.76rem] 2xl:text-[0.80rem] px-3.5 py-1.5 rounded-full shadow-xs hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 tracking-tight ${
                activeNav === "assessment" ? "ring-2 ring-red-400/80 ring-offset-1" : ""
              }`}
            >
              Free Assessment
            </Link>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            id="mb"
            type="button"
            className="xl:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg text-[var(--ink)] hover:text-[var(--red)] focus:outline-none cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <span
              className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-45 translate-y-1.5" : "-translate-y-1"
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-opacity duration-300 ${
                mobileMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-current transition-transform duration-300 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-1"
              }`}
            />
          </button>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[var(--bg)] border-b border-[var(--line)] px-6 py-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
            <nav className="flex flex-col gap-2 font-semibold text-[var(--ink)]">
              <Link
                href="/#home"
                className={`py-2 px-3 rounded-lg ${
                  activeNav === "home"
                    ? "bg-[var(--soft)] text-[var(--red)] font-bold"
                    : "hover:bg-[var(--soft)]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>

              {/* Mobile Immigrate Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-left font-semibold hover:bg-[var(--soft)] transition-colors cursor-pointer select-none"
                  onClick={() => setMobileImmigrateOpen(!mobileImmigrateOpen)}
                >
                  <span className={activeNav === "immigrate" ? "text-[var(--red)] font-bold" : "text-slate-800"}>
                    Immigrate Pathways
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-in-out ${
                      mobileImmigrateOpen ? "rotate-180 text-[var(--red)]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    mobileImmigrateOpen ? "grid-rows-[1fr] opacity-100 my-1.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pr-2 py-2 space-y-1 ml-2 border-l-2 border-[var(--red)] bg-slate-50/70 rounded-r-xl">
                      {IMMIGRATION_PROGRAM_LIST.map((prog) => (
                        <Link
                          key={prog.slug}
                          href={`/${prog.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-[var(--red)] py-1.5 px-2 rounded-lg hover:bg-white transition-all group"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileImmigrateOpen(false);
                          }}
                        >
                          <span>{prog.shortTitle}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-[var(--red)] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Sponsorship Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-left font-semibold hover:bg-[var(--soft)] transition-colors cursor-pointer select-none"
                  onClick={() => setMobileSponsorshipOpen(!mobileSponsorshipOpen)}
                >
                  <span className={activeNav === "sponsorship" ? "text-[var(--red)] font-bold" : "text-slate-800"}>
                    Sponsorship Pathways
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-in-out ${
                      mobileSponsorshipOpen ? "rotate-180 text-[var(--red)]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    mobileSponsorshipOpen ? "grid-rows-[1fr] opacity-100 my-1.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pr-2 py-2 space-y-1 ml-2 border-l-2 border-[var(--red)] bg-slate-50/70 rounded-r-xl">
                      {SPONSORSHIP_PROGRAM_LIST.map((prog) => (
                        <Link
                          key={prog.slug}
                          href={`/${prog.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-[var(--red)] py-1.5 px-2 rounded-lg hover:bg-white transition-all group"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileSponsorshipOpen(false);
                          }}
                        >
                          <span>{prog.shortTitle}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-[var(--red)] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Business Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-left font-semibold hover:bg-[var(--soft)] transition-colors cursor-pointer select-none"
                  onClick={() => setMobileBusinessOpen(!mobileBusinessOpen)}
                >
                  <span className={activeNav === "business" ? "text-[var(--red)] font-bold" : "text-slate-800"}>
                    Business Pathways
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-in-out ${
                      mobileBusinessOpen ? "rotate-180 text-[var(--red)]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    mobileBusinessOpen ? "grid-rows-[1fr] opacity-100 my-1.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pr-2 py-2 space-y-1 ml-2 border-l-2 border-[var(--red)] bg-slate-50/70 rounded-r-xl">
                      {BUSINESS_PROGRAM_LIST.map((prog) => (
                        <Link
                          key={prog.slug}
                          href={`/${prog.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-[var(--red)] py-1.5 px-2 rounded-lg hover:bg-white transition-all group"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileBusinessOpen(false);
                          }}
                        >
                          <span>{prog.shortTitle}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-[var(--red)] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Study Visa Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-left font-semibold hover:bg-[var(--soft)] transition-colors cursor-pointer select-none"
                  onClick={() => setMobileStudyOpen(!mobileStudyOpen)}
                >
                  <span className={activeNav === "study" ? "text-[var(--red)] font-bold" : "text-slate-800"}>
                    Study Visa Pathways
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-in-out ${
                      mobileStudyOpen ? "rotate-180 text-[var(--red)]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    mobileStudyOpen ? "grid-rows-[1fr] opacity-100 my-1.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pr-2 py-2 space-y-1 ml-2 border-l-2 border-[var(--red)] bg-slate-50/70 rounded-r-xl">
                      {STUDY_PROGRAM_LIST.map((prog) => (
                        <Link
                          key={prog.slug}
                          href={`/${prog.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-[var(--red)] py-1.5 px-2 rounded-lg hover:bg-white transition-all group"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileStudyOpen(false);
                          }}
                        >
                          <span>{prog.shortTitle}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-[var(--red)] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Other Services Accordion */}
              <div className="py-1">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-left font-semibold hover:bg-[var(--soft)] transition-colors cursor-pointer select-none"
                  onClick={() => setMobileOtherServicesOpen(!mobileOtherServicesOpen)}
                >
                  <span className={activeNav === "other-services" ? "text-[var(--red)] font-bold" : "text-slate-800"}>
                    Other Services Pathways
                  </span>
                  <svg
                    className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-in-out ${
                      mobileOtherServicesOpen ? "rotate-180 text-[var(--red)]" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    mobileOtherServicesOpen ? "grid-rows-[1fr] opacity-100 my-1.5" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-3 pr-2 py-2 space-y-1 ml-2 border-l-2 border-[var(--red)] bg-slate-50/70 rounded-r-xl">
                      {SERVICES_PROGRAM_LIST.map((prog) => (
                        <Link
                          key={prog.slug}
                          href={`/${prog.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-[var(--red)] py-1.5 px-2 rounded-lg hover:bg-white transition-all group"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileOtherServicesOpen(false);
                          }}
                        >
                          <span>{prog.shortTitle}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-[var(--red)] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/news"
                className={`py-2 px-3 rounded-lg ${
                  activeNav === "news"
                    ? "bg-[var(--soft)] text-[var(--red)] font-bold"
                    : "hover:bg-[var(--soft)]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                News
              </Link>

              <Link
                href="/blogs"
                className={`py-2 px-3 rounded-lg ${
                  activeNav === "blogs"
                    ? "bg-[var(--soft)] text-[var(--red)] font-bold"
                    : "hover:bg-[var(--soft)]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Blogs
              </Link>

              <Link
                href="/contact"
                className={`py-2 px-3 rounded-lg ${
                  activeNav === "contact"
                    ? "bg-[var(--soft)] text-[var(--red)] font-bold"
                    : "hover:bg-[var(--soft)]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>

              <div className="pt-3">
                <Link
                  href="/free-assessment"
                  className="bg-[#d80621] hover:bg-[#b0051b] text-white font-bold w-full text-center block py-2.5 rounded-full text-xs shadow-md transition-all tracking-tight"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Free Assessment
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
