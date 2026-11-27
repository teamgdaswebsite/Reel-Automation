"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LuneraButton } from "./ui/MotionPrimitives";

export function Navbar({
  onDeployClick,
  overSky = false,
}: {
  onDeployClick?: () => void;
  overSky?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLightMode = !overSky || scrolled;

  const navLinks = [
    { label: "Live Preview", href: "/#visual-proof" },
    { label: "Process", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`${
        overSky ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 px-4 sm:px-6 pt-3 pb-2 pointer-events-none`}
    >
      <div
        className={`pointer-events-auto max-w-[1060px] mx-auto h-[50px] sm:h-[58px] px-3.5 sm:px-5 rounded-full flex items-center justify-between transition-all duration-300 ${
          isLightMode
            ? "bg-white/92 backdrop-blur-xl border border-[#e7ebf2] shadow-[0_6px_24px_-8px_rgba(10,22,48,0.12)]"
            : "bg-white/14 backdrop-blur-xl border border-white/28 shadow-[0_8px_28px_-10px_rgba(6,20,60,0.22)]"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center font-semibold text-[11px] tracking-tight transition-colors ${
              isLightMode
                ? "tm-cobalt-gradient text-white"
                : "bg-white text-[#0b4ecc]"
            }`}
          >
            SR
          </div>
          <span
            className={`font-semibold text-[15px] tracking-[-0.03em] transition-colors ${
              isLightMode ? "text-[#0a1630]" : "text-white"
            }`}
          >
            StartupRoad{" "}
            <span className={isLightMode ? "text-[#2463eb]" : "text-[#cfe2ff]"}>AI</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-[13px] font-medium transition-colors ${
                isLightMode
                  ? "text-[#55607a] hover:text-[#0a1630]"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          {onDeployClick ? (
            <LuneraButton
              variant={isLightMode ? "blue" : "white"}
              onClick={onDeployClick}
              className="px-4 py-2 text-[12.5px]"
            >
              Launch 5 Pages
            </LuneraButton>
          ) : (
            <LuneraButton
              variant={isLightMode ? "blue" : "white"}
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
          className={`md:hidden p-2 rounded-full border transition-colors ${
            isLightMode
              ? "border-[#e7ebf2] text-[#0a1630] bg-white"
              : "border-white/30 text-white bg-white/15"
          }`}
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
            className="pointer-events-auto md:hidden mt-2 max-w-[1060px] mx-auto overflow-hidden bg-white/95 backdrop-blur-xl rounded-[24px] border border-[#e7ebf2] shadow-[0_18px_40px_-14px_rgba(10,22,48,0.2)]"
          >
            <div className="px-5 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-[#0a1630] hover:text-[#2463eb] border-b border-[#f3f5f8] last:border-0"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                {onDeployClick ? (
                  <LuneraButton
                    variant="blue"
                    onClick={() => {
                      setMobileOpen(false);
                      onDeployClick();
                    }}
                    className="w-full"
                  >
                    Launch 5 Pages
                  </LuneraButton>
                ) : (
                  <LuneraButton
                    variant="blue"
                    href="/#pricing"
                    onClick={() => setMobileOpen(false)}
                    className="w-full"
                  >
                    Launch 5 Pages
                  </LuneraButton>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
