"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#f6f8fb] border-t border-[#e7ebf2] pt-12 pb-28 md:py-14">
      <div className="lunera-container">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-[#e7ebf2]">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full tm-cobalt-gradient flex items-center justify-center text-white font-semibold text-[11px]">
                SR
              </div>
              <span className="font-semibold text-[15px] tracking-[-0.03em] text-[#0a1630]">
                StartupRoad <span className="text-[#2463eb]">AI</span>
              </span>
            </Link>
            <p className="text-[13px] text-[#55607a] leading-relaxed">
              5 branded Instagram pages built, checked, and scaled for daily organic sales.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 sm:gap-14 text-[13px]">
            <div>
              <p className="font-semibold text-[#0a1630] mb-3 text-[11px] uppercase tracking-wider">
                Product
              </p>
              <ul className="space-y-2.5 text-[#55607a]">
                <li>
                  <Link href="/#visual-proof" className="hover:text-[#0a1630] transition-colors">
                    Live Preview
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="hover:text-[#0a1630] transition-colors">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-[#0a1630] transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-[#0a1630] mb-3 text-[11px] uppercase tracking-wider">
                Resources
              </p>
              <ul className="space-y-2.5 text-[#55607a]">
                <li>
                  <Link href="/blog" className="hover:text-[#0a1630] transition-colors">
                    Playbooks
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-[#0a1630] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0a1630] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-[#0a1630] mb-3 text-[11px] uppercase tracking-wider">
                Legal
              </p>
              <ul className="space-y-2.5 text-[#55607a]">
                <li>
                  <Link
                    href="/legal-terms/privacy-policy"
                    className="hover:text-[#0a1630] transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal-terms/privacy-policy"
                    className="hover:text-[#0a1630] transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6b7690]">
          <p>© 2026 StartupRoad AI. All rights reserved.</p>
          <p className="font-mono">5 Branded IDs · 500+ Reels / mo · Zero Filming</p>
        </div>
      </div>
    </footer>
  );
}
