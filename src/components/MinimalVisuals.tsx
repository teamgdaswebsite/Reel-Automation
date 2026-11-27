"use client";

import React, { useState } from "react";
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
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Users,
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

/**
 * 1. Tidemark Editorial Real-Photo Hero Video Poster (plays YouTube inline on click)
 */
export function HeroVideoPoster({ brand }: { brand: string }) {
  return (
    <div className="w-full h-full relative bg-[#0a1630] text-white overflow-hidden select-none">
      <img
        src="/images/real-process-1.jpg"
        alt="StartupRoad AI 5-Page System Walkthrough"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/85 via-[#0a1630]/40 to-[#0b4ecc]/35" />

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
 * STAGE VIEW 01: Clean Account-Switcher Architecture (5 Branded Pages → 1 Bio Link)
 * Zero 45-thumbnail clutter — instant 2-second visual clarity!
 */
function StageFivePages({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full max-w-[390px] mx-auto flex flex-col items-center">
      {/* Crisp Instagram Account Switcher Card */}
      <div className="w-full bg-white rounded-[24px] border border-[#e7ebf2] shadow-[0_24px_50px_-24px_rgba(10,22,48,0.22)] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#f1f5f9] flex items-center justify-between bg-[#f8faff]">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-[#2463eb]" />
            <span className="text-[11px] font-semibold text-[#0a1630]">
              Your 5 Branded Accounts
            </span>
          </div>
          <span className="text-[10px] font-mono font-semibold text-[#2463eb] bg-[#eaf1ff] px-2 py-0.5 rounded-full">
            100% Owned By You
          </span>
        </div>

        <div className="divide-y divide-[#f3f5f8]">
          {FIVE_PAGES.map((page, idx) => (
            <motion.div
              key={page.number}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-[#f8faff] transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0a1630] to-[#2463eb] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                  {initials}
                </div>
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-[12.5px] font-semibold text-[#0a1630] truncate">
                      @{brand}
                      {page.suffix}
                    </span>
                    <BadgeCheck className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
                  </div>
                  <span className="text-[10.5px] text-[#55607a] block">
                    {page.monthlyVolume}
                  </span>
                </div>
              </div>

              <span className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#f3f5f8] text-[#0a1630] flex-shrink-0">
                {page.role}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Crisp Visual Funnel Arrow Connecting All 5 IDs → Your Single Bio Link */}
      <div className="flex flex-col items-center my-2.5 text-[#2463eb]">
        <div className="w-[1.5px] h-4 bg-[#bfd4ff]" />
        <div className="w-6 h-6 rounded-full bg-white border border-[#bfd4ff] flex items-center justify-center shadow-xs">
          <ArrowDown className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Shared Bio Link + Combined Monthly Output Pill */}
      <div className="w-full bg-[#0a1630] text-white rounded-[20px] px-4 py-3.5 flex items-center justify-between gap-3 shadow-[0_18px_36px_-16px_rgba(10,22,48,0.45)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#16a34a] flex items-center justify-center flex-shrink-0">
            <Link2 className="w-4 h-4 text-white" />
          </div>
          <div className="text-left min-w-0">
            <span className="text-[10px] font-mono text-[#a0fab8] block">
              YOUR BIO LINK ON ALL 5 IDs
            </span>
            <span className="text-[13px] font-semibold text-white truncate block">
              wa.me/{brand}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <span className="text-[12px] font-semibold text-white block">500+ Reels</span>
          <span className="text-[10px] text-[#a9cbff] block">+ 45 Brand Posts</span>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 02: ONE Big, Focused 9:16 Branded Reel + Clean Callout Labels
 */
function StageBrandedReel({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        {/* Desktop Floating Precision Callout Left (Top Brand Template) */}
        <div className="hidden xl:flex items-center gap-2 absolute -left-44 top-6 z-20">
          <div className="bg-white border border-[#dce7ff] rounded-xl px-3 py-1.5 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-[#2463eb] block">TOP FRAME</span>
            <span className="text-[11px] font-semibold text-[#0a1630]">Your Brand Header</span>
          </div>
          <div className="w-6 h-[1.5px] bg-[#2463eb]/50" />
        </div>

        {/* Desktop Floating Precision Callout Right (Bottom CTA) */}
        <div className="hidden xl:flex items-center gap-2 absolute -right-44 bottom-6 z-20">
          <div className="w-6 h-[1.5px] bg-[#16a34a]/50" />
          <div className="bg-white border border-[#bbf7d0] rounded-xl px-3 py-1.5 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-[#16a34a] block">BOTTOM CTA</span>
            <span className="text-[11px] font-semibold text-[#0a1630]">Bio Link On Every Reel</span>
          </div>
        </div>

        {/* ONE Crisp Vertical 9:16 Phone */}
        <div className="w-[248px] sm:w-[262px] aspect-[9/15] bg-[#0a1630] rounded-[28px] border-[3px] border-white shadow-[0_26px_54px_-20px_rgba(10,22,48,0.38)] overflow-hidden flex flex-col justify-between relative">
          {/* Top Brand Template Banner */}
          <div className="relative z-10 tm-cobalt-gradient px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-full bg-white text-[#2463eb] text-[9px] font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <div className="min-w-0 text-left">
                <div className="text-[10.5px] font-semibold text-white truncate">
                  @{brand}.official
                </div>
                <div className="text-[8px] text-white/90 font-mono">BRAND TEMPLATE</div>
              </div>
            </div>
            <span className="text-[9.5px] font-semibold bg-white/22 text-white px-2.5 py-0.5 rounded-full">
              Follow
            </span>
          </div>

          {/* Animated Progress Bar */}
          <div className="relative z-10 h-[2.5px] w-full bg-white/20 overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "0%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="h-full w-full bg-white"
            />
          </div>

          {/* Real Founder Video Frame */}
          <div className="relative flex-1 flex flex-col items-center justify-end pb-5 px-3 text-center overflow-hidden">
            <img
              src="/images/real-reel-founder.jpg"
              alt="Branded Instagram Reel Frame"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/85 via-[#0a1630]/15 to-transparent" />

            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0a1630]/65 border border-white/25 text-[9.5px] font-medium text-white backdrop-blur-sm">
              <Sparkles className="w-2.5 h-2.5 text-[#a9cbff]" />
              <span>124K Organic Views</span>
            </div>

            <div className="relative z-10 pr-7 w-full">
              <div className="bg-[#0a1630]/82 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-2">
                <p className="text-[11px] font-semibold text-white leading-snug">
                  3 Mistakes Costing You Daily Buyers
                </p>
              </div>
            </div>

            <div className="absolute right-2.5 bottom-4 z-10 flex flex-col items-center gap-2.5 text-white drop-shadow">
              <div className="flex flex-col items-center">
                <Heart className="w-4 h-4 fill-white" />
                <span className="text-[8.5px] mt-0.5">18K</span>
              </div>
              <div className="flex flex-col items-center">
                <MessageCircle className="w-4 h-4" />
                <span className="text-[8.5px] mt-0.5">412</span>
              </div>
              <div className="flex flex-col items-center">
                <Send className="w-4 h-4" />
                <span className="text-[8.5px] mt-0.5">3.2K</span>
              </div>
            </div>
          </div>

          {/* Bottom Bio CTA Strip */}
          <div className="relative z-10 bg-[#16a34a] px-3.5 py-2.5 flex items-center justify-between text-white overflow-hidden">
            <div className="animate-sheen absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
            <span className="relative z-10 text-[10.5px] font-semibold">Tap Bio Link to Order</span>
            <span className="relative z-10 text-[10px] font-mono bg-white/20 px-1.5 py-0.5 rounded">
              →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 03: ONE Big, Focused Comments Brand Promotion Drawer
 */
function StageCommentPromo({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full max-w-[310px] mx-auto bg-white rounded-[26px] border border-[#e7ebf2] shadow-[0_26px_54px_-22px_rgba(10,22,48,0.24)] overflow-hidden">
      <div className="relative h-16 overflow-hidden flex items-center justify-between px-4 text-white text-[10.5px]">
        <img
          src="/images/real-comment-bg.jpg"
          alt="Reel preview"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0a1630]/68 backdrop-blur-[1px]" />
        <span className="relative z-10 font-mono font-semibold">REEL COMMENTS</span>
        <span className="relative z-10 text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full">
          412 comments
        </span>
      </div>

      <div className="p-4 space-y-3.5 text-left">
        <div className="w-9 h-1 rounded-full bg-[#e7ebf2] mx-auto -mt-1.5 mb-2" />

        {/* Pinned Brand Comment */}
        <div className="rounded-2xl bg-[#eaf1ff]/80 border border-[#bfd4ff] p-3">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-5 h-5 rounded-full tm-cobalt-gradient text-white text-[8px] font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <span className="text-[11px] font-semibold text-[#0a1630] truncate">
                @{brand}.official
              </span>
              <BadgeCheck className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
            </div>
            <span className="inline-flex items-center gap-0.5 text-[8.5px] font-mono font-bold text-[#2463eb] bg-white px-2 py-0.5 rounded-full border border-[#cfe2ff]">
              <Pin className="w-2.5 h-2.5" />
              PINNED
            </span>
          </div>
          <p className="text-[11.5px] text-[#0a1630] leading-snug">
            Want pricing or offers? Tap our Bio Link for instant WhatsApp order →
          </p>
        </div>

        {/* Viewer 1 + Instant Brand Reply */}
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <img
              src="/images/real-avatar-1.jpg"
              alt="rahul_k"
              className="w-6 h-6 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0 mt-0.5"
            />
            <div>
              <span className="text-[11px] font-semibold text-[#0a1630]">rahul_k</span>
              <p className="text-[11.5px] text-[#55607a]">Price please?</p>
            </div>
          </div>
          <div className="ml-7 pl-3 border-l-2 border-[#86efac] flex items-start gap-2">
            <div className="w-5 h-5 rounded-full tm-cobalt-gradient text-white text-[7.5px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[10.5px] font-semibold text-[#0a1630]">
                  @{brand}.official
                </span>
                <CheckCircle2 className="w-3 h-3 text-[#16a34a]" />
              </div>
              <p className="text-[11px] text-[#15803d] font-medium">
                Tap our Bio Link for instant WhatsApp catalog!
              </p>
            </div>
          </div>
        </div>

        {/* Viewer 2 + Instant Brand Reply */}
        <div className="space-y-2 pt-2 border-t border-[#f3f5f8]">
          <div className="flex items-start gap-2">
            <img
              src="/images/real-avatar-2.jpg"
              alt="priya.m"
              className="w-6 h-6 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0 mt-0.5"
            />
            <div>
              <span className="text-[11px] font-semibold text-[#0a1630]">priya.m</span>
              <p className="text-[11.5px] text-[#55607a]">Link send karo!</p>
            </div>
          </div>
          <div className="ml-7 pl-3 border-l-2 border-[#86efac] flex items-start gap-2">
            <div className="w-5 h-5 rounded-full tm-cobalt-gradient text-white text-[7.5px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {initials}
            </div>
            <div>
              <span className="text-[10.5px] font-semibold text-[#0a1630]">
                @{brand}.official
              </span>
              <p className="text-[11px] text-[#55607a]">
                Link is right in our Bio — tap to order →
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 04: ONE Big, Focused Sales Profile (Bio Link + Highlights + Pure Brand Posts Grid)
 */
function StagePostsProfile({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);
  const highlights = [
    { label: "Reviews", Icon: Star },
    { label: "Offers", Icon: Tag },
    { label: "Catalog", Icon: BookOpen },
    { label: "Order", Icon: ShoppingBag },
  ];

  return (
    <div className="w-full max-w-[300px] mx-auto bg-white rounded-[26px] border border-[#e7ebf2] shadow-[0_26px_54px_-22px_rgba(10,22,48,0.24)] overflow-hidden">
      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between border-b border-[#f3f5f8]">
        <div className="flex items-center gap-1">
          <span className="text-[11.5px] font-semibold text-[#0a1630]">@{brand}.official</span>
          <BadgeCheck className="w-3.5 h-3.5 text-[#2463eb]" />
        </div>
        <span className="text-[9.5px] font-mono text-[#15803d] bg-[#e8f7ee] px-2 py-0.5 rounded-full font-semibold">
          SALES PROFILE
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0a1630] to-[#2463eb] text-white font-bold text-xs flex items-center justify-center flex-shrink-0 ring-2 ring-[#2463eb]/20">
            {initials}
          </div>
          <div className="flex-1 grid grid-cols-3 text-center">
            <div>
              <div className="text-xs font-semibold text-[#0a1630]">9</div>
              <div className="text-[9.5px] text-[#55607a]">Brand Posts</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0a1630]">42K</div>
              <div className="text-[9.5px] text-[#55607a]">Followers</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0a1630]">100+</div>
              <div className="text-[9.5px] text-[#55607a]">Reels</div>
            </div>
          </div>
        </div>

        {/* Highlighted Bio Link */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(22,163,74,0)",
              "0 0 0 4px rgba(22,163,74,0.14)",
              "0 0 0 0 rgba(22,163,74,0)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-between gap-1.5 bg-[#e8f7ee] border border-[#bbf7d0] rounded-xl px-3 py-2 mb-3.5"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Link2 className="w-3.5 h-3.5 text-[#16a34a] flex-shrink-0" />
            <span className="text-[11px] font-semibold text-[#15803d] truncate">
              wa.me/{brand}
            </span>
          </div>
          <span className="text-[8.5px] font-mono font-bold uppercase text-[#16a34a] bg-white px-2 py-0.5 rounded-md border border-[#dcfce7]">
            Bio Link
          </span>
        </motion.div>

        {/* 4 Trust Highlights */}
        <div className="grid grid-cols-4 gap-2 mb-3.5">
          {highlights.map(({ label, Icon }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full border border-[#2463eb]/35 bg-[#eaf1ff]/60 flex items-center justify-center text-[#2463eb]">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-medium text-[#55607a]">{label}</span>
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

        {/* Clean 3x3 Real Brand Graphics Grid */}
        <div className="grid grid-cols-3 gap-1.5">
          {REAL_POST_PHOTOS.map((p, idx) => (
            <div
              key={idx}
              className="relative aspect-square rounded-[8px] overflow-hidden bg-[#f3f5f8]"
            >
              <img src={p.img} alt={p.badge} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/80 via-transparent to-transparent" />
              <span className="absolute bottom-1 left-1 right-1 text-[6.5px] font-bold tracking-tight text-white truncate">
                {p.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const SYSTEM_STEPS = [
  {
    num: "01",
    tab: "5 Pages",
    tag: "YOUR BRAND NAME",
    title: "5 pages built in your name",
    line: "All 5 IDs carry your brand name & send buyers to your Bio Link.",
  },
  {
    num: "02",
    tab: "Brand Reel",
    tag: "TRAFFIC ENGINE",
    title: "Brand template on every Reel",
    line: "500+ monthly reels pull views with your logo & Bio CTA on screen.",
  },
  {
    num: "03",
    tab: "Comments",
    tag: "COMMENT PROMO",
    title: "Brand promo in every comment",
    line: "Pinned offers & instant replies answer every 'Price?' or 'Link?'.",
  },
  {
    num: "04",
    tab: "Posts & Bio",
    tag: "SALES PROFILE",
    title: "Brand posts & link close sales",
    line: "Clean brand graphics, Highlights & your Bio Link turn views into orders.",
  },
] as const;

/**
 * ONE ULTRA-CLEAN INTERACTIVE 4-STEP SYSTEM SHOWCASE
 * Replaces the cluttered 8-phone collage with crystal-clear step-by-step visual storytelling.
 */
export function InteractiveSystemShowcase({ brand }: { brand: string }) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const goPrev = () => setActiveStep((prev) => (prev === 0 ? 3 : prev - 1));
  const goNext = () => setActiveStep((prev) => (prev === 3 ? 0 : prev + 1));

  return (
    <div className="bg-white border border-[#e7ebf2] rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_-30px_rgba(10,22,48,0.16)] overflow-hidden">
      {/* MOBILE COMPACT 4-STEP APP PILL BAR (< lg) */}
      <div className="lg:hidden p-3 bg-[#f6f8fb] border-b border-[#e7ebf2]">
        <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-white border border-[#e7ebf2]">
          {SYSTEM_STEPS.map((s, idx) => {
            const active = activeStep === idx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`relative py-2 px-1 rounded-xl text-center transition-colors cursor-pointer ${
                  active ? "text-white" : "text-[#55607a]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="showcaseMobilePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl tm-cobalt-gradient shadow-[0_4px_12px_-4px_rgba(36,99,235,0.5)]"
                  />
                )}
                <span
                  className={`relative z-10 block text-[9px] font-mono ${
                    active ? "text-white/80" : "text-[#98a2b8]"
                  }`}
                >
                  {s.num}
                </span>
                <span className="relative z-10 block text-[11px] font-semibold leading-tight mt-0.5">
                  {s.tab}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN 2-COLUMN CLEAN SPLIT STAGE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN (Desktop: 4 Crisp Clickable Step Cards — Zero Walls of Text!) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-7 border-r border-[#e7ebf2] bg-white">
          <div className="space-y-2.5">
            {SYSTEM_STEPS.map((step, idx) => {
              const active = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-[20px] p-4 border transition-all cursor-pointer relative ${
                    active
                      ? "bg-[#f6f9ff] border-[#2463eb]/45 shadow-[0_10px_28px_-18px_rgba(36,99,235,0.35)]"
                      : "bg-white border-transparent hover:bg-[#f8faff] hover:border-[#e7ebf2]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-bold flex-shrink-0 mt-0.5 transition-colors ${
                        active
                          ? "tm-cobalt-gradient text-white"
                          : "bg-[#f3f5f8] text-[#55607a]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <span
                        className={`text-[9.5px] font-mono font-semibold uppercase tracking-wider block mb-0.5 ${
                          active ? "text-[#2463eb]" : "text-[#98a2b8]"
                        }`}
                      >
                        {step.tag}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[#0a1630] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] text-[#55607a] leading-relaxed mt-1">
                        {step.line}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subtle step nav arrows */}
          <div className="flex items-center justify-between pt-5 mt-5 border-t border-[#f1f5f9]">
            <span className="text-xs font-mono text-[#55607a]">
              Step 0{activeStep + 1} / 04
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous step"
                className="w-8 h-8 rounded-full border border-[#e7ebf2] hover:border-[#2463eb] text-[#0a1630] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next step"
                className="w-8 h-8 rounded-full border border-[#e7ebf2] hover:border-[#2463eb] text-[#0a1630] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ONE BIG, CRYSTAL-CLEAR LIVE VISUAL STAGE */}
        <div className="lg:col-span-7 relative p-5 sm:p-8 lg:p-10 flex flex-col items-center justify-center min-h-[460px] sm:min-h-[520px] bg-gradient-to-br from-[#eaf1ff]/80 via-[#f6f9ff] to-[#ffffff] overflow-hidden">
          {/* Subtle sky-blue corner light wash */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2463eb]/[0.08] blur-3xl pointer-events-none" />

          {/* Mobile Active Step Short Caption (strictly 1 short title + 1 line) */}
          <div className="lg:hidden text-center mb-5 max-w-sm">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
              {SYSTEM_STEPS[activeStep].num} · {SYSTEM_STEPS[activeStep].tag}
            </span>
            <h3 className="text-[17px] font-semibold text-[#0a1630] mt-0.5">
              {SYSTEM_STEPS[activeStep].title}
            </h3>
            <p className="text-[12.5px] text-[#55607a] mt-1">
              {SYSTEM_STEPS[activeStep].line}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full flex items-center justify-center"
            >
              {activeStep === 0 && <StageFivePages brand={brand} />}
              {activeStep === 1 && <StageBrandedReel brand={brand} />}
              {activeStep === 2 && <StageCommentPromo brand={brand} />}
              {activeStep === 3 && <StagePostsProfile brand={brand} />}
            </motion.div>
          </AnimatePresence>

          {/* Mobile Next/Prev Step Bar */}
          <div className="lg:hidden flex items-center justify-between w-full max-w-[310px] mt-5 pt-3 border-t border-[#dce7ff]/70">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#55607a] active:text-[#2463eb] cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <div className="flex items-center gap-1.5">
              {SYSTEM_STEPS.map((s, i) => (
                <button
                  key={s.num}
                  type="button"
                  aria-label={`Go to step ${i + 1}`}
                  onClick={() => setActiveStep(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeStep === i ? "w-5 bg-[#2463eb]" : "w-1.5 bg-[#bfd4ff]"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2463eb] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* CLEAN BOTTOM 4-NUMBER SUMMARY BAR (Combined 5-ID Total at a Glance) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#e7ebf2] border-t border-[#e7ebf2] bg-[#fafcff]">
        {FIVE_ID_COMBINED_STATS.map((stat) => (
          <div key={stat.label} className="py-4 px-4 text-center">
            <div className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.03em] text-[#0a1630]">
              {stat.value}
            </div>
            <div className="text-[11.5px] font-medium text-[#0a1630]">{stat.label}</div>
            <div className="text-[10.5px] text-[#55607a] mt-0.5">{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
