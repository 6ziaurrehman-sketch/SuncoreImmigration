"use client";

import React, { useState, useEffect } from "react";
import HomeView from "@/components/views/HomeView";
import ProgramsView from "@/components/views/ProgramsView";
import AbroadView from "@/components/views/AbroadView";
import AboutView from "@/components/views/AboutView";
import ContactView from "@/components/views/ContactView";
import { normalizeCategory } from "@/data/allPrograms";

const VALID_VIEWS = ["home", "programs", "abroad", "about", "contact"];

export default function Page() {
  const [currentView, setCurrentView] = useState("home");
  const [programFilter, setProgramFilter] = useState("all");

  useEffect(() => {
    const handleUrlState = () => {
      const fullHash = (typeof window !== "undefined" ? window.location.hash : "") || "#home";
      const cleanHash = fullHash.replace("#", "");
      const [rawView, queryString] = cleanHash.split("?");

      // Parse category filter from hash params, search params, or sessionStorage
      const hashParams = new URLSearchParams(queryString || "");
      const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
      const urlCat = hashParams.get("category") || hashParams.get("filter") || searchParams.get("category") || searchParams.get("filter");
      const savedCat = typeof window !== "undefined" ? sessionStorage.getItem("suncore_program_filter") : null;

      const activeCat = normalizeCategory(urlCat || savedCat || "all");
      setProgramFilter(activeCat);

      if (rawView === "contact" || rawView === "assessment" || rawView === "offices") {
        setCurrentView("contact");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (VALID_VIEWS.includes(rawView)) {
        setCurrentView(rawView);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCurrentView("home");
      }
    };

    handleUrlState();
    window.addEventListener("hashchange", handleUrlState);
    window.addEventListener("popstate", handleUrlState);
    return () => {
      window.removeEventListener("hashchange", handleUrlState);
      window.removeEventListener("popstate", handleUrlState);
    };
  }, []);

  const handleSelectCategory = (cat: string) => {
    const norm = normalizeCategory(cat);
    setProgramFilter(norm);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("suncore_program_filter", norm);
    }
    setCurrentView("programs");
    window.location.hash = `#programs?category=${norm}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToAbroad = () => {
    setCurrentView("abroad");
    window.location.hash = "#abroad";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToAbout = () => {
    setCurrentView("about");
    window.location.hash = "#about";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToContact = () => {
    setCurrentView("contact");
    window.location.hash = "#contact";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToStudyPrograms = () => {
    handleSelectCategory("study");
  };

  return (
    <>
      {/* 1. Home View */}
      <HomeView
        isActive={currentView === "home"}
        onSelectCategory={handleSelectCategory}
        onNavigateToAbroad={handleNavigateToAbroad}
        onNavigateToAbout={handleNavigateToAbout}
        onNavigateToContact={handleNavigateToContact}
      />

      {/* 2. Programs View */}
      <ProgramsView
        isActive={currentView === "programs"}
        initialFilter={programFilter}
        onNavigateToContact={handleNavigateToContact}
      />

      {/* 3. Move Abroad View */}
      <AbroadView
        isActive={currentView === "abroad"}
        onNavigateToContact={handleNavigateToContact}
        onNavigateToProgramsStudy={handleNavigateToStudyPrograms}
      />

      {/* 4. About View */}
      <AboutView isActive={currentView === "about"} />

      {/* 5. Contact View */}
      <ContactView isActive={currentView === "contact"} />
    </>
  );
}
