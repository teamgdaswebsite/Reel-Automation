"use client";

import React from "react";
import { LUNERA_ASSETS } from "@/data/lunera-data";

/**
 * Floating WhatsApp Chat Button
 * - Positioned cleanly above the mobile bottom app dock (bottom-21 on mobile, bottom-6 on md+)
 * - Uses official brand WhatsApp emblem with soft live halo + desktop hover label
 */
export function FloatingWhatsApp() {
  const defaultMessage =
    "Hi StartupRoad AI! I want to know more about launching 5 branded Instagram pages for my business.";
  const href = `https://wa.me/${LUNERA_ASSETS.whatsappNumber}?text=${encodeURIComponent(
    defaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with StartupRoad AI on WhatsApp (+91 99398 62765)"
      className="fixed right-4 sm:right-6 bottom-21 md:bottom-6 z-40 group flex items-center gap-2.5 select-none"
    >
      {/* Sleek frosted label shown on desktop hover */}
      <span className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#e2e8f0] text-[12px] font-semibold text-[#0a1630] shadow-[0_10px_28px_-8px_rgba(10,22,48,0.22)] opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
        Chat on WhatsApp
      </span>

      {/* Floating WhatsApp Circular Action Button */}
      <span className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_14px_32px_-6px_rgba(18,140,126,0.6)] border-2 border-white/85 group-hover:scale-108 group-active:scale-95 transition-transform duration-200">
        {/* Subtle ambient pulse halo */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:2.6s] pointer-events-none" />

        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="relative z-10 w-7 h-7 sm:w-[30px] sm:h-[30px]"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.35.614 4.644 1.78 6.666L2.667 29.333l6.835-1.792A13.28 13.28 0 0 0 16.004 29.333c7.364 0 13.33-5.969 13.33-13.333 0-7.364-5.966-13.333-13.33-13.333zm7.768 18.88c-.324.913-1.89 1.745-2.616 1.855-.672.101-1.522.144-2.456-.153-.567-.18-1.294-.42-2.226-.823-3.918-1.692-6.477-5.636-6.672-5.897-.195-.261-1.594-2.12-1.594-4.043 0-1.923 1.008-2.868 1.366-3.259.358-.391.781-.489 1.041-.489.26 0 .52.002.748.014.24.012.562-.091.879.672.325.782 1.106 2.699 1.204 2.895.098.195.163.424.033.685-.13.26-.195.423-.39.651-.196.228-.411.51-.586.684-.195.195-.398.407-.171.798.228.391 1.012 1.67 2.174 2.707 1.494 1.332 2.753 1.744 3.144 1.94.391.195.619.163.847-.098.228-.26.976-1.14 1.236-1.531.26-.391.521-.325.88-.195.357.13 2.278 1.074 2.668 1.27.391.195.651.293.748.456.098.163.098.943-.226 1.856z" />
        </svg>
      </span>
    </a>
  );
}
