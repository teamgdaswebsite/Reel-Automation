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
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[#eaeaea]"
          : "bg-white/75 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="lunera-container h-[68px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-lg bg-[#0a0a0a] flex items-center justify-center text-white font-semibold text-[11px] tracking-tight">
            SR
          </div>
          <span className="font-semibold text-[16px] tracking-[-0.03em] text-black">
            StartupRoad <span className="text-[#4686fe]">AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13.5px] font-medium text-[#666666] hover:text-black transition-colors"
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
              className="px-4 py-2 text-[13px]"
            >
              Launch 5 Pages
            </LuneraButton>
          ) : (
            <LuneraButton
              variant="primary"
              href="/#pricing"
              className="px-4 py-2 text-[13px]"
            >
              Launch 5 Pages
            </LuneraButton>
          )}
        </div>

        <button
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg border border-[#eaeaea] text-black"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-b border-[#eaeaea]"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-[#171717] hover:text-[#4686fe] border-b border-[#f4f4f5] last:border-0"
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
