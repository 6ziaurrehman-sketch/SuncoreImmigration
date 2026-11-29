"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { COUNTRIES } from "@/data/countries";

const ROTATOR_LIST = COUNTRIES.map((c) => c.rotatorName || c.name);

type SlideItem = {
  id: number;
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  className?: string;
};

const HERO_SLIDES: SlideItem[] = [
  {
    id: 2,
    src: "/flags/2.png",
    alt: "3D Canada Typography",
    title: "3D Canada Typography",
    width: 493,
    height: 159,
    className: "w-[88%] max-w-[390px] h-auto",
  },
  {
    id: 1,
    src: "/flags/1.jpg",
    alt: "Canadian Landscape and Flag",
    title: "Canadian Landscape and Flag",
    width: 1920,
    height: 1013,
    className: "w-[90%] max-w-[400px] h-auto object-contain",
  },
  {
    id: 5,
    src: "/flags/5.png",
    alt: "Textured Canada Flag Banner",
    title: "Textured Canada Flag Banner",
    width: 714,
    height: 220,
    className: "w-[90%] max-w-[400px] h-auto",
  },
  {
    id: 6,
    src: "/flags/6.png",
    alt: "Canadian Flag on Pole",
    title: "Canadian Flag on Pole",
    width: 393,
    height: 463,
    className: "h-[290px] w-auto max-w-[85%]",
  },
];

export default function Hero() {
  // Country Rotator State
  const [currentCountryIndex, setCurrentCountryIndex] = useState(0);
  const [isCountryAnimating, setIsCountryAnimating] = useState(false);
  const countryTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Hero Image Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);
  const slideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Country Text Rotator functions
  const setCountry = (index: number) => {
    setIsCountryAnimating(true);
    setTimeout(() => {
      setCurrentCountryIndex(index);
      setIsCountryAnimating(false);
    }, 300);
  };

  const startCountryLoop = () => {
    if (countryTimerRef.current) clearInterval(countryTimerRef.current);
    countryTimerRef.current = setInterval(() => {
      setCurrentCountryIndex((prev) => {
        const next = (prev + 1) % ROTATOR_LIST.length;
        setIsCountryAnimating(true);
        setTimeout(() => {
          setIsCountryAnimating(false);
        }, 300);
        return next;
      });
    }, 2600);
  };

  useEffect(() => {
    startCountryLoop();
    return () => {
      if (countryTimerRef.current) clearInterval(countryTimerRef.current);
    };
  }, []);

  const handleChipClick = (index: number) => {
    setCountry(index);
    startCountryLoop();
  };

  // Slider functions
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    if (isSliderHovered) return;

    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3200);

    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [isSliderHovered]);

  return (
    <section className="suncore-hero">
      <div className="suncore-w suncore-hg">
        <div>
          <span className="tag inline-flex items-center gap-2 bg-[var(--soft)] border border-[var(--line)] rounded-full px-4 py-1.5 font-bold text-xs sm:text-sm text-[var(--ink)] mb-5">
            <Image src="/images/flag.png" alt="Canada" width={18} height={18} className="object-contain" />
            <span>Licensed Canadian immigration consultants</span>
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-extrabold tracking-tight text-[var(--ink)] leading-[1.08] mb-4">
            From{" "}
            <span
              id="rot"
              className={`rot inline-block text-[var(--red)] transition-all duration-300 font-extrabold ${
                isCountryAnimating ? "rot-out opacity-0 translate-y-3" : "opacity-100 translate-y-0"
              }`}
            >
              {ROTATOR_LIST[currentCountryIndex] || "Asia"}
            </span>
            <br />
            to Canada.
            <br />
            <span className="text-[var(--red)]">Done right.</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--mut)] max-w-[540px] leading-relaxed mb-6 font-medium">
            Study, work, settle or sponsor your family. One licensed team guides Asia&apos;s
            ambitious families through every step of the Canadian journey.
          </p>

          {/* Dynamic Country Chips */}
          <div className="chips flex flex-wrap gap-2 my-6" role="tablist" aria-label="Select Country">
            {COUNTRIES.map((country, idx) => (
              <button
                key={country.code}
                type="button"
                className={`font-semibold text-xs sm:text-sm rounded-full px-4 py-1.5 border transition-all duration-200 cursor-pointer ${
                  currentCountryIndex === idx
                    ? "bg-[var(--ink)] text-white border-[var(--ink)] font-bold shadow-sm"
                    : "bg-[var(--card)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                }`}
                onClick={() => handleChipClick(idx)}
                aria-pressed={currentCountryIndex === idx}
              >
                {country.displayName}
              </button>
            ))}
          </div>

          {/* Hero Action Buttons */}
          <div className="row flex flex-wrap gap-3.5 mt-6">
            <a
              href="/#contact"
              className="btn bg-[var(--red)] hover:bg-[var(--red2)] text-white font-bold px-6 py-3.5 rounded-xl shadow-[0_10px_26px_rgba(216,6,33,0.3)] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
            >
              Get my free assessment &rarr;
            </a>
            <a
              href="/#programs"
              className="btn o bg-transparent text-[var(--ink)] border-2 border-[var(--ink)] hover:bg-[var(--soft)] font-bold px-6 py-3.5 rounded-xl transition-all duration-200 inline-flex items-center"
            >
              Explore programs
            </a>
          </div>
        </div>

        {/* Right Column: Hero Graphic Slider (Maple Leaf SVG + Flag Images 1-7) */}
        <div
          className="suncore-hero-visual-stage relative flex flex-col items-center justify-center w-full max-w-[440px] mx-auto mt-8 md:mt-0 select-none group"
          onMouseEnter={() => setIsSliderHovered(true)}
          onMouseLeave={() => setIsSliderHovered(false)}
        >
          {/* Main Floating Slides Stage */}
          <div className="relative w-full h-[320px] md:h-[380px] flex items-center justify-center animate-[suncore-leaf-fl_6s_ease-in-out_infinite]">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                    isActive
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                  aria-hidden={!isActive}
                >
                  <div className="flex items-center justify-center w-full h-full p-2">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={slide.width}
                      height={slide.height}
                      priority={idx === 0}
                      className={`${slide.className || "max-h-[290px] w-auto max-w-[90%]"} object-contain filter drop-shadow(0 20px 32px rgba(216, 6, 33, 0.22)) transition-all duration-300`}
                    />
                  </div>
                </div>
              );
            })}

            {/* Slider Navigation Arrows (appear smoothly on hover) */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 text-gray-700 flex items-center justify-center text-lg font-bold opacity-0 group-hover:opacity-100 hover:bg-white hover:text-red-600 hover:scale-110 transition-all z-20 cursor-pointer"
            >
              &#8249;
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 text-gray-700 flex items-center justify-center text-lg font-bold opacity-0 group-hover:opacity-100 hover:bg-white hover:text-red-600 hover:scale-110 transition-all z-20 cursor-pointer"
            >
              &#8250;
            </button>
          </div>

          {/* Slider Pagination Indicator Dots */}
          <div
            className="flex items-center justify-center gap-1.5 mt-3 z-20"
            role="tablist"
            aria-label="Hero showcase slider"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                aria-selected={idx === currentSlide}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide
                    ? "w-6 bg-red-600 shadow-sm"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mountain Wave Divider */}
      <svg
        className="suncore-mtn"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 220V140l140-70 120 60 160-100 150 90 130-60 170 110 150-80 130 70 140-90 150 80V220z"
          fill="#d80621"
          opacity=".18"
        />
        <path
          d="M0 220V170l180-60 140 50 200-90 180 100 170-70 200 90 170-60V220z"
          fill="#d80621"
          opacity=".35"
        />
        <path
          d="M0 220V195l200-40 220 40 240-60 220 50 200-40 160 30V220z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
