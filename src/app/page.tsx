"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Star,
  Check,
  Plus,
  X,
  CheckCircle2,
  XCircle,
  ArrowRight,
  LayoutGrid,
  Layers,
  Tag,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  AppearBox,
  AnimatedCounter,
  LuneraButton,
} from "@/components/ui/MotionPrimitives";
import {
  HeroVideoPoster,
  FivePagesStudioPreview,
  PostsBioHighlightsMockup,
  BrandedReelTemplateMockup,
  CommentPromoMockup,
} from "@/components/MinimalVisuals";
import {
  LUNERA_ASSETS,
  TRUST_PILLARS,
  BEFORE_AFTER_STORY,
  PROCESS_STEPS,
  PRICING_TIERS,
  TESTIMONIALS_DATA,
  METRICS_DATA,
  HOME_FAQS,
} from "@/data/lunera-data";

export default function StartupRoadHomePage() {
  const [isPlayingHeroVideo, setIsPlayingHeroVideo] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPageIdx, setSelectedPageIdx] = useState<number>(0);
  const [mobilePreviewTab, setMobilePreviewTab] = useState<0 | 1 | 2>(0);
  const [mobileCompareTab, setMobileCompareTab] = useState<"after" | "before">("after");
  const [mobilePlanIdx, setMobilePlanIdx] = useState<number>(1);
  const [brandInput, setBrandInput] = useState("");
  const [deployModal, setDeployModal] = useState(false);
  const [deploySubmitted, setDeploySubmitted] = useState(false);

  const cleanBrand =
    brandInput
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "yourbrand";

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const heroStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });
  const heroVideoY = useTransform(heroProgress, [0, 1], [8, -14]);

  const previewTabs = [
    { label: "Posts Grid", sub: "Sales" },
    { label: "Brand Reel", sub: "Traffic" },
    { label: "Comments", sub: "Promo" },
  ] as const;

  const mobilePlanLabels = [
    { label: "Starter", price: "₹30k" },
    { label: "5-Page ★", price: "₹45k" },
    { label: "Scale", price: "₹75k" },
  ];

  const activeMobileTier = PRICING_TIERS[mobilePlanIdx];

  return (
    <div className="min-h-screen bg-white text-[#0a1630] flex flex-col relative">
      {/* Ultra-thin 2px Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#2463eb] via-[#5b9dfa] to-[#a9cbff] origin-left z-[60] pointer-events-none"
      />

      <Navbar onDeployClick={() => setDeployModal(true)} overSky />

      <main className="flex-1">
        {/* ================= 1. TIDEMARK VIVID BLUE SKY + CUMULUS CLOUDS HERO ================= */}
        <section className="relative pt-22 sm:pt-32 pb-14 sm:pb-20 overflow-hidden bg-[#0b4ecc]">
          <img
            src="/images/tidemark-sky.jpg"
            alt="Cobalt blue sky with sunlit white clouds"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
          />
          <div className="tm-sky-overlay absolute inset-0 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />

          <div className="lunera-container relative z-10 flex flex-col items-center text-center">
            {/* Translucent Frosted Glass Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-[11px] sm:text-[11.5px] font-medium text-white mb-4 sm:mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>5 Branded Instagram Pages · Zero Filming</span>
              <span className="animate-sheen absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
            </motion.div>

            {/* Tight, Proportional 2-Line Crisp White Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[22px] min-[390px]:text-[25px] sm:text-[36px] lg:text-[42px] font-semibold tracking-[-0.035em] leading-[1.14] sm:leading-[1.12] text-white max-w-4xl mb-3 sm:mb-4 drop-shadow-[0_2px_16px_rgba(6,20,60,0.25)]"
            >
              We Build 5 Branded Instagram Pages For You.
              <br />
              Reels Bring Traffic. Posts Bring Sales.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12.5px] sm:text-[15px] text-white/90 max-w-md sm:max-w-lg leading-[1.55] sm:leading-[1.6] mb-6 sm:mb-7"
            >
              Deep research, your brand name, bio link, reel templates &amp; comment promos—
              <br className="hidden sm:block" />{" "}
              checked before and after every post.
            </motion.p>

            {/* Tactile Side-by-Side App Pill CTAs on Mobile, Clean Row on Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-3 mb-8 sm:mb-11 w-full max-w-[360px] sm:max-w-none sm:w-auto"
            >
              <LuneraButton
                variant="white"
                onClick={() => setDeployModal(true)}
                className="w-full sm:w-auto px-4 sm:px-6 py-2.5 text-[12.5px] sm:text-[13.5px]"
              >
                Launch 5 Pages
              </LuneraButton>
              <LuneraButton
                variant="outline"
                href="#visual-proof"
                className="w-full sm:w-auto px-4 sm:px-6 py-2.5 text-[12.5px] sm:text-[13.5px] !bg-white/15 !text-white !border-white/35 hover:!bg-white/25 backdrop-blur-md"
              >
                <span>Live Preview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuneraButton>
            </motion.div>

            {/* Frosted White Glass Video Frame */}
            <motion.div
              ref={heroStageRef}
              style={{ y: heroVideoY }}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[860px] rounded-[22px] sm:rounded-[28px] border-[4px] sm:border-[6px] border-white/60 shadow-[0_30px_60px_-30px_rgba(6,20,60,0.45)] overflow-hidden bg-[#0a1630]"
            >
              <div className="w-full aspect-video overflow-hidden bg-[#0a1630]">
                {!isPlayingHeroVideo ? (
                  <button
                    type="button"
                    onClick={() => setIsPlayingHeroVideo(true)}
                    className="w-full h-full relative group cursor-pointer block"
                    aria-label="Play walkthrough video inline"
                  >
                    <HeroVideoPoster brand={cleanBrand} />
                  </button>
                ) : (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${LUNERA_ASSETS.heroYouTubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title="StartupRoad AI System Walkthrough"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                )}
              </div>
            </motion.div>

            {/* Horizontal App Pill Trust Strip on Mobile, Centered Row on Desktop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-[860px] mt-7 sm:mt-10 pt-4 sm:pt-5 border-t border-[#e7ebf2] flex sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 sm:gap-x-6 sm:gap-y-2 overflow-x-auto no-scrollbar pb-1"
            >
              {TRUST_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:p-0 rounded-full bg-[#f6f8fb] sm:bg-transparent border border-[#e7ebf2] sm:border-0 text-[11px] sm:text-[11.5px] font-medium text-[#55607a] whitespace-nowrap flex-shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2463eb]" />
                  <span>{pillar}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= 2. LIVE INTERACTIVE VISUAL PROOF ================= */}
        <section
          id="visual-proof"
          className="relative py-14 sm:py-20 tm-section-ice border-y border-[#e7ebf2] scroll-mt-18 overflow-hidden"
        >
          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-7 sm:mb-9">
              <div className="max-w-md">
                <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                  Live System Preview
                </span>
                <h2 className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 leading-[1.15]">
                  See how your 5 pages work.
                </h2>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#e7ebf2] rounded-full p-1.5 pl-4 shadow-[0_2px_10px_rgba(10,22,48,0.06)] w-full md:w-auto md:min-w-[280px] focus-within:border-[#2463eb] transition-colors">
                <span className="text-xs text-[#55607a] whitespace-nowrap">Your brand:</span>
                <div className="flex items-center flex-1 bg-[#f6f8fb] border border-[#e7ebf2] rounded-full px-3 py-1">
                  <span className="text-xs font-mono text-[#2463eb] font-semibold">@</span>
                  <input
                    type="text"
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="yourbrand"
                    aria-label="Preview your brand name"
                    className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-[#0a1630] focus:outline-none placeholder:text-[#98a2b8] ml-0.5"
                  />
                </div>
              </div>
            </div>

            <AppearBox className="mb-6 sm:mb-7">
              <FivePagesStudioPreview
                brand={cleanBrand}
                selectedIdx={selectedPageIdx}
                onSelect={setSelectedPageIdx}
              />
            </AppearBox>

            {/* MOBILE NATIVE APP SEGMENTED SWITCHER (< lg) */}
            <div className="lg:hidden">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white border border-[#e7ebf2] shadow-[0_2px_8px_rgba(10,22,48,0.05)] mb-4">
                {previewTabs.map((tab, idx) => {
                  const active = mobilePreviewTab === idx;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => setMobilePreviewTab(idx as 0 | 1 | 2)}
                      className={`relative py-2 px-2 rounded-xl text-center transition-colors cursor-pointer ${
                        active ? "text-white" : "text-[#55607a]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobilePreviewPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl tm-cobalt-gradient shadow-[0_6px_16px_-6px_rgba(36,99,235,0.5)]"
                        />
                      )}
                      <span className="relative z-10 block text-[11.5px] font-semibold leading-tight">
                        {tab.label}
                      </span>
                      <span
                        className={`relative z-10 block text-[9.5px] font-mono ${
                          active ? "text-white/85" : "text-[#98a2b8]"
                        }`}
                      >
                        {tab.sub}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mobilePreviewTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="tm-card p-4"
                >
                  {mobilePreviewTab === 0 && (
                    <>
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#15803d]">
                        02 · Posts + Bio Link = Sales
                      </span>
                      <h3 className="text-[16px] font-semibold text-[#0a1630] mt-0.5 mb-1">
                        Pure Brand Graphics Grid
                      </h3>
                      <p className="text-[12.5px] text-[#55607a] mb-4">
                        Posts show only your brand visuals. Highlights &amp; Bio Link close orders.
                      </p>
                      <PostsBioHighlightsMockup brand={cleanBrand} />
                    </>
                  )}
                  {mobilePreviewTab === 1 && (
                    <>
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                        03 · Reels = Viral Traffic
                      </span>
                      <h3 className="text-[16px] font-semibold text-[#0a1630] mt-0.5 mb-1">
                        Brand Template on Every Reel
                      </h3>
                      <p className="text-[12.5px] text-[#55607a] mb-4">
                        Your top brand header &amp; bottom Bio-Link CTA stay on all 500+ reels.
                      </p>
                      <BrandedReelTemplateMockup brand={cleanBrand} />
                    </>
                  )}
                  {mobilePreviewTab === 2 && (
                    <>
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                        04 · Comment Promotion
                      </span>
                      <h3 className="text-[16px] font-semibold text-[#0a1630] mt-0.5 mb-1">
                        Brand Promo in Every Comment
                      </h3>
                      <p className="text-[12.5px] text-[#55607a] mb-4">
                        Pinned offers &amp; quick replies route every &quot;Price?&quot; comment to your Bio Link.
                      </p>
                      <CommentPromoMockup brand={cleanBrand} />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* DESKTOP 3-COLUMN GRID (UNCHANGED) */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-5">
              <AppearBox className="tm-card p-5 flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#15803d]">
                    02 · Posts + Bio Link = Sales
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0a1630] mt-1 mb-1">
                    Pure Brand Graphics Grid
                  </h3>
                  <p className="text-[13px] text-[#55607a] leading-relaxed mb-4">
                    Posts show only your brand visuals. Highlights &amp; Bio Link close orders.
                  </p>
                </div>
                <PostsBioHighlightsMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.07}
                className="tm-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                    03 · Reels = Viral Traffic
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0a1630] mt-1 mb-1">
                    Brand Template on Every Reel
                  </h3>
                  <p className="text-[13px] text-[#55607a] leading-relaxed mb-4">
                    Your top brand header &amp; bottom Bio-Link CTA stay on all 500+ reels.
                  </p>
                </div>
                <BrandedReelTemplateMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.14}
                className="tm-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                    04 · Comment Promotion
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0a1630] mt-1 mb-1">
                    Brand Promo in Every Comment
                  </h3>
                  <p className="text-[13px] text-[#55607a] leading-relaxed mb-4">
                    Pinned offers &amp; quick replies route every &quot;Price?&quot; comment to your Bio Link.
                  </p>
                </div>
                <CommentPromoMockup brand={cleanBrand} />
              </AppearBox>
            </div>
          </div>
        </section>

        {/* ================= 3. OUR PROCESS (HORIZONTAL APP STORY SWIPE ON MOBILE, 4-COL ON DESKTOP) ================= */}
        <section id="process" className="relative py-14 sm:py-20 overflow-hidden scroll-mt-18 tm-section-white">
          <div className="absolute inset-0 bg-minimal-grid opacity-55 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-5 mb-7 sm:mb-12">
              <div className="max-w-md">
                <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                  Our Process
                </span>
                <h2 className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 leading-[1.15]">
                  Research first. Checked before &amp; after.
                </h2>
              </div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12.5px] sm:text-[13.5px] text-[#55607a] max-w-xs leading-relaxed">
                  Nothing publishes blindly—every page starts with deep research and gets tracked live.
                </p>
                <span className="sm:hidden text-[10.5px] font-mono font-semibold text-[#2463eb] whitespace-nowrap">
                  Swipe →
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-20 left-8 right-8 h-[1px] bg-[#dce7ff] overflow-hidden pointer-events-none">
                <div className="animate-flow-beam h-full w-40 bg-gradient-to-r from-transparent via-[#2463eb] to-transparent" />
              </div>

              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-3.5 sm:gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-3 sm:pb-0 no-scrollbar relative z-10">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="w-[82vw] max-w-[300px] sm:w-auto sm:max-w-none snap-center flex-shrink-0 tm-card p-4 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-36 w-full rounded-[16px] overflow-hidden mb-3.5 bg-[#eaf1ff]">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/45 via-transparent to-transparent" />
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/95 text-[#2463eb] font-mono text-[11px] font-bold shadow-xs">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a1630] mb-1.5 leading-snug px-1">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] text-[#55607a] leading-relaxed mb-4 px-1">
                        {step.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3.5 border-t border-[#e7ebf2] px-1">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-[11.5px] font-medium text-[#0a1630]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4. BEFORE VS AFTER (NATIVE MOBILE TOGGLE + COMPACT 3-COL METRICS BAR) ================= */}
        <section
          id="story"
          className="relative py-14 sm:py-20 tm-section-ice border-y border-[#e7ebf2] scroll-mt-18 overflow-hidden"
        >
          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-7 sm:mb-10">
              <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                The Difference
              </span>
              <h2 className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 leading-[1.15]">
                What changes when you join.
              </h2>
            </div>

            {/* MOBILE BEFORE/AFTER SEGMENTED SWITCHER (< md) */}
            <div className="md:hidden mb-6">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white border border-[#e7ebf2] shadow-[0_2px_8px_rgba(10,22,48,0.05)] mb-4">
                {(["after", "before"] as const).map((tab) => {
                  const active = mobileCompareTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setMobileCompareTab(tab)}
                      className={`relative py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        active ? "text-white" : "text-[#55607a]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobileComparePill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className={`absolute inset-0 rounded-xl ${
                            tab === "after" ? "tm-cobalt-gradient" : "bg-[#0a1630]"
                          }`}
                        />
                      )}
                      <span className="relative z-10">
                        {tab === "after" ? "After · 5 Pages ★" : "Before · 1 Page"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {mobileCompareTab === "after" ? (
                  <motion.div
                    key="after"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="relative rounded-[24px] overflow-hidden border-[4px] border-white/80 shadow-[0_22px_45px_-22px_rgba(11,78,204,0.45)] p-5 text-white"
                  >
                    <img
                      src="/images/tidemark-sky.jpg"
                      alt="Cobalt sky clouds backdrop"
                      className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
                    />
                    <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />
                    <div className="relative z-10">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#cfe2ff]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a0fab8]" />
                        After
                      </span>
                      <h3 className="text-[16px] font-semibold text-white mt-1 mb-3.5">
                        {BEFORE_AFTER_STORY.afterTitle}
                      </h3>
                      <ul className="space-y-2.5">
                        {BEFORE_AFTER_STORY.afterPoints.map((pt) => (
                          <li key={pt} className="flex items-center gap-2.5 text-[13px] font-medium text-white">
                            <CheckCircle2 className="w-4 h-4 text-[#a0fab8] flex-shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="before"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-[#e7ebf2] rounded-[24px] p-5 shadow-[0_1px_2px_rgba(10,22,48,0.04)]"
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#6b7690]">
                      Before
                    </span>
                    <h3 className="text-[16px] font-semibold text-[#0a1630] mt-1 mb-3.5">
                      {BEFORE_AFTER_STORY.beforeTitle}
                    </h3>
                    <ul className="space-y-2.5">
                      {BEFORE_AFTER_STORY.beforePoints.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5 text-[13px] text-[#55607a]">
                          <XCircle className="w-4 h-4 text-[#98a2b8] flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* DESKTOP SIDE-BY-SIDE BEFORE/AFTER (UNCHANGED) */}
            <div className="hidden md:grid md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
              <AppearBox className="bg-white border border-[#e7ebf2] rounded-[24px] p-6 sm:p-7 shadow-[0_1px_2px_rgba(10,22,48,0.04)]">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#6b7690]">
                  Before
                </span>
                <h3 className="text-[16px] font-semibold text-[#0a1630] mt-1 mb-4">
                  {BEFORE_AFTER_STORY.beforeTitle}
                </h3>
                <ul className="space-y-2.5">
                  {BEFORE_AFTER_STORY.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-[#55607a]">
                      <XCircle className="w-4 h-4 text-[#98a2b8] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </AppearBox>

              <AppearBox
                delay={0.08}
                className="relative rounded-[24px] overflow-hidden border-[5px] border-white/80 shadow-[0_24px_50px_-24px_rgba(11,78,204,0.45)] p-6 sm:p-7 text-white"
              >
                <img
                  src="/images/tidemark-sky.jpg"
                  alt="Cobalt sky clouds backdrop"
                  className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
                />
                <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#cfe2ff]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#a0fab8]" />
                    After
                  </span>
                  <h3 className="text-[16px] font-semibold text-white mt-1 mb-4">
                    {BEFORE_AFTER_STORY.afterTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {BEFORE_AFTER_STORY.afterPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-[13.5px] font-medium text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#a0fab8] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AppearBox>
            </div>

            {/* Compact 3-Column Metrics Bar (horizontal even on mobile!) */}
            <AppearBox className="max-w-4xl mx-auto bg-white border border-[#e7ebf2] rounded-[22px] sm:rounded-[24px] py-4 sm:py-6 px-2 sm:px-5 grid grid-cols-3 divide-x divide-[#e7ebf2] shadow-[0_1px_3px_rgba(10,22,48,0.05)]">
              {METRICS_DATA.map((m) => (
                <AnimatedCounter
                  key={m.label}
                  from={m.start}
                  to={m.end}
                  decimals={m.decimals}
                  suffix={m.suffix}
                  label={m.label}
                />
              ))}
            </AppearBox>
          </div>
        </section>

        {/* ================= 5. FLAGSHIP PRICING (MOBILE APP PLAN SWITCHER + DESKTOP 3-COL) ================= */}
        <section id="pricing" className="relative py-14 sm:py-20 scroll-mt-18 tm-section-white overflow-hidden">
          <div className="absolute inset-0 bg-minimal-grid opacity-50 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-7 sm:mb-12">
              <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                Pricing · Starting ₹30,000/mo
              </span>
              <h2 className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 leading-[1.15]">
                Simple plans, clear ROI.
              </h2>
            </div>

            {/* MOBILE NATIVE PLAN SWITCHER (< lg) */}
            <div className="lg:hidden max-w-md mx-auto">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#f3f5f8] border border-[#e7ebf2] mb-4">
                {mobilePlanLabels.map((item, idx) => {
                  const active = mobilePlanIdx === idx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setMobilePlanIdx(idx)}
                      className={`relative py-2 px-2 rounded-xl text-center transition-colors cursor-pointer ${
                        active ? "text-white" : "text-[#55607a]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobilePlanPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl tm-cobalt-gradient shadow-[0_6px_16px_-6px_rgba(36,99,235,0.5)]"
                        />
                      )}
                      <span className="relative z-10 block text-[11.5px] font-semibold leading-tight">
                        {item.label}
                      </span>
                      <span
                        className={`relative z-10 block text-[10px] font-mono ${
                          active ? "text-white/85" : "text-[#6b7690]"
                        }`}
                      >
                        {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={mobilePlanIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeMobileTier.highlighted ? (
                    <div className="relative rounded-[26px] p-6 overflow-hidden border-[4px] border-white/80 shadow-[0_24px_50px_-20px_rgba(11,78,204,0.45)] text-white">
                      <img
                        src="/images/tidemark-sky.jpg"
                        alt="Sky backdrop"
                        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
                      />
                      <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="text-[15px] font-semibold text-white">
                            {activeMobileTier.name}
                          </h3>
                          <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20 border border-white/35 text-white">
                            {activeMobileTier.badge}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1 my-3">
                          <span className="text-[32px] font-semibold tracking-[-0.035em] text-white">
                            {activeMobileTier.price}
                          </span>
                          <span className="text-xs text-white/75">{activeMobileTier.period}</span>
                        </div>
                        <p className="text-[13px] text-white/85 mb-5">
                          {activeMobileTier.description}
                        </p>
                        <LuneraButton
                          variant="white"
                          onClick={() => setDeployModal(true)}
                          className="w-full mb-5 py-2.5 text-[13px]"
                        >
                          {activeMobileTier.cta}
                        </LuneraButton>
                        <ul className="space-y-2.5 pt-4 border-t border-white/20 text-[13px] text-white/95">
                          {activeMobileTier.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#a0fab8] flex-shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="tm-card p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-[15px] font-semibold text-[#0a1630]">
                          {activeMobileTier.name}
                        </h3>
                        <span className="text-[10.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#eaf1ff] text-[#2463eb]">
                          {activeMobileTier.expectedReach}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1 my-3">
                        <span className="text-[32px] font-semibold tracking-[-0.035em] text-[#0a1630]">
                          {activeMobileTier.price}
                        </span>
                        <span className="text-xs text-[#55607a]">{activeMobileTier.period}</span>
                      </div>
                      <p className="text-[13px] text-[#55607a] mb-5">
                        {activeMobileTier.description}
                      </p>
                      <LuneraButton
                        variant={activeMobileTier.cta === "Contact Sales" ? "outline" : "primary"}
                        href={activeMobileTier.cta === "Contact Sales" ? "/contact" : undefined}
                        onClick={
                          activeMobileTier.cta === "Contact Sales"
                            ? undefined
                            : () => setDeployModal(true)
                        }
                        className="w-full mb-5 py-2.5 text-[13px]"
                      >
                        {activeMobileTier.cta}
                      </LuneraButton>
                      <ul className="space-y-2.5 pt-4 border-t border-[#e7ebf2] text-[13px] text-[#0a1630]">
                        {activeMobileTier.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* DESKTOP 3-COLUMN PRICING GRID (UNCHANGED) */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch">
              {PRICING_TIERS.map((tier, idx) => {
                if (tier.highlighted) {
                  return (
                    <motion.div
                      key={tier.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={{ y: -5 }}
                      className="relative rounded-[26px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden border-[5px] border-white/80 shadow-[0_28px_60px_-24px_rgba(11,78,204,0.48)] text-white"
                    >
                      <img
                        src="/images/tidemark-sky.jpg"
                        alt="Sky backdrop"
                        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
                      />
                      <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <h3 className="text-[15px] font-semibold text-white">{tier.name}</h3>
                          <span className="relative overflow-hidden text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20 border border-white/35 text-white backdrop-blur-xs">
                            <span className="animate-sheen absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                            <span className="relative z-10">{tier.badge}</span>
                          </span>
                        </div>

                        <div className="flex items-baseline gap-1 my-3.5">
                          <span className="text-[32px] font-semibold tracking-[-0.035em] text-white">
                            {tier.price}
                          </span>
                          <span className="text-xs text-white/75">{tier.period}</span>
                        </div>
                        <p className="text-[13px] text-white/85 mb-5">{tier.description}</p>

                        <LuneraButton
                          variant="white"
                          onClick={() => setDeployModal(true)}
                          className="w-full mb-5 py-2.5 text-[13px]"
                        >
                          {tier.cta}
                        </LuneraButton>

                        <ul className="space-y-2.5 pt-4 border-t border-white/20 text-[13px] text-white/95">
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#a0fab8] flex-shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={tier.name}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -5 }}
                    className="tm-card p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <h3 className="text-[15px] font-semibold text-[#0a1630]">{tier.name}</h3>
                        <span className="text-[10.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#eaf1ff] text-[#2463eb]">
                          {tier.expectedReach}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1 my-3.5">
                        <span className="text-[32px] font-semibold tracking-[-0.035em] text-[#0a1630]">
                          {tier.price}
                        </span>
                        <span className="text-xs text-[#55607a]">{tier.period}</span>
                      </div>
                      <p className="text-[13px] text-[#55607a] mb-5">{tier.description}</p>

                      <LuneraButton
                        variant={tier.cta === "Contact Sales" ? "outline" : "primary"}
                        href={tier.cta === "Contact Sales" ? "/contact" : undefined}
                        onClick={tier.cta === "Contact Sales" ? undefined : () => setDeployModal(true)}
                        className="w-full mb-5 py-2.5 text-[13px]"
                      >
                        {tier.cta}
                      </LuneraButton>

                      <ul className="space-y-2.5 pt-4 border-t border-[#e7ebf2] text-[13px] text-[#0a1630]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#2463eb] flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 6. REVIEWS (SWIPE CAROUSEL ON MOBILE) + FAQ ================= */}
        <section className="relative py-14 sm:py-20 tm-section-ice border-t border-[#e7ebf2] overflow-hidden">
          <div className="lunera-container relative z-10">
            <div className="mb-12 sm:mb-16">
              <div className="flex items-end justify-between sm:justify-center sm:text-center max-w-md sm:mx-auto mb-6 sm:mb-9">
                <div>
                  <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                    Client Results
                  </span>
                  <h2 className="text-[22px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 leading-[1.15]">
                    Real results from real brands.
                  </h2>
                </div>
                <span className="sm:hidden text-[10.5px] font-mono font-semibold text-[#2463eb] whitespace-nowrap">
                  Swipe →
                </span>
              </div>

              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-3 sm:gap-4 -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 sm:pb-0 no-scrollbar">
                {TESTIMONIALS_DATA.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="w-[78vw] max-w-[285px] sm:w-auto sm:max-w-none snap-center flex-shrink-0 bg-white border border-[#e7ebf2] hover:border-[#bfd4ff] rounded-[20px] p-4 sm:p-5 flex flex-col justify-between transition-shadow hover:shadow-[0_14px_30px_-22px_rgba(36,99,235,0.28)]"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                        ))}
                      </div>
                      <h4 className="text-[13.5px] font-semibold text-[#0a1630] mb-1">
                        {item.headline}
                      </h4>
                      <p className="text-[12px] text-[#55607a] leading-relaxed mb-4">{item.quote}</p>
                    </div>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#f3f5f8]">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#e7ebf2]"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#0a1630]">{item.name}</p>
                        <p className="text-[11px] text-[#55607a]">{item.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Clean Minimalist FAQ */}
            <div
              id="faq"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start pt-10 sm:pt-14 border-t border-[#e7ebf2] scroll-mt-18"
            >
              <div className="lg:col-span-4">
                <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                  FAQ
                </span>
                <h2 className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1 mb-2 leading-[1.15]">
                  Quick answers.
                </h2>
                <p className="text-[12.5px] sm:text-[13px] text-[#55607a] mb-4 sm:mb-5">
                  Everything you need to know before launching.
                </p>
                <LuneraButton variant="outline" href="/contact" className="text-xs px-5 py-2.5">
                  Ask a question
                </LuneraButton>
              </div>

              <div className="lg:col-span-8 space-y-2.5">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-[18px] bg-white border transition-all overflow-hidden ${
                        isOpen
                          ? "border-[#93b7ff] shadow-[0_6px_22px_-12px_rgba(36,99,235,0.18)]"
                          : "border-[#e7ebf2] hover:border-[#cfd9ea]"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between text-left gap-3 cursor-pointer"
                      >
                        <span className="text-[13px] sm:text-[13.5px] font-medium text-[#0a1630]">
                          {faq.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-[#55607a] flex-shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="px-4 sm:px-5 pb-4 text-[12.5px] sm:text-[13px] text-[#55607a] leading-relaxed border-t border-[#f3f5f8] pt-3">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 7. TIDEMARK VIVID BLUE SKY + CUMULUS CLOUDS FINAL CTA ================= */}
        <section className="py-12 sm:py-18 bg-white">
          <div className="lunera-container">
            <div className="relative rounded-[26px] sm:rounded-[32px] overflow-hidden border-[4px] sm:border-[6px] border-white/60 shadow-[0_30px_60px_-30px_rgba(6,20,60,0.45)] px-5 sm:px-6 py-12 sm:py-20 text-center text-white bg-[#0b4ecc]">
              <img
                src="/images/tidemark-sky.jpg"
                alt="Blue sky with sunlit white clouds"
                className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
              />
              <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />

              <div className="relative z-10 max-w-lg mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white mb-3.5 sm:mb-4">
                  Deep Research · 5 Branded IDs · Checked Before &amp; After
                </span>
                <h2 className="text-[22px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white mb-5 sm:mb-6 leading-[1.15] drop-shadow-[0_2px_12px_rgba(6,20,60,0.22)]">
                  Launch 5 pages in your brand name.
                </h2>
                <div className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
                  <LuneraButton
                    variant="white"
                    onClick={() => setDeployModal(true)}
                    className="px-4 sm:px-6 py-2.5 sm:py-3 text-[12.5px] sm:text-[13.5px] w-full sm:w-auto"
                  >
                    Launch 5 Pages
                  </LuneraButton>
                  <LuneraButton
                    variant="outline"
                    href="/contact"
                    className="px-4 sm:px-6 py-2.5 sm:py-3 text-[12.5px] sm:text-[13.5px] w-full sm:w-auto !bg-white/15 !text-white !border-white/35 hover:!bg-white/25 backdrop-blur-md"
                  >
                    Free Demo
                  </LuneraButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* ================= NATIVE MOBILE BOTTOM APP DOCK (md:hidden) ================= */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-3 left-3 right-3 z-50 md:hidden pb-[env(safe-area-inset-bottom)] pointer-events-none"
      >
        <div className="pointer-events-auto max-w-[400px] mx-auto bg-white/92 backdrop-blur-xl border border-[#dce7ff] rounded-full p-1.5 shadow-[0_14px_38px_-10px_rgba(10,22,48,0.28)] flex items-center justify-between gap-1">
          <a
            href="#visual-proof"
            className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-full text-[#55607a] active:bg-[#eaf1ff] active:text-[#2463eb] transition-colors"
          >
            <LayoutGrid className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-medium">Preview</span>
          </a>
          <a
            href="#process"
            className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-full text-[#55607a] active:bg-[#eaf1ff] active:text-[#2463eb] transition-colors"
          >
            <Layers className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-medium">Process</span>
          </a>
          <a
            href="#pricing"
            className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-full text-[#55607a] active:bg-[#eaf1ff] active:text-[#2463eb] transition-colors"
          >
            <Tag className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-medium">Pricing</span>
          </a>
          <button
            type="button"
            onClick={() => setDeployModal(true)}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full tm-cobalt-gradient text-white text-[11.5px] font-semibold shadow-[0_6px_18px_-4px_rgba(36,99,235,0.55)] active:scale-95 transition-transform cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch</span>
          </button>
        </div>
      </nav>

      {/* ================= LAUNCH 5 PAGES MODAL (NATIVE BOTTOM SHEET ON MOBILE) ================= */}
      <AnimatePresence>
        {deployModal && (
          <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0a1630]/55 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className="w-full sm:max-w-md bg-white border-t sm:border border-[#e7ebf2] rounded-t-[28px] sm:rounded-[28px] px-6 pt-3 pb-8 sm:p-7 shadow-[0_30px_60px_-24px_rgba(10,22,48,0.45)] relative"
            >
              {/* iOS Bottom Sheet Drag Handle on Mobile */}
              <div className="w-10 h-1 rounded-full bg-[#dce3ee] mx-auto mb-4 sm:hidden" />

              <button
                onClick={() => {
                  setDeployModal(false);
                  setDeploySubmitted(false);
                }}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#f3f5f8] text-[#55607a]"
              >
                <X className="w-4 h-4" />
              </button>

              {!deploySubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDeploySubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0a1630]">
                    Launch Your 5 Brand Pages
                  </h3>
                  <p className="text-xs text-[#55607a]">
                    Share your brand name &amp; WhatsApp to start deep niche research.
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-[#55607a] mb-1">
                      Brand Name
                    </label>
                    <input
                      required
                      value={brandInput}
                      onChange={(e) => setBrandInput(e.target.value)}
                      placeholder="e.g. apexloans"
                      className="w-full bg-[#f6f8fb] border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2463eb]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#55607a] mb-1">
                      Business Type
                    </label>
                    <select className="w-full bg-[#f6f8fb] border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2463eb]">
                      <option>FinTech &amp; Loan Agent (DSA)</option>
                      <option>Stock Market &amp; Trading Mentor</option>
                      <option>Real Estate &amp; Luxury Broker</option>
                      <option>D2C &amp; Wellness Brand</option>
                      <option>Coaching / Agency</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#55607a] mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#f6f8fb] border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#2463eb]"
                    />
                  </div>
                  <LuneraButton type="submit" variant="blue" className="w-full py-3 text-sm">
                    Get My 5-Page Blueprint
                  </LuneraButton>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="w-11 h-11 rounded-full bg-[#e8f7ee] text-[#16a34a] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-[#0a1630] mb-1">Blueprint Queued</h4>
                  <p className="text-xs sm:text-sm text-[#55607a] mb-5">
                    We&apos;ll send your research &amp; 5-ID plan for <strong>@{cleanBrand}</strong> on WhatsApp within 2 hours.
                  </p>
                  <LuneraButton
                    variant="outline"
                    onClick={() => {
                      setDeployModal(false);
                      setDeploySubmitted(false);
                    }}
                  >
                    Done
                  </LuneraButton>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
