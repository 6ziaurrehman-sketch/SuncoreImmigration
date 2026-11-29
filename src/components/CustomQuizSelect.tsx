"use client";

import React, { useState, useRef, useEffect } from "react";

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
}

interface CustomQuizSelectProps {
  id: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export default function CustomQuizSelect({
  options,
  value,
  onChange,
  placeholder,
}: CustomQuizSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all duration-200 outline-none text-[0.95rem] font-semibold cursor-pointer"
        style={{
          background: "rgba(255, 255, 255, 0.08)",
          borderColor: isOpen ? "#d80621" : "rgba(255, 255, 255, 0.2)",
          color: selectedOption ? "#ffffff" : "rgba(255, 255, 255, 0.65)",
          boxShadow: isOpen
            ? "0 0 0 3px rgba(216, 6, 33, 0.25)"
            : "0 2px 8px rgba(0, 0, 0, 0.15)",
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 truncate">
          {selectedOption?.icon && <span>{selectedOption.icon}</span>}
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
        </span>

        {/* Custom Animated Chevron */}
        <svg
          className={`w-4 h-4 text-white/80 transition-transform duration-200 flex-shrink-0 ${
            isOpen ? "rotate-180 text-[#d80621]" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu Options */}
      {isOpen && (
        <div
          className="absolute left-0 right-0 top-full mt-2 z-50 rounded-xl overflow-hidden shadow-2xl border animate-in fade-in slide-in-from-top-2 duration-150"
          style={{
            background: "#1e2532",
            borderColor: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
          }}
          role="listbox"
        >
          <div className="py-1 max-h-60 overflow-y-auto">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between text-left px-4 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  style={{
                    background: isSelected
                      ? "rgba(216, 6, 33, 0.2)"
                      : "transparent",
                    color: isSelected ? "#ffffff" : "#e2e8f0",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background =
                        "rgba(255, 255, 255, 0.08)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                  role="option"
                  aria-selected={isSelected}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    {opt.icon && <span>{opt.icon}</span>}
                    <span>{opt.label}</span>
                  </span>
                  {isSelected && (
                    <span className="text-[#d80621] font-bold text-base">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
