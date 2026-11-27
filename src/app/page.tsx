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
  const heroVideoY = useTransform(heroProgress, [0, 1], [12, -16]);

  return (
    <div className="min-h-screen bg-white text-[#212121] flex flex-col relative">
      {/* Ultra-thin 2px Scroll Progress Indicator (Glow Azure → Champagne) */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0085ee] via-[#72bdf7] to-[#c2a463] origin-left z-[60] pointer-events-none"
      />

      <Navbar onDeployClick={() => setDeployModal(true)} />

      <main className="flex-1">
        {/* ================= 1. GLOW-INSPIRED WARM PORCELAIN HERO (2-LINE TITLE + INLINE YOUTUBE) ================= */}
        <section className="relative pt-10 sm:pt-14 pb-20 overflow-hidden bg-premium-hero">
          <div className="absolute inset-0 bg-minimal-grid pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />
          <div className="animate-orb-slow absolute -top-24 left-1/4 w-[440px] h-[300px] rounded-full bg-[#0085ee]/[0.11] blur-[100px] pointer-events-none" />
          <div className="animate-orb-slower absolute top-24 right-1/5 w-[340px] h-[250px] rounded-full bg-[#c2a463]/[0.11] blur-[100px] pointer-events-none" />

          <div className="lunera-container relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#ebebeb] shadow-[0_1px_4px_rgba(12,12,13,0.06)] text-[11.5px] font-medium text-[#212121] mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0085ee] animate-pulse" />
              <span>5 Branded Instagram Pages · Zero Filming</span>
              <span className="animate-sheen absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#0085ee]/18 to-transparent pointer-events-none" />
            </motion.div>

            {/* Tight, Proportional 2-Line Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[26px] sm:text-[36px] lg:text-[42px] font-semibold tracking-[-0.035em] leading-[1.12] text-black max-w-4xl mb-4"
            >
              We Build 5 Branded Instagram Pages For You.
              <br />
              Reels Bring Traffic. Posts Bring Sales.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13.5px] sm:text-[15px] text-[#696969] max-w-lg leading-[1.6] mb-7"
            >
              Deep research, your brand name, bio link, reel templates &amp; comment promos—
              <br className="hidden sm:block" />{" "}
              checked before and after every post.
            </motion.p>

            {/* Glow-Style High-Contrast Tactile CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-3 mb-11 w-full sm:w-auto"
            >
              <LuneraButton
                variant="blue"
                onClick={() => setDeployModal(true)}
                className="w-full sm:w-auto px-6 py-2.5 text-[13.5px]"
              >
                Launch My 5 Pages
              </LuneraButton>
              <LuneraButton
                variant="outline"
                href="#visual-proof"
                className="w-full sm:w-auto px-6 py-2.5 text-[13.5px]"
              >
                <span>See Live Preview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuneraButton>
            </motion.div>

            {/* Tactile White-Bezel Inline YouTube Player with Glow Petrol Shadow */}
            <motion.div
              ref={heroStageRef}
              style={{ y: heroVideoY }}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[860px] p-2 sm:p-2.5 rounded-[32px] bg-white border border-[#ebebeb] glow-device-shadow"
            >
              <div className="w-full aspect-video rounded-[24px] overflow-hidden bg-[#102329]">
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

            {/* Clean Single Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-[860px] mt-10 pt-6 border-t border-[#ebebeb] flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {TRUST_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#696969]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0085ee]" />
                  <span>{pillar}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= 2. LIVE INTERACTIVE VISUAL PROOF (WARM PORCELAIN STUDIO) ================= */}
        <section
          id="visual-proof"
          className="relative py-20 bg-premium-studio border-y border-[#ebebeb] scroll-mt-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-55 pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
              <div className="max-w-md">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                  Live System Preview
                </span>
                <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                  See how your 5 pages work.
                </h2>
              </div>

              <div className="flex items-center gap-2 bg-white border border-[#e5e4e2] rounded-full p-1.5 pl-4 shadow-[0_2px_10px_rgba(14,52,69,0.06)] w-full md:w-auto md:min-w-[280px] focus-within:border-[#0085ee] transition-colors">
                <span className="text-xs text-[#696969] whitespace-nowrap">Your brand:</span>
                <div className="flex items-center flex-1 bg-[#f8f7f7] border border-[#ebebeb] rounded-full px-3 py-1">
                  <span className="text-xs font-mono text-[#0085ee] font-semibold">@</span>
                  <input
                    type="text"
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="yourbrand"
                    aria-label="Preview your brand name"
                    className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-black focus:outline-none placeholder:text-[#999999] ml-0.5"
                  />
                </div>
              </div>
            </div>

            <AppearBox className="mb-7">
              <FivePagesStudioPreview
                brand={cleanBrand}
                selectedIdx={selectedPageIdx}
                onSelect={setSelectedPageIdx}
              />
            </AppearBox>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <AppearBox className="glow-card p-5 flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#16a34a]">
                    02 · Posts + Bio Link = Sales
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Pure Brand Graphics Grid
                  </h3>
                  <p className="text-[13px] text-[#696969] leading-relaxed mb-4">
                    Posts show only your brand graphics. Highlights &amp; Bio Link close orders.
                  </p>
                </div>
                <PostsBioHighlightsMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.07}
                className="glow-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#0085ee]">
                    03 · Reels = Viral Traffic
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Template on Every Reel
                  </h3>
                  <p className="text-[13px] text-[#696969] leading-relaxed mb-4">
                    Your top brand header &amp; bottom Bio-Link CTA stay on all 500+ reels.
                  </p>
                </div>
                <BrandedReelTemplateMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.14}
                className="glow-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#0085ee]">
                    04 · Comment Promotion
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Promo in Every Comment
                  </h3>
                  <p className="text-[13px] text-[#696969] leading-relaxed mb-4">
                    Pinned offers &amp; quick replies route every &quot;Price?&quot; comment to your Bio Link.
                  </p>
                </div>
                <CommentPromoMockup brand={cleanBrand} />
              </AppearBox>
            </div>
          </div>
        </section>

        {/* ================= 3. OUR PROCESS (4-STEP GLOW CARDS + FLOWING AZURE BEAM) ================= */}
        <section id="process" className="relative py-20 overflow-hidden scroll-mt-20 bg-premium-light">
          <div className="absolute inset-0 bg-minimal-grid opacity-55 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <div className="max-w-md">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                  Our Process
                </span>
                <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                  Research first. Checked before &amp; after.
                </h2>
              </div>
              <p className="text-[13.5px] text-[#696969] max-w-xs leading-relaxed">
                Nothing publishes blindly—every page starts with deep research and gets tracked live.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-10 left-8 right-8 h-[1px] bg-[#e6e5e3] overflow-hidden pointer-events-none">
                <div className="animate-flow-beam h-full w-40 bg-gradient-to-r from-transparent via-[#0085ee] to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="glow-card p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full glow-azure-gradient text-[11px] font-mono font-semibold text-white shadow-[0_4px_12px_rgba(0,133,238,0.28)]">
                        {step.number}
                      </span>
                      <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#212121] mt-3.5 mb-1.5 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] text-[#696969] leading-relaxed mb-4">
                        {step.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3.5 border-t border-[#f2f1ef]">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-[11.5px] font-medium text-[#212121]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#0085ee] flex-shrink-0" />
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

        {/* ================= 4. BEFORE VS AFTER (MUTED LIGHT VS GLOW DEEP PETROL INNER-GLOW) ================= */}
        <section
          id="story"
          className="relative py-20 bg-premium-studio border-y border-[#ebebeb] scroll-mt-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-50 pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                The Difference
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                What changes when you join.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
              <AppearBox className="glow-card p-6 sm:p-7">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#888888]">
                  Before
                </span>
                <h3 className="text-[16px] font-semibold text-[#212121] mt-1 mb-4">
                  {BEFORE_AFTER_STORY.beforeTitle}
                </h3>
                <ul className="space-y-2.5">
                  {BEFORE_AFTER_STORY.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-[#696969]">
                      <XCircle className="w-4 h-4 text-[#a8a297] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </AppearBox>

              {/* Glow Signature Deep Petrol Card with Cyan Inner-Glow */}
              <AppearBox delay={0.08} className="rounded-[28px] glow-petrol-surface border border-white/15 p-6 sm:p-7 text-white">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#72bdf7]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c2a463]" />
                  After
                </span>
                <h3 className="text-[16px] font-semibold text-white mt-1 mb-4">
                  {BEFORE_AFTER_STORY.afterTitle}
                </h3>
                <ul className="space-y-2.5">
                  {BEFORE_AFTER_STORY.afterPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[13.5px] font-medium text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#72bdf7] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </AppearBox>
            </div>

            <AppearBox className="max-w-4xl mx-auto glow-card py-6 px-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ebebeb]">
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

        {/* ================= 5. FLAGSHIP PRICING (STARTING ₹30,000/MO · CENTER GLOW PETROL CARD) ================= */}
        <section id="pricing" className="relative py-20 scroll-mt-20 bg-premium-pricing overflow-hidden">
          <div className="absolute inset-0 bg-minimal-grid opacity-50 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-12">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                Pricing · Starting ₹30,000/mo
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                Simple plans, clear ROI.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch">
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
                      className="relative rounded-[28px] p-6 sm:p-7 flex flex-col justify-between glow-petrol-surface border border-white/15 text-white"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <h3 className="text-[15px] font-semibold text-white">{tier.name}</h3>
                          <span className="relative overflow-hidden text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#c2a463]/20 border border-[#c2a463]/50 text-[#e8d5a8]">
                            <span className="animate-sheen absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
                            <span className="relative z-10">{tier.badge}</span>
                          </span>
                        </div>

                        <div className="flex items-baseline gap-1 my-3.5">
                          <span className="text-[32px] font-semibold tracking-[-0.035em] text-white">
                            {tier.price}
                          </span>
                          <span className="text-xs text-white/60">{tier.period}</span>
                        </div>
                        <p className="text-[13px] text-white/75 mb-5">{tier.description}</p>

                        <LuneraButton
                          variant="blue"
                          onClick={() => setDeployModal(true)}
                          className="w-full mb-5 py-2.5 text-[13px]"
                        >
                          {tier.cta}
                        </LuneraButton>

                        <ul className="space-y-2.5 pt-4 border-t border-white/12 text-[13px] text-white/90">
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-[#72bdf7] flex-shrink-0" />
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
                    className="glow-card p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <h3 className="text-[15px] font-semibold text-[#212121]">{tier.name}</h3>
                        <span className="text-[10.5px] font-medium px-2.5 py-0.5 rounded-full bg-[#f8f7f7] border border-[#ebebeb] text-[#696969]">
                          {tier.expectedReach}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1 my-3.5">
                        <span className="text-[32px] font-semibold tracking-[-0.035em] text-black">
                          {tier.price}
                        </span>
                        <span className="text-xs text-[#696969]">{tier.period}</span>
                      </div>
                      <p className="text-[13px] text-[#696969] mb-5">{tier.description}</p>

                      <LuneraButton
                        variant={tier.cta === "Contact Sales" ? "outline" : "primary"}
                        href={tier.cta === "Contact Sales" ? "/contact" : undefined}
                        onClick={tier.cta === "Contact Sales" ? undefined : () => setDeployModal(true)}
                        className="w-full mb-5 py-2.5 text-[13px]"
                      >
                        {tier.cta}
                      </LuneraButton>

                      <ul className="space-y-2.5 pt-4 border-t border-[#f2f1ef] text-[13px] text-[#212121]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-[#0085ee] flex-shrink-0" />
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

        {/* ================= 6. REVIEWS + FAQ (WARM PORCELAIN + CHAMPAGNE STARS) ================= */}
        <section className="relative py-20 bg-premium-studio border-t border-[#ebebeb] overflow-hidden">
          <div className="absolute inset-0 bg-studio-dots opacity-40 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="mb-16">
              <div className="text-center max-w-md mx-auto mb-9">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                  Client Results
                </span>
                <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                  Real results from real brands.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TESTIMONIALS_DATA.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    whileHover={{ y: -3 }}
                    className="glow-card rounded-[22px] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="w-3 h-3 fill-[#c2a463] text-[#c2a463]" />
                        ))}
                      </div>
                      <h4 className="text-[13.5px] font-semibold text-[#212121] mb-1">
                        {item.headline}
                      </h4>
                      <p className="text-[12px] text-[#696969] leading-relaxed mb-4">{item.quote}</p>
                    </div>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#f2f1ef]">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#ebebeb]"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#212121]">{item.name}</p>
                        <p className="text-[11px] text-[#696969]">{item.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Clean Minimalist FAQ */}
            <div
              id="faq"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-14 border-t border-[#e6e5e3] scroll-mt-20"
            >
              <div className="lg:col-span-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#0085ee]">
                  FAQ
                </span>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-black mt-1.5 mb-2.5 leading-[1.15]">
                  Quick answers.
                </h2>
                <p className="text-[13px] text-[#696969] mb-5">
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
                      className={`rounded-[20px] bg-white border transition-all overflow-hidden ${
                        isOpen
                          ? "border-[#0085ee]/35 shadow-[0_6px_22px_-12px_rgba(14,52,69,0.14)]"
                          : "border-[#ebebeb] hover:border-[#d4d2ce]"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-3.5 flex items-center justify-between text-left gap-4 cursor-pointer"
                      >
                        <span className="text-[13.5px] font-medium text-[#212121]">{faq.q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-[#696969] flex-shrink-0"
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
                            <div className="px-5 pb-4 text-[13px] text-[#696969] leading-relaxed border-t border-[#f2f1ef] pt-3">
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

        {/* ================= 7. GLOW DEEP PETROL INNER-GLOW FINAL CTA ================= */}
        <section className="py-18 bg-white">
          <div className="lunera-container">
            <div className="relative rounded-[34px] glow-petrol-surface text-white px-6 py-14 sm:py-18 text-center overflow-hidden border border-white/15">
              <div
                className="absolute inset-0 opacity-[0.16] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="animate-orb-slow absolute -top-24 left-1/3 w-[440px] h-[220px] rounded-full bg-[#0085ee]/35 blur-[95px] pointer-events-none" />
              <div className="animate-orb-slower absolute -bottom-24 right-1/3 w-[340px] h-[190px] rounded-full bg-[#34d9d9]/22 blur-[90px] pointer-events-none" />

              <div className="relative z-10 max-w-lg mx-auto">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#e8d5a8]">
                  Deep Research · 5 Branded IDs · Checked Before &amp; After
                </span>
                <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white mt-3 mb-6 leading-[1.15]">
                  Launch 5 pages in your brand name.
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <LuneraButton
                    variant="blue"
                    onClick={() => setDeployModal(true)}
                    className="px-6 py-3 text-[13.5px] w-full sm:w-auto"
                  >
                    Launch My 5 Pages
                  </LuneraButton>
                  <LuneraButton
                    variant="outline"
                    href="/contact"
                    className="px-6 py-3 text-[13.5px] w-full sm:w-auto !bg-white/10 !text-white !border-white/20 hover:!bg-white/15"
                  >
                    Book Free Demo
                  </LuneraButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* ================= LAUNCH 5 PAGES MODAL ================= */}
      <AnimatePresence>
        {deployModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102329]/55 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md bg-white border border-[#ebebeb] rounded-[28px] p-7 glow-device-shadow relative"
            >
              <button
                onClick={() => {
                  setDeployModal(false);
                  setDeploySubmitted(false);
                }}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#f8f7f7] text-[#696969]"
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
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#212121]">
                    Launch Your 5 Brand Pages
                  </h3>
                  <p className="text-xs text-[#696969]">
                    Share your brand name &amp; WhatsApp to start deep niche research.
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-[#696969] mb-1">
                      Brand Name
                    </label>
                    <input
                      required
                      value={brandInput}
                      onChange={(e) => setBrandInput(e.target.value)}
                      placeholder="e.g. apexloans"
                      className="w-full bg-[#f8f7f7] border border-[#ebebeb] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0085ee]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#696969] mb-1">
                      Business Type
                    </label>
                    <select className="w-full bg-[#f8f7f7] border border-[#ebebeb] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0085ee]">
                      <option>FinTech &amp; Loan Agent (DSA)</option>
                      <option>Stock Market &amp; Trading Mentor</option>
                      <option>Real Estate &amp; Luxury Broker</option>
                      <option>D2C &amp; Wellness Brand</option>
                      <option>Coaching / Agency</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#696969] mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#f8f7f7] border border-[#ebebeb] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0085ee]"
                    />
                  </div>
                  <LuneraButton type="submit" variant="blue" className="w-full py-2.5 text-sm">
                    Get My 5-Page Blueprint
                  </LuneraButton>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="w-11 h-11 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-[#212121] mb-1">Blueprint Queued</h4>
                  <p className="text-xs sm:text-sm text-[#696969] mb-5">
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
