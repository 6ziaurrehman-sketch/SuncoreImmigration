"use client";

import React from "react";
import Image from "next/image";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=15873062066"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-5 bottom-5 z-50 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      aria-label="Chat on WhatsApp"
      style={{
        background: "none",
        border: "none",
        boxShadow: "none",
        padding: 0,
      }}
    >
      <div className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
        <Image
          src="/images/whatsapp.png"
          alt="WhatsApp"
          width={64}
          height={64}
          className="w-full h-full object-contain"
          priority
        />
        {/* Active online pulse dot */}
        <span className="absolute 1 top-0 right-0 w-3.5 h-3.5 bg-[#4ade80] border-2 border-white rounded-full animate-ping opacity-75" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#22c55e] border-2 border-white rounded-full" />
      </div>
    </a>
  );
}
