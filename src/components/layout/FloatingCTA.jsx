"use client";

import { Phone } from "lucide-react";

export default function FloatingCTA() {
  return (
    <a
      href="tel:+919876543210"
      aria-label="Call Now"
      className="fixed bottom-20 sm:bottom-6 right-4 md:right-6 z-[9999] group"
    >
      {/* Pulse Rings */}
      <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
      <span className="absolute inset-0 rounded-full bg-green-500/20 animate-pulse" />

      {/* Main Button */}
      <span className="relative flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-full px-4 py-3 sm:pl-4 sm:pr-5 shadow-2xl shadow-green-500/40 transition-all duration-300 hover:scale-105 active:scale-95">
        <Phone className="w-5 h-5 shrink-0" />

        {/* Show text on bigger mobiles + desktop */}
        <span className="hidden xs:inline font-medium whitespace-nowrap">
          Call Now
        </span>
      </span>
    </a>
  );
}