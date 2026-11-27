"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Link2,
  Heart,
  MessageCircle,
  Send,
  Pin,
  CheckCircle2,
  Star,
  Tag,
  BookOpen,
  ShoppingBag,
  LayoutGrid,
  Film,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { FIVE_PAGES, FIVE_ID_COMBINED_STATS } from "@/data/lunera-data";

function getBrandInitials(brand: string) {
  const clean = brand.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return clean.slice(0, 2) || "YB";
}

/**
 * 1. Glow-Inspired Deep Petrol Hero Video Poster (cyan inner-glow + floating studio cards)
 */
export function HeroVideoPoster({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);
  return (
    <div className="w-full h-full relative glow-petrol-surface text-white overflow-hidden select-none">
      {/* Subtle architectural dot grid & luminous aqua/azure aurora */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="animate-orb-slow absolute -top-28 left-1/4 w-[460px] h-[250px] rounded-full bg-[#0085ee]/35 blur-[95px] pointer-events-none" />
      <div className="animate-orb-slower absolute -bottom-28 right-1/4 w-[380px] h-[220px] rounded-full bg-[#34d9d9]/22 blur-[95px] pointer-events-none" />

      {/* Top minimal chrome bar */}
      <div className="relative z-10 flex items-center justify-between px-5 sm:px-7 pt-5 sm:pt-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-medium text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-[#72bdf7] animate-pulse" />
          <span>2-Min System Walkthrough · Plays Inline</span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-white/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c2a463]" />
          <span>@{brand}.official</span>
          <span>·</span>
          <span>5 IDs Live</span>
        </span>
      </div>

      {/* Subtle floating studio cards behind Play button */}
      <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-14 pointer-events-none opacity-60">
        <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-[620px]">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-[20px] border border-white/15 bg-white/[0.05] backdrop-blur-xs p-3 text-left"
          >
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-4 h-4 rounded-full glow-azure-gradient text-[8px] font-bold flex items-center justify-center">
                {initials}
              </div>
              <span className="text-[9px] text-white/80 truncate">@{brand}.daily</span>
            </div>
            <div className="h-20 sm:h-28 rounded-xl bg-gradient-to-b from-[#0085ee]/35 to-white/[0.04] border border-white/10 flex flex-col justify-between p-2">
              <span className="text-[8px] font-mono text-[#72bdf7]">BRAND TEMPLATE</span>
              <span className="text-[9px] font-semibold text-white/90">500+ Reels / mo</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-[20px] border border-white/20 bg-white/[0.08] backdrop-blur-xs p-3 text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] text-white/90 font-medium truncate">
                @{brand}.official
              </span>
              <span className="w-2 h-2 rounded-full bg-[#c2a463] flex-shrink-0" />
            </div>
            <div className="grid grid-cols-3 gap-1 h-20 sm:h-28">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className={`rounded-md border border-white/10 ${
                    i % 2 === 0 ? "bg-[#0085ee]/35" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.8, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-[20px] border border-white/15 bg-white/[0.05] backdrop-blur-xs p-3 text-left flex flex-col justify-between"
          >
            <span className="text-[8px] font-mono text-[#a0fab8]">PINNED COMMENT</span>
            <div className="space-y-1.5 my-2">
              <div className="h-2.5 w-full rounded bg-white/20" />
              <div className="h-2.5 w-4/5 rounded bg-[#0085ee]/45" />
              <div className="h-2.5 w-3/4 rounded bg-[#34d9d9]/35" />
            </div>
            <span className="text-[9px] font-medium text-white/85">→ Bio Link Sales</span>
          </motion.div>
        </div>
      </div>

      {/* Center Frosted Play Button with gentle breathing radar ring */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.38, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
            className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#72bdf7]/50"
          />
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-[#102329] flex items-center justify-center shadow-[0_0_60px_rgba(0,133,238,0.55)] group-hover:scale-110 transition-transform duration-300 relative z-10">
            <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-[#102329] ml-1" />
          </div>
        </div>
      </div>

      {/* Bottom Subtle Label Strip */}
      <div className="absolute bottom-5 inset-x-6 z-10 flex items-center justify-between text-[11px] text-white/65">
        <span>Reels → Traffic</span>
        <span className="hidden sm:inline">Comments → Brand Promo</span>
        <span>Posts + Bio Link → Sales</span>
      </div>
    </div>
  );
}

/**
 * 2. Live Interactive 5 Branded Instagram Pages Studio Canvas (Glow tactile cards + warm porcelain well)
 */
export function FivePagesStudioPreview({
  brand,
  selectedIdx,
  onSelect,
}: {
  brand: string;
  selectedIdx: number;
  onSelect: (idx: number) => void;
}) {
  const initials = getBrandInitials(brand);
  const selected = FIVE_PAGES[selectedIdx];

  const miniTileSets = [
    ["NEW", "OFFER", "BEST", "4.9★", "SHOP", "20%", "PRO", "BUY", "TOP"],
    ["20%", "DEAL", "SAVE", "SALE", "PACK", "VIP", "HOT", "LIVE", "WIN"],
    ["4.9★", "REAL", "ROI", "WIN", "5.0★", "CASE", "TOP", "LIVE", "PRO"],
    ["TIP", "3X", "FAQ", "LIST", "HOW", "PRO", "TOP", "SAVE", "WIN"],
    ["HOT", "NEW", "TOP", "NOW", "LIVE", "TIP", "PRO", "BUY", "GO"],
  ];

  return (
    <div className="relative glow-card rounded-[32px] p-5 sm:p-8 overflow-hidden">
      {/* Header Row */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-[10.5px] font-mono font-medium uppercase tracking-wider text-[#0085ee]">
            01 · 5 Dedicated Pages
          </span>
          <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#212121] mt-1">
            All 5 pages created in <span className="text-[#0085ee]">@{brand}</span>&apos;s name.
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#15803d] bg-[#f0fdf4] border border-[#bbf7d0] px-3 py-1.5 rounded-full self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
          <Link2 className="w-3.5 h-3.5" />
          <span>Bio Link on All 5 IDs: wa.me/{brand}</span>
        </div>
      </div>

      {/* 5 Interactive Mini Profile Screens inside recessed porcelain well */}
      <div className="relative z-10 glow-well rounded-[24px] p-3.5 sm:p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {FIVE_PAGES.map((page, idx) => {
            const isSelected = selectedIdx === idx;
            const tiles = miniTileSets[idx];

            return (
              <motion.button
                key={page.number}
                type="button"
                onClick={() => onSelect(idx)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`relative text-left rounded-[20px] p-3.5 border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-[#0085ee] shadow-[0_10px_28px_-12px_rgba(0,133,238,0.34)]"
                    : "bg-white/85 border-[#ebebeb] hover:border-[#d4d2ce] hover:bg-white"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activePageOutline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[20px] ring-2 ring-[#0085ee]/18 pointer-events-none"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-semibold text-[#888888]">
                      ID {page.number}
                    </span>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors ${
                        isSelected
                          ? "glow-azure-gradient text-white"
                          : "bg-[#f8f7f7] border border-[#ebebeb] text-[#696969]"
                      }`}
                    >
                      {page.role}
                    </span>
                  </div>

                  {/* Profile Header */}
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#102329] to-[#0085ee] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] font-semibold text-[#212121] truncate">
                          @{brand}
                          {page.suffix}
                        </span>
                        <BadgeCheck className="w-3 h-3 text-[#0085ee] flex-shrink-0" />
                      </div>
                      <span className="text-[10px] text-[#696969] block">{page.monthlyVolume}</span>
                    </div>
                  </div>

                  {/* Bio Link Pill */}
                  <div className="flex items-center gap-1 bg-[#f0fdf4] border border-[#dcfce7] text-[#15803d] rounded-lg px-2 py-1 text-[10px] font-medium mb-3 truncate">
                    <Link2 className="w-2.5 h-2.5 flex-shrink-0" />
                    <span className="truncate">wa.me/{brand}</span>
                  </div>

                  {/* Pure Brand 3x3 Mini Poster Grid */}
                  <div className="grid grid-cols-3 gap-1">
                    {tiles.map((label, tIdx) => (
                      <div
                        key={tIdx}
                        className={`aspect-square rounded-[6px] flex items-center justify-center text-[7px] font-bold tracking-tight ${
                          tIdx % 4 === 0
                            ? "bg-[#102329] text-white"
                            : tIdx % 2 === 0
                            ? "bg-[#eff7ff] text-[#0085ee] border border-[#d6ebff]"
                            : "bg-[#f8f7f7] text-[#212121] border border-[#ebebeb]"
                        }`}
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Live Selected Page Inspector Strip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="relative z-10 rounded-[20px] bg-[#f8f7f7] border border-[#ebebeb] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left"
        >
          <div>
            <span className="text-[10px] font-mono uppercase text-[#696969] block mb-1">
              Selected ID · {selected.role}
            </span>
            <p className="text-sm font-semibold text-[#212121]">
              @{brand}
              {selected.suffix}
            </p>
            <p className="text-xs text-[#696969] mt-0.5">{selected.description}</p>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-[#0085ee] block mb-1">
              Reel Brand Template Header
            </span>
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#ebebeb] rounded-xl px-3 py-2 text-xs font-medium text-[#212121] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              <Film className="w-3.5 h-3.5 text-[#0085ee] flex-shrink-0" />
              <span>{selected.reelTemplateText}</span>
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-[#16a34a] block mb-1">
              Pinned Comment Promo
            </span>
            <p className="text-xs text-[#212121] bg-white border border-[#ebebeb] rounded-xl px-3 py-2 leading-relaxed shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
              {selected.pinnedComment}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 5-ID Combined Total Hairline Bar */}
      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-[#ebebeb]">
        {FIVE_ID_COMBINED_STATS.map((stat) => (
          <div key={stat.label} className="text-left sm:text-center px-2">
            <div className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#212121]">
              {stat.value}
            </div>
            <div className="text-xs font-medium text-[#212121] mt-0.5">{stat.label}</div>
            <div className="text-[11px] text-[#696969]">{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 3. Live Razor-Sharp Mockup: Posts Grid (Pure Branding) + Bio Link + Highlights = Sales
 */
export function PostsBioHighlightsMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);
  const highlights = [
    { label: "Reviews", Icon: Star },
    { label: "Offers", Icon: Tag },
    { label: "Catalog", Icon: BookOpen },
    { label: "Order", Icon: ShoppingBag },
  ];
  const posters = [
    { top: "OFFICIAL", main: "20% OFF", dark: true },
    { top: "CATALOG", main: "BEST SELLER", dark: false },
    { top: "TRUST", main: "4.9 ★", dark: false, blue: true },
    { top: "LIMITED", main: "NEW DROP", dark: false, blue: true },
    { top: brand.toUpperCase().slice(0, 8), main: "QUALITY", dark: true },
    { top: "DIRECT", main: "WHATSAPP", dark: false },
    { top: "PROOF", main: "1.2K+ CLIENTS", dark: false },
    { top: "OFFER", main: "FREE DEMO", dark: false, blue: true },
    { top: "ORDER", main: "TAP BIO", dark: true },
  ];

  return (
    <div className="relative w-full rounded-[24px] glow-well p-5 sm:p-6 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[265px] bg-white rounded-[28px] border border-[#e6e5e3] glow-device-shadow overflow-hidden">
        <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-[#f2f1ef]">
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-semibold text-[#212121]">@{brand}.official</span>
            <BadgeCheck className="w-3.5 h-3.5 text-[#0085ee]" />
          </div>
          <span className="text-[9px] font-mono text-[#c2a463] font-semibold">OFFICIAL</span>
        </div>

        <div className="p-3.5">
          <div className="flex items-center gap-3 mb-2.5">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#102329] to-[#0085ee] text-white font-bold text-xs flex items-center justify-center flex-shrink-0 ring-2 ring-[#0085ee]/18">
              {initials}
            </div>
            <div className="flex-1 grid grid-cols-3 text-center">
              <div>
                <div className="text-xs font-semibold text-[#212121]">9</div>
                <div className="text-[9px] text-[#696969]">Posts</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#212121]">42K</div>
                <div className="text-[9px] text-[#696969]">Followers</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#212121]">100+</div>
                <div className="text-[9px] text-[#696969]">Reels</div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(22,163,74,0)",
                "0 0 0 4px rgba(22,163,74,0.14)",
                "0 0 0 0 rgba(22,163,74,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between gap-1.5 bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl px-2.5 py-1.5 mb-3"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <Link2 className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
              <span className="text-[10px] font-semibold text-[#15803d] truncate">
                wa.me/{brand}
              </span>
            </div>
            <span className="text-[8px] font-mono font-bold uppercase text-[#16a34a] bg-white px-1.5 py-0.5 rounded-md border border-[#dcfce7]">
              Bio Link
            </span>
          </motion.div>

          <div className="grid grid-cols-4 gap-2 mb-3">
            {highlights.map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 rounded-full border border-[#0085ee]/35 bg-[#f8f7f7] flex items-center justify-center text-[#0085ee] transition-transform hover:scale-105">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[8.5px] font-medium text-[#696969]">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 border-t border-[#f2f1ef] mb-2">
            <div className="py-1.5 flex items-center justify-center border-b-2 border-[#102329] text-[#102329]">
              <LayoutGrid className="w-3.5 h-3.5" />
            </div>
            <div className="py-1.5 flex items-center justify-center text-[#a1a1aa]">
              <Film className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {posters.map((p, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-[7px] p-1.5 flex flex-col justify-between text-left transition-transform duration-200 hover:scale-[1.06] ${
                  p.dark
                    ? "bg-[#102329] text-white"
                    : p.blue
                    ? "glow-azure-gradient text-white"
                    : "bg-[#f8f7f7] text-[#212121] border border-[#ebebeb]"
                }`}
              >
                <span className="text-[6px] font-mono opacity-75 truncate">{p.top}</span>
                <span className="text-[7.5px] font-bold leading-tight">{p.main}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Live Razor-Sharp Mockup: Vertical 9:16 Reel With Live Playing Progress + Glow Brand Template
 */
export function BrandedReelTemplateMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="relative w-full rounded-[24px] glow-well p-5 sm:p-6 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[236px] aspect-[9/15.2] bg-[#102329] rounded-[28px] border border-white/15 glow-device-shadow overflow-hidden flex flex-col justify-between relative">
        {/* TOP BRAND TEMPLATE HEADER (Glow luminous azure gradient) */}
        <div className="relative z-10 glow-azure-gradient px-3 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-full bg-white text-[#0085ee] text-[9px] font-bold flex items-center justify-center flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-white truncate">
                @{brand}.official
              </div>
              <div className="text-[8px] text-white/90 font-mono">BRAND TEMPLATE</div>
            </div>
          </div>
          <span className="text-[9px] font-semibold bg-white/25 text-white px-2 py-0.5 rounded-full">
            Follow
          </span>
        </div>

        {/* Live Animated Reel Progress Hairline */}
        <div className="relative z-10 h-[2px] w-full bg-white/15 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "0%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="h-full w-full bg-white/90"
          />
        </div>

        {/* CENTER VIRAL REEL STAGE (Petrol inner glow) */}
        <div className="relative flex-1 flex flex-col items-center justify-center px-4 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#102329] via-[#0c1a20] to-[#081216]" />
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-[#34d9d9]/25 blur-2xl pointer-events-none"
          />

          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-medium text-white backdrop-blur-xs">
            <Sparkles className="w-2.5 h-2.5 text-[#72bdf7]" />
            <span>124K Views</span>
          </div>

          <div className="relative z-10 space-y-2.5 my-auto pr-5">
            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 rounded-full bg-white/15 border border-white/30 backdrop-blur-md flex items-center justify-center mx-auto"
            >
              <Play className="w-4 h-4 fill-white text-white ml-0.5" />
            </motion.div>
            <div className="bg-black/65 border border-white/15 rounded-xl px-3 py-2">
              <p className="text-[11px] font-semibold text-white leading-snug">
                3 Mistakes Costing You Daily Buyers
              </p>
            </div>
          </div>

          {/* Right IG Action Icons */}
          <div className="absolute right-2.5 bottom-4 z-10 flex flex-col items-center gap-2.5 text-white/90">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span className="text-[8px] mt-0.5">18K</span>
            </motion.div>
            <div className="flex flex-col items-center">
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="text-[8px] mt-0.5">412</span>
            </div>
            <div className="flex flex-col items-center">
              <Send className="w-3.5 h-3.5" />
              <span className="text-[8px] mt-0.5">3.2K</span>
            </div>
          </div>
        </div>

        {/* BOTTOM BRAND CTA BAR */}
        <div className="relative z-10 bg-[#16a34a] px-3 py-2.5 flex items-center justify-between text-white overflow-hidden">
          <div className="animate-sheen absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
          <span className="relative z-10 text-[10px] font-semibold">Tap Bio Link to Order</span>
          <span className="relative z-10 text-[10px] font-mono bg-white/20 px-1.5 py-0.5 rounded">
            →
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Live Razor-Sharp Mockup: Comment Section Brand Promotion
 */
export function CommentPromoMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="relative w-full rounded-[24px] glow-well p-5 sm:p-6 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[265px] bg-white rounded-[28px] border border-[#e6e5e3] glow-device-shadow overflow-hidden">
        <div className="h-11 bg-[#102329] px-4 flex items-center justify-between text-white/85 text-[10px]">
          <span className="font-mono">REEL COMMENTS</span>
          <span className="text-[9px] bg-white/15 px-2 py-0.5 rounded-full">412</span>
        </div>

        <div className="p-3.5 space-y-3 text-left">
          <div className="w-8 h-1 rounded-full bg-[#e6e5e3] mx-auto -mt-1 mb-2" />

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl bg-[#f0f8ff] border border-[#0085ee]/30 p-2.5"
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 rounded-full glow-azure-gradient text-white text-[8px] font-bold flex items-center justify-center flex-shrink-0">
                  {initials}
                </div>
                <span className="text-[10px] font-semibold text-[#212121] truncate">
                  @{brand}.official
                </span>
                <BadgeCheck className="w-3 h-3 text-[#0085ee] flex-shrink-0" />
              </div>
              <span className="inline-flex items-center gap-0.5 text-[8px] font-mono font-bold text-[#0085ee] bg-white px-1.5 py-0.5 rounded border border-[#d6ebff]">
                <Pin className="w-2 h-2" />
                PINNED
              </span>
            </div>
            <p className="text-[10.5px] text-[#212121] leading-snug">
              Want pricing or offers? Tap our Bio Link for instant WhatsApp order →
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="space-y-1.5"
          >
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-[#f8f7f7] border border-[#ebebeb] text-[8px] font-semibold text-[#696969] flex items-center justify-center flex-shrink-0 mt-0.5">
                RK
              </div>
              <div>
                <span className="text-[10px] font-semibold text-[#212121]">rahul_k</span>
                <p className="text-[10.5px] text-[#696969]">Price please?</p>
              </div>
            </div>
            <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
              <div className="w-4 h-4 rounded-full glow-azure-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {initials}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[9.5px] font-semibold text-[#212121]">
                    @{brand}.official
                  </span>
                  <CheckCircle2 className="w-2.5 h-2.5 text-[#16a34a]" />
                </div>
                <p className="text-[10px] text-[#15803d] font-medium">
                  Tap our Bio Link for instant WhatsApp pricing!
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.28 }}
            className="space-y-1.5 pt-1 border-t border-[#f2f1ef]"
          >
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-[#f8f7f7] border border-[#ebebeb] text-[8px] font-semibold text-[#696969] flex items-center justify-center flex-shrink-0 mt-0.5">
                PM
              </div>
              <div>
                <span className="text-[10px] font-semibold text-[#212121]">priya.m</span>
                <p className="text-[10.5px] text-[#696969]">Link send karo!</p>
              </div>
            </div>
            <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
              <div className="w-4 h-4 rounded-full glow-azure-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {initials}
              </div>
              <div>
                <span className="text-[9.5px] font-semibold text-[#212121]">
                  @{brand}.official
                </span>
                <p className="text-[10px] text-[#696969]">
                  Link is right in our Bio — tap to order →
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
