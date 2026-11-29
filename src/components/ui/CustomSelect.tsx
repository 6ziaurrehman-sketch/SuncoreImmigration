"use client";

import React, { useState, useRef, useEffect } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<SelectOption | string>;
  placeholder?: string;
  className?: string;
  compact?: boolean;
  searchable?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
  compact = false,
  searchable = false,
  disabled = false,
  id,
  name,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize options to { value, label } format
  const normalizedOptions: SelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  // Find currently selected option
  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Focus search input on open if searchable
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      searchInputRef.current.focus();
    }
    if (!isOpen) {
      setSearchQuery("");
    }
  }, [isOpen, searchable]);

  // Filter options if search query present
  const filteredOptions = searchQuery
    ? normalizedOptions.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : normalizedOptions;

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${compact ? "w-28" : "w-full"} ${className}`}
    >
      {/* Hidden input for standard form compliance */}
      {name && <input type="hidden" name={name} value={value} id={id} />}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full text-left font-medium flex items-center justify-between transition-all duration-200 cursor-pointer ${
          compact
            ? "px-3 py-3 text-xs rounded-xl"
            : "px-4 py-3 text-sm rounded-xl"
        } ${
          disabled
            ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
            : isOpen
            ? "bg-white border-[var(--red)] ring-4 ring-red-500/10 shadow-sm text-[var(--ink)]"
            : "bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 text-[var(--ink)] shadow-2xs"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="truncate block font-semibold text-slate-800">
          {selectedOption ? selectedOption.label : (
            <span className="text-slate-400 font-normal">{placeholder}</span>
          )}
        </span>

        {/* Animated Chevron Arrow */}
        <span
          className={`shrink-0 ml-2 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[var(--red)]" : "text-slate-400"
          }`}
        >
          <svg
            className={compact ? "w-3.5 h-3.5" : "w-4 h-4"}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {/* Floating Dropdown Menu */}
      {isOpen && (
        <div
          className={`absolute left-0 mt-1.5 w-full bg-white rounded-2xl border border-slate-200/90 shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-1.5 z-50 ${
            compact ? "min-w-[140px]" : "min-w-full"
          } animate-in fade-in zoom-in-95 duration-150`}
          style={{ maxHeight: "260px" }}
        >
          {/* Optional Search Bar */}
          {searchable && (
            <div className="p-1 mb-1 border-b border-slate-100">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-[var(--red)]"
              />
            </div>
          )}

          {/* Options List */}
          <div
            className="overflow-y-auto max-h-56 divide-y divide-slate-50/50"
            role="listbox"
          >
            {filteredOptions.length === 0 ? (
              <div className="py-3 px-4 text-xs text-slate-400 text-center">
                No matching options
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <div
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(opt.value)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-red-50 text-[var(--red)] font-bold shadow-2xs"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>

                    {/* Red Checkmark for selected item */}
                    {isSelected && (
                      <svg
                        className="w-4 h-4 text-[var(--red)] shrink-0 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
