"use client";

import React from "react";
import Image from "next/image";
import Hero from "@/components/Hero";
import StatsRibbon from "@/components/StatsRibbon";
import AbroadBanner from "@/components/AbroadBanner";
import HowItWorks from "@/components/HowItWorks";
import ClientReviews from "@/components/ClientReviews";
import ConsultantFaq from "@/components/ConsultantFaq";
import OfficesContact from "@/components/OfficesContact";
import CtaBanner from "@/components/CtaBanner";
import { GOAL_PROGRAMS } from "@/data/programs";

interface HomeViewProps {
  isActive?: boolean;
  onSelectCategory?: (category: string) => void;
  onNavigateToAbroad?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToContact?: () => void;
}

export default function HomeView({
  isActive = true,
  onSelectCategory,
  onNavigateToAbroad,
  onNavigateToAbout,
  onNavigateToContact,
}: HomeViewProps) {
  return (
    <div id="v-home" className={`v ${isActive ? "on" : ""}`}>
      {/* 1. HERO SECTION WITH IMAGE SLIDER */}
      <Hero />

      {/* 2. STATS RIBBON */}
      <StatsRibbon />

      {/* 3. YOUR GOAL SECTION */}
      <section className="suncore-s" id="programs">
        <div className="suncore-w">
          <span className="suncore-ey suncore-rv">Your goal</span>
          <h2 className="suncore-rv">
            Where do you want
            <br />
            your Canada <span className="suncore-r">to take you?</span>
          </h2>

          <div className="suncore-grid">
            {GOAL_PROGRAMS.map((item) => (
              <a
                key={item.id}
                href="#programs"
                className="suncore-c suncore-rv"
                onClick={(e) => {
                  if (onSelectCategory) {
                    e.preventDefault();
                    onSelectCategory(item.id);
                  }
                }}
              >
                <div className="suncore-goal-icon-box">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={40}
                    height={40}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    loading="lazy"
                  />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="suncore-go">{item.actionText}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABROAD BANNER */}
      <AbroadBanner />

      {/* 6. HOW IT WORKS & PATHWAY QUIZ */}
      <HowItWorks />

      {/* 6. CLIENT REVIEWS */}
      <ClientReviews />

      {/* 7. CONSULTANT & FAQ */}
      <ConsultantFaq />

      {/* 8. OFFICIAL OFFICES & DIRECT CONTACT DETAILS */}
      <OfficesContact />

      {/* 9. CALL TO ACTION BANNER */}
      <CtaBanner />
    </div>
  );
}
