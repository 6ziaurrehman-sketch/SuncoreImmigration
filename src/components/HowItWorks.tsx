"use client";

import React, { useState } from "react";
import Link from "next/link";
import CustomQuizSelect, { SelectOption } from "@/components/CustomQuizSelect";

const STEPS_DATA = [
  {
    step: "01",
    title: "Free assessment",
    desc: "We review your profile, goals and timeline.",
  },
  {
    step: "02",
    title: "Personal strategy",
    desc: "The best-fit program, explained in plain language.",
  },
  {
    step: "03",
    title: "Complete application",
    desc: "Every document checked before it is submitted.",
  },
  {
    step: "04",
    title: "Support to the finish",
    desc: "We stay with you until a decision is made.",
  },
  {
    step: "05",
    title: "Book my free assessment",
    desc: "Start your journey today with our licensed consultants.",
    link: "/free-assessment",
  },
];

const PATHWAYS_INFO: Record<string, string> = {
  pr: "Express Entry or a Provincial Nominee route.",
  study: "A study permit, with a route to a graduate work permit.",
  work: "A work permit assessment, with a path to residence later.",
  fam: "Family sponsorship. We confirm the right stream.",
  biz: "Start-up Visa or a provincial business stream.",
};

const GOAL_OPTIONS: SelectOption[] = [
  { value: "pr", label: "Settle in Canada", icon: "🍁" },
  { value: "study", label: "Study in Canada", icon: "🎓" },
  { value: "work", label: "Work in Canada", icon: "💼" },
  { value: "fam", label: "Bring my family", icon: "👨‍👩‍👧" },
  { value: "biz", label: "Start a business", icon: "🚀" },
];

const LOCATION_OPTIONS: SelectOption[] = [
  { value: "Outside Canada", label: "Outside Canada", icon: "🌍" },
  { value: "Inside Canada", label: "Inside Canada", icon: "🇨🇦" },
];

export default function HowItWorks() {
  const [goal, setGoal] = useState("");
  const [location, setLocation] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  const handleShowPathway = () => {
    if (!goal || !location) {
      setResult("Please select both your goal and your current location.");
      setIsError(true);
      return;
    }

    setIsError(false);
    let pathwayText = `✨ Start with: ${PATHWAYS_INFO[goal]}`;
    if (location === "Inside Canada") {
      pathwayText += " You may qualify for inside-Canada options.";
    }
    pathwayText += " Book a free assessment to confirm.";
    setResult(pathwayText);
  };

  return (
    <section className="suncore-s" id="how-it-works">
      <div className="suncore-w">
        <span className="suncore-ey suncore-rv">How it works</span>
        <h2 className="suncore-rv">
          Five steps. <span className="suncore-r">No guesswork.</span>
        </h2>

        {/* 5 Steps Grid */}
        <div className="steps suncore-steps">
          {STEPS_DATA.map((step, idx) =>
            step.link ? (
              <Link
                key={idx}
                href={step.link}
                className="sp suncore-sp suncore-rv block transition-all hover:border-[var(--red)] hover:shadow-md group no-underline text-inherit cursor-pointer"
              >
                <h3 className="group-hover:text-[var(--red)] transition-colors">{step.title}</h3>
                <p>{step.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--red)] mt-3">
                  Book now &rarr;
                </span>
              </Link>
            ) : (
              <div key={idx} className="sp suncore-sp suncore-rv">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            )
          )}
        </div>

        {/* Pathway Finder Interactive Tool with Custom Selects */}
        <div className="quiz suncore-quiz suncore-rv">
          <h2>Find your starting point</h2>
          <p className="suncore-quiz-sub">
            Two quick taps. A guide only, not legal advice.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-4">
            <CustomQuizSelect
              id="goal-select"
              options={GOAL_OPTIONS}
              value={goal}
              onChange={setGoal}
              placeholder="I want to…"
            />
            <CustomQuizSelect
              id="location-select"
              options={LOCATION_OPTIONS}
              value={location}
              onChange={setLocation}
              placeholder="I am currently…"
            />
          </div>
          <button
            id="suncore-quiz-btn"
            className="btn suncore-btn"
            type="button"
            onClick={handleShowPathway}
          >
            Show my pathway &rarr;
          </button>
          {result && (
            <div
              id="suncore-res"
              aria-live="polite"
              className="mt-4 p-4 rounded-xl font-semibold border"
              style={{
                borderColor: isError ? "rgba(255, 99, 132, 0.4)" : "rgba(74, 222, 128, 0.4)",
                background: isError ? "rgba(255, 99, 132, 0.1)" : "rgba(74, 222, 128, 0.1)",
                color: isError ? "#ffd0d4" : "#ffffff",
              }}
            >
              {result}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
