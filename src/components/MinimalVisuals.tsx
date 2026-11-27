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

const REAL_POST_PHOTOS = [
  { img: "/images/real-post-1.jpg", badge: "NEW DROP" },
  { img: "/images/real-post-2.jpg", badge: "20% OFF" },
  { img: "/images/real-post-3.jpg", badge: "4.9 ★" },
  { img: "/images/real-post-4.jpg", badge: "BEST SELLER" },
  { img: "/images/real-reel-founder.jpg", badge: "OFFICIAL" },
  { img: "/images/real-post-5.jpg", badge: "LIMITED" },
  { img: "/images/real-post-6.jpg", badge: "CATALOG" },
  { img: "/images/real-process-1.jpg", badge: "REVIEWS" },
  { img: "/images/real-process-4.jpg", badge: "RESULTS" },
];

function getBrandInitials(brand: string) {
  const clean = brand.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return clean.slice(0, 2) || "YB";
}

function handleSpotlightMove(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

function handleSpotlightLeave(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--spot-x", `-999px`);
  e.currentTarget.style.setProperty("--spot-y", `-999px`);
}

/**
 * 1. Tidemark Editorial Real-Photo Hero Video Poster (plays YouTube inline on click)
 */
export function HeroVideoPoster({ brand }: { brand: string }) {
  return (
    <div className="w-full h-full relative bg-[#0a1630] text-white overflow-hidden select-none">
      {/* Real Editorial Agency Photography Backdrop */}
      <img
        src="/images/real-process-1.jpg"
        alt="StartupRoad AI 5-Page System Walkthrough"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/85 via-[#0a1630]/40 to-[#0b4ecc]/35" />

      {/* Top Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between px-3.5 sm:px-6 pt-3 sm:pt-5">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/16 border border-white/30 backdrop-blur-md text-[10px] sm:text-[11px] font-medium text-white">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5b9dfa] animate-pulse" />
          <span>2-Min Demo · Inline</span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a1630]/55 border border-white/20 backdrop-blur-md text-[11px] font-mono text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
          <span>@{brand}.official · 5 IDs Live</span>
        </span>
      </div>

      {/* Center Frosted Play Button with breathing halo */}
      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            className="absolute w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-white/60"
          />
          <div className="w-13 h-13 sm:w-20 sm:h-20 rounded-full bg-white text-[#0b4ecc] flex items-center justify-center shadow-[0_14px_40px_rgba(6,20,60,0.45)] group-hover:scale-110 transition-transform duration-300 relative z-10">
            <Play className="w-5 h-5 sm:w-8 sm:h-8 fill-[#0b4ecc] ml-0.5 sm:ml-1" />
          </div>
        </div>
      </div>

      {/* Bottom Live System Glass Bar (compact single pill on mobile, full bar on sm+) */}
      <div className="absolute bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-6 z-10 flex items-center justify-center sm:justify-between gap-2 bg-[#0a1630]/60 backdrop-blur-md border border-white/20 rounded-full sm:rounded-2xl px-3.5 sm:px-4 py-1.5 sm:py-2.5 text-[10px] sm:text-[11px] text-white/95">
        <span className="sm:hidden font-medium truncate">
          500+ Reels · 45+ Posts · Bio Link Sales
        </span>
        <span className="hidden sm:inline font-medium">500+ Templated Reels → Traffic</span>
        <span className="hidden sm:inline text-white/45">•</span>
        <span className="hidden sm:inline font-medium">Pinned Comment Promos</span>
        <span className="hidden sm:inline text-white/45">•</span>
        <span className="hidden sm:inline font-medium text-[#a0fab8]">
          45+ Brand Posts + Bio Link → Sales
        </span>
      </div>
    </div>
  );
}

/**
 * 2. Live Interactive 5 Branded Instagram Pages Studio Canvas (REAL PHOTOS inside all 5 Grids + Cursor Spotlight)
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

  return (
    <div
      onMouseMove={handleSpotlightMove}
      onMouseLeave={handleSpotlightLeave}
      className="relative tm-card rounded-[28px] p-5 sm:p-7 overflow-hidden"
    >
      {/* Tidemark Mouse-Tracking Blue Spotlight */}
      <div className="tm-spotlight absolute inset-0 pointer-events-none transition-opacity duration-300" />

      {/* Header Row */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
            01 · 5 Dedicated Pages
          </span>
          <h3 className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0a1630] mt-1">
            All 5 pages created in <span className="text-[#2463eb]">@{brand}</span>&apos;s name.
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#15803d] bg-[#e8f7ee] border border-[#bbf7d0] px-3 py-1.5 rounded-full self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
          <Link2 className="w-3.5 h-3.5" />
          <span>Bio Link on All 5 IDs: wa.me/{brand}</span>
        </div>
      </div>

      {/* Mobile Swipe Hint Bar */}
      <div className="relative z-10 flex lg:hidden items-center justify-between mb-2.5 px-0.5">
        <span className="text-[11px] font-medium text-[#55607a]">
          Tap any ID to inspect
        </span>
        <span className="text-[10.5px] font-mono font-semibold text-[#2463eb]">
          Swipe 5 IDs →
        </span>
      </div>

      {/* 5 Interactive Mini Instagram Profiles: Horizontal App Carousel on Mobile, 5-Col Grid on Desktop */}
      <div className="relative z-10 flex lg:grid lg:grid-cols-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 mb-5 pb-2 lg:pb-0 -mx-2 px-2 lg:mx-0 lg:px-0 no-scrollbar">
        {FIVE_PAGES.map((page, idx) => {
          const isSelected = selectedIdx === idx;
          // Rotate photo order per page so all 5 pages look genuinely distinct and vibrant
          const rotatedPhotos = [
            ...REAL_POST_PHOTOS.slice((idx * 2) % REAL_POST_PHOTOS.length),
            ...REAL_POST_PHOTOS.slice(0, (idx * 2) % REAL_POST_PHOTOS.length),
          ];

          return (
            <motion.button
              key={page.number}
              type="button"
              onClick={() => onSelect(idx)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className={`relative min-w-[205px] sm:min-w-[215px] lg:min-w-0 snap-center flex-shrink-0 text-left rounded-[20px] p-3 border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-white border-[#2463eb] shadow-[0_14px_32px_-14px_rgba(36,99,235,0.34)]"
                  : "bg-white/90 border-[#e7ebf2] hover:border-[#bfd4ff] hover:bg-white"
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="activePageOutline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-[20px] ring-2 ring-[#2463eb]/20 pointer-events-none"
                />
              )}

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-mono font-semibold text-[#55607a]">
                    ID {page.number}
                  </span>
                  <span
                    className={`text-[10px] font-medium px-2 py-0.5 rounded-full transition-colors ${
                      isSelected
                        ? "tm-cobalt-gradient text-white"
                        : "bg-[#f3f5f8] text-[#55607a]"
                    }`}
                  >
                    {page.role}
                  </span>
                </div>

                {/* Profile Header */}
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0a1630] to-[#2463eb] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] font-semibold text-[#0a1630] truncate">
                        @{brand}
                        {page.suffix}
                      </span>
                      <BadgeCheck className="w-3 h-3 text-[#2463eb] flex-shrink-0" />
                    </div>
                    <span className="text-[10px] text-[#55607a] block">{page.monthlyVolume}</span>
                  </div>
                </div>

                {/* Bio Link Pill */}
                <div className="flex items-center gap-1 bg-[#e8f7ee] border border-[#bbf7d0] text-[#15803d] rounded-lg px-2 py-1 text-[10px] font-medium mb-2.5 truncate">
                  <Link2 className="w-2.5 h-2.5 flex-shrink-0" />
                  <span className="truncate">wa.me/{brand}</span>
                </div>

                {/* Real Brand Photography 3x3 Mini Grid */}
                <div className="grid grid-cols-3 gap-1">
                  {rotatedPhotos.slice(0, 9).map((item, tIdx) => (
                    <div
                      key={tIdx}
                      className="relative aspect-square rounded-[6px] overflow-hidden bg-[#f3f5f8]"
                    >
                      <img
                        src={item.img}
                        alt={item.badge}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Selected Page Inspector Strip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 rounded-[20px] bg-[#f6f8fb] border border-[#e7ebf2] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-left"
        >
          <div>
            <span className="text-[10px] font-mono uppercase text-[#55607a] block mb-1">
              Selected ID · {selected.role}
            </span>
            <p className="text-sm font-semibold text-[#0a1630]">
              @{brand}
              {selected.suffix}
            </p>
            <p className="text-xs text-[#55607a] mt-0.5">{selected.description}</p>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-[#2463eb] block mb-1">
              Reel Brand Template Header
            </span>
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#e7ebf2] rounded-xl px-3 py-2 text-xs font-medium text-[#0a1630]">
              <Film className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
              <span>{selected.reelTemplateText}</span>
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-[#15803d] block mb-1">
              Pinned Comment Promo
            </span>
            <p className="text-xs text-[#0a1630] bg-white border border-[#e7ebf2] rounded-xl px-3 py-2 leading-relaxed">
              {selected.pinnedComment}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 5-ID Combined Total Hairline Bar */}
      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-[#e7ebf2]">
        {FIVE_ID_COMBINED_STATS.map((stat) => (
          <div key={stat.label} className="text-left sm:text-center px-2">
            <div className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#0a1630]">
              {stat.value}
            </div>
            <div className="text-xs font-medium text-[#0a1630] mt-0.5">{stat.label}</div>
            <div className="text-[11px] text-[#55607a]">{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 3. Real-Photo Instagram Profile Mockup: Pure Brand Graphics Posts + Bio Link + Highlights
 */
export function PostsBioHighlightsMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);
  const highlights = [
    { label: "Reviews", Icon: Star },
    { label: "Offers", Icon: Tag },
    { label: "Catalog", Icon: BookOpen },
    { label: "Order", Icon: ShoppingBag },
  ];

  return (
    <div className="relative w-full rounded-[20px] bg-gradient-to-b from-[#eaf1ff] to-[#f6f8fb] border border-[#dce7ff] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[270px] bg-white rounded-[24px] border border-[#e7ebf2] shadow-[0_22px_45px_-22px_rgba(10,22,48,0.22)] overflow-hidden">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-[#f3f5f8]">
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-semibold text-[#0a1630]">@{brand}.official</span>
            <BadgeCheck className="w-3.5 h-3.5 text-[#2463eb]" />
          </div>
          <span className="text-[9px] font-mono text-[#2463eb] font-semibold">OFFICIAL</span>
        </div>

        <div className="p-3.5">
          <div className="flex items-center gap-3 mb-2.5">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#0a1630] to-[#2463eb] text-white font-bold text-xs flex items-center justify-center flex-shrink-0 ring-2 ring-[#2463eb]/20">
              {initials}
            </div>
            <div className="flex-1 grid grid-cols-3 text-center">
              <div>
                <div className="text-xs font-semibold text-[#0a1630]">9</div>
                <div className="text-[9px] text-[#55607a]">Posts</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0a1630]">42K</div>
                <div className="text-[9px] text-[#55607a]">Followers</div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0a1630]">100+</div>
                <div className="text-[9px] text-[#55607a]">Reels</div>
              </div>
            </div>
          </div>

          {/* Bio Link Highlight */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(22,163,74,0)",
                "0 0 0 4px rgba(22,163,74,0.14)",
                "0 0 0 0 rgba(22,163,74,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between gap-1.5 bg-[#e8f7ee] border border-[#bbf7d0] rounded-xl px-2.5 py-1.5 mb-3"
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

          {/* 4 Trust Highlights */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {highlights.map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 rounded-full border border-[#2463eb]/35 bg-[#eaf1ff]/60 flex items-center justify-center text-[#2463eb]">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[8.5px] font-medium text-[#55607a]">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 border-t border-[#f3f5f8] mb-2">
            <div className="py-1.5 flex items-center justify-center border-b-2 border-[#0a1630] text-[#0a1630]">
              <LayoutGrid className="w-3.5 h-3.5" />
            </div>
            <div className="py-1.5 flex items-center justify-center text-[#98a2b8]">
              <Film className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* 3x3 REAL BRAND PHOTOGRAPHY POSTS GRID */}
          <div className="grid grid-cols-3 gap-1">
            {REAL_POST_PHOTOS.map((p, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-[7px] overflow-hidden group/tile bg-[#f3f5f8]"
              >
                <img
                  src={p.img}
                  alt={p.badge}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover/tile:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/80 via-transparent to-transparent" />
                <span className="absolute bottom-1 left-1 right-1 text-[6.5px] font-bold tracking-tight text-white truncate">
                  {p.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Real-Photo Vertical 9:16 Branded Reel Template Mockup
 */
export function BrandedReelTemplateMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="relative w-full rounded-[20px] bg-gradient-to-b from-[#dce7ff]/80 to-[#f6f8fb] border border-[#dce7ff] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[238px] aspect-[9/15.2] bg-[#0a1630] rounded-[26px] border-2 border-white shadow-[0_22px_45px_-20px_rgba(10,22,48,0.34)] overflow-hidden flex flex-col justify-between relative">
        {/* TOP BRAND TEMPLATE HEADER (Cobalt Tidemark Gradient) */}
        <div className="relative z-10 tm-cobalt-gradient px-3 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-full bg-white text-[#2463eb] text-[9px] font-bold flex items-center justify-center flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-white truncate">
                @{brand}.official
              </div>
              <div className="text-[8px] text-white/90 font-mono">BRAND TEMPLATE</div>
            </div>
          </div>
          <span className="text-[9px] font-semibold bg-white/22 text-white px-2 py-0.5 rounded-full">
            Follow
          </span>
        </div>

        {/* Live Animated Reel Progress Hairline */}
        <div className="relative z-10 h-[2px] w-full bg-white/20 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "0%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="h-full w-full bg-white"
          />
        </div>

        {/* CENTER REAL-PHOTO VIRAL REEL STAGE */}
        <div className="relative flex-1 flex flex-col items-center justify-end pb-5 px-3 text-center overflow-hidden">
          <img
            src="/images/real-reel-founder.jpg"
            alt="Branded Instagram Reel Frame"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/85 via-[#0a1630]/20 to-transparent" />

          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0a1630]/60 border border-white/25 text-[9px] font-medium text-white backdrop-blur-sm">
            <Sparkles className="w-2.5 h-2.5 text-[#a9cbff]" />
            <span>124K Views</span>
          </div>

          <div className="relative z-10 space-y-2 pr-6 w-full">
            <div className="bg-[#0a1630]/80 backdrop-blur-sm border border-white/20 rounded-xl px-2.5 py-2">
              <p className="text-[10.5px] font-semibold text-white leading-snug">
                3 Mistakes Costing You Daily Buyers
              </p>
            </div>
          </div>

          {/* Right IG Action Icons */}
          <div className="absolute right-2.5 bottom-4 z-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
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
 * 5. Real-Photo Comment Section Brand Promotion Mockup
 */
export function CommentPromoMockup({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="relative w-full rounded-[20px] bg-gradient-to-b from-[#e8f7ee]/85 to-[#f6f8fb] border border-[#dce7ff] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[270px] bg-white rounded-[24px] border border-[#e7ebf2] shadow-[0_22px_45px_-22px_rgba(10,22,48,0.22)] overflow-hidden">
        {/* Real Reel photo peeking above Comments drawer */}
        <div className="relative h-14 overflow-hidden flex items-center justify-between px-4 text-white text-[10px]">
          <img
            src="/images/real-comment-bg.jpg"
            alt="Reel preview"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a1630]/65 backdrop-blur-[1px]" />
          <span className="relative z-10 font-mono font-semibold">REEL COMMENTS</span>
          <span className="relative z-10 text-[9px] bg-white/20 px-2 py-0.5 rounded-full">412</span>
        </div>

        <div className="p-3.5 space-y-3 text-left">
          <div className="w-8 h-1 rounded-full bg-[#e7ebf2] mx-auto -mt-1 mb-2" />

          {/* Pinned Brand Comment */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl bg-[#eaf1ff]/70 border border-[#bfd4ff] p-2.5"
          >
            <div className="flex items-center justify-between gap-1 mb-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 rounded-full tm-cobalt-gradient text-white text-[8px] font-bold flex items-center justify-center flex-shrink-0">
                  {initials}
                </div>
                <span className="text-[10px] font-semibold text-[#0a1630] truncate">
                  @{brand}.official
                </span>
                <BadgeCheck className="w-3 h-3 text-[#2463eb] flex-shrink-0" />
              </div>
              <span className="inline-flex items-center gap-0.5 text-[8px] font-mono font-bold text-[#2463eb] bg-white px-1.5 py-0.5 rounded border border-[#cfe2ff]">
                <Pin className="w-2 h-2" />
                PINNED
              </span>
            </div>
            <p className="text-[10.5px] text-[#0a1630] leading-snug">
              Want pricing or offers? Tap our Bio Link for instant WhatsApp order →
            </p>
          </motion.div>

          {/* Viewer 1 (Real Human Photo Avatar) + Brand Reply */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="space-y-1.5"
          >
            <div className="flex items-start gap-2">
              <img
                src="/images/real-avatar-1.jpg"
                alt="rahul_k"
                className="w-5 h-5 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0 mt-0.5"
              />
              <div>
                <span className="text-[10px] font-semibold text-[#0a1630]">rahul_k</span>
                <p className="text-[10.5px] text-[#55607a]">Price please?</p>
              </div>
            </div>
            <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
              <div className="w-4 h-4 rounded-full tm-cobalt-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {initials}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[9.5px] font-semibold text-[#0a1630]">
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

          {/* Viewer 2 (Real Human Photo Avatar) + Brand Reply */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.28 }}
            className="space-y-1.5 pt-1 border-t border-[#f3f5f8]"
          >
            <div className="flex items-start gap-2">
              <img
                src="/images/real-avatar-2.jpg"
                alt="priya.m"
                className="w-5 h-5 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0 mt-0.5"
              />
              <div>
                <span className="text-[10px] font-semibold text-[#0a1630]">priya.m</span>
                <p className="text-[10.5px] text-[#55607a]">Link send karo!</p>
              </div>
            </div>
            <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
              <div className="w-4 h-4 rounded-full tm-cobalt-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {initials}
              </div>
              <div>
                <span className="text-[9.5px] font-semibold text-[#0a1630]">
                  @{brand}.official
                </span>
                <p className="text-[10px] text-[#55607a]">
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
