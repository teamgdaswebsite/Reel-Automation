"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LuneraButton } from "./ui/MotionPrimitives";

export function Navbar({ onDeployClick }: { onDeployClick?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Live Preview", href: "/#visual-proof" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1060px] mx-auto h-[58px] px-4 sm:px-5 rounded-full flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border border-[#ebebeb] shadow-[0_2px_8px_rgba(14,52,69,0.06),0_10px_28px_-8px_rgba(14,52,69,0.12)]"
            : "bg-white/75 backdrop-blur-md border border-[#ebebeb]/80 shadow-[0_1px_4px_rgba(12,12,13,0.05)]"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-full glow-azure-gradient flex items-center justify-center text-white font-semibold text-[11px] tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            SR
          </div>
          <span className="font-semibold text-[15px] tracking-[-0.03em] text-[#212121]">
            StartupRoad <span className="text-[#0085ee]">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-[#696969] hover:text-black transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          {onDeployClick ? (
            <LuneraButton
              variant="primary"
              onClick={onDeployClick}
              className="px-4 py-2 text-[12.5px]"
            >
              Launch 5 Pages
            </LuneraButton>
          ) : (
            <LuneraButton
              variant="primary"
              href="/#pricing"
              className="px-4 py-2 text-[12.5px]"
            >
              Launch 5 Pages
            </LuneraButton>
          )}
        </div>

        <button
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-full border border-[#ebebeb] text-black bg-white"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -6 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden mt-2 max-w-[1060px] mx-auto overflow-hidden bg-white/95 backdrop-blur-xl rounded-[24px] border border-[#ebebeb] shadow-[0_14px_34px_-10px_rgba(14,52,69,0.16)]"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-[#212121] hover:text-[#0085ee] border-b border-[#f4f3f1] last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <LuneraButton
                  variant="primary"
                  href="/#pricing"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Launch 5 Pages
                </LuneraButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
