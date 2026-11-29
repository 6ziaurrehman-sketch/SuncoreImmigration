"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/16FS6aXTMw/",
    icon: "/social/facebook.png",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/suncore.immigration",
    icon: "/social/instagram.png",
  },
  {
    name: "LinkedIn",
    url: "https://ca.linkedin.com/company/suncore-immigration-solutions",
    icon: "/social/linkedin.png",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@suncoreimmigrationsolutions",
    icon: "/social/youtube.png",
  },
];

export default function StickySocialBar() {
  return (
    <aside
      aria-label="Quick actions and social media"
      className="fixed right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 items-center"
    >
      {/* Floating Book a Consultation Button */}
      <Link
        href="/book-a-consultation"
        aria-label="Book an Immigration Consultation"
        title="Book an Immigration Consultation"
        className="group relative flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full transition-all duration-300 hover:scale-115 active:scale-95 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)] hover:drop-shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
      >
        <Image
          src="/consultation.png"
          alt="Book Consultation"
          width={44}
          height={44}
          className="w-full h-full object-contain"
          priority
        />
        {/* Tooltip on hover - matching exact social design */}
        <span className="pointer-events-none absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900/90 text-white text-[11px] font-semibold tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
          Book Consultation
        </span>
      </Link>

      {/* Social Media Channels */}
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow Suncore on ${item.name}`}
          title={`Follow us on ${item.name}`}
          className="group relative flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full transition-all duration-300 hover:scale-115 active:scale-95 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)] hover:drop-shadow-[0_6px_16px_rgba(0,0,0,0.28)]"
        >
          <Image
            src={item.icon}
            alt={item.name}
            width={44}
            height={44}
            className="w-full h-full object-contain"
          />
          {/* Tooltip on hover */}
          <span className="pointer-events-none absolute right-full mr-2.5 px-2 py-1 rounded-md bg-slate-900/90 text-white text-[11px] font-semibold tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md">
            {item.name}
          </span>
        </a>
      ))}
    </aside>
  );
}
