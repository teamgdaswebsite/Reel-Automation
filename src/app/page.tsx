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

  // Subtle top scroll progress bar
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Gentle depth parallax on Hero Video Stage
  const heroStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroStageRef,
    offset: ["start end", "end start"],
  });
  const heroVideoY = useTransform(heroProgress, [0, 1], [14, -18]);

  return (
    <div className="min-h-screen bg-white text-[#0a0a0a] flex flex-col relative">
      {/* Ultra-thin 2px Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4686fe] via-[#659bff] to-[#16a34a] origin-left z-[60] pointer-events-none"
      />

      <Navbar onDeployClick={() => setDeployModal(true)} />

      <main className="flex-1">
        {/* ================= 1. ATMOSPHERIC MINIMAL HERO (2-LINE TITLE + INLINE YOUTUBE) ================= */}
        <section className="relative pt-14 sm:pt-20 pb-20 overflow-hidden bg-hero-mist">
          {/* Subtle architectural fading grid + breathing ambient light orbs */}
          <div className="absolute inset-0 bg-minimal-grid pointer-events-none" />
          <div className="animate-orb-slow absolute -top-24 left-1/4 w-[420px] h-[300px] rounded-full bg-[#4686fe]/[0.09] blur-[100px] pointer-events-none" />
          <div className="animate-orb-slower absolute top-28 right-1/5 w-[340px] h-[260px] rounded-full bg-[#6366f1]/[0.06] blur-[100px] pointer-events-none" />

          <div className="lunera-container relative z-10 flex flex-col items-center text-center">
            {/* Whisper-clean top eyebrow pill with subtle sheen */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#e5e9f2] shadow-[0_2px_10px_rgba(70,134,254,0.08)] text-xs font-medium text-[#3f3f46] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#4686fe] animate-pulse" />
              <span>5 Branded Instagram Pages · Zero Filming</span>
              <span className="animate-sheen absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#4686fe]/20 to-transparent pointer-events-none" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[30px] sm:text-[44px] lg:text-[52px] font-semibold tracking-[-0.038em] leading-[1.08] text-black max-w-5xl mb-5"
            >
              We Build 5 Branded Instagram Pages For You.
              <br />
              Reels Bring Traffic. Posts Bring Sales.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-[#52525b] max-w-xl leading-[1.6] mb-8"
            >
              Deep research, your brand name, bio link, reel templates &amp; comment promos—
              <br className="hidden sm:block" />{" "}
              checked before and after every post.
            </motion.p>

            {/* Clean Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-3 mb-12 w-full sm:w-auto"
            >
              <LuneraButton
                variant="primary"
                onClick={() => setDeployModal(true)}
                className="w-full sm:w-auto px-7 py-3"
              >
                Launch My 5 Pages
              </LuneraButton>
              <LuneraButton
                variant="outline"
                href="#visual-proof"
                className="w-full sm:w-auto px-7 py-3 bg-white/90"
              >
                <span>See Live Preview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuneraButton>
            </motion.div>

            {/* Studio Inline YouTube Player with soft glowing hairline frame & scroll depth */}
            <motion.div
              ref={heroStageRef}
              style={{ y: heroVideoY }}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[900px] p-[1.5px] rounded-[28px] bg-gradient-to-b from-[#4686fe]/35 via-[#dbe4f3] to-[#e5e7eb] shadow-[0_30px_80px_-34px_rgba(70,134,254,0.32)]"
            >
              <div className="p-2 sm:p-2.5 rounded-[26.5px] bg-white/90 backdrop-blur-md">
                <div className="w-full aspect-video rounded-[20px] overflow-hidden bg-[#090b10]">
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
              </div>
            </motion.div>

            {/* Whisper-Clean Single Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-[900px] mt-10 pt-7 border-t border-[#eaeef4] flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5"
            >
              {TRUST_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525b]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4686fe]" />
                  <span>{pillar}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= 2. LIVE INTERACTIVE VISUAL PROOF (STUDIO MIST + DOT BACKDROP) ================= */}
        <section
          id="visual-proof"
          className="relative py-24 bg-section-mist border-y border-[#eaeef4] scroll-mt-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-70 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                  Live System Preview
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-2 leading-[1.12]">
                  See how your 5 pages work.
                </h2>
              </div>

              {/* Clean Live Brand Name Input */}
              <div className="flex items-center gap-2 bg-white border border-[#dfe5ef] rounded-full p-1.5 pl-4 shadow-[0_6px_20px_-10px_rgba(70,134,254,0.2)] w-full md:w-auto md:min-w-[300px] focus-within:border-[#4686fe] transition-colors">
                <span className="text-xs text-[#737373] whitespace-nowrap">Your brand:</span>
                <div className="flex items-center flex-1 bg-[#f8fafc] border border-[#eaeef4] rounded-full px-3 py-1.5">
                  <span className="text-xs font-mono text-[#4686fe] font-semibold">@</span>
                  <input
                    type="text"
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="yourbrand"
                    aria-label="Preview your brand name"
                    className="w-full bg-transparent text-xs sm:text-sm font-medium text-black focus:outline-none placeholder:text-[#a1a1aa] ml-0.5"
                  />
                </div>
              </div>
            </div>

            {/* Stage 1: All 5 Branded Pages + Combined Output */}
            <AppearBox className="mb-8">
              <FivePagesStudioPreview
                brand={cleanBrand}
                selectedIdx={selectedPageIdx}
                onSelect={setSelectedPageIdx}
              />
            </AppearBox>

            {/* Stage 2: Exact Visual Anatomy — Posts | Branded Reel Template | Comment Promo */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <AppearBox className="lunera-card p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#16a34a]">
                    02 · Posts + Bio Link = Sales
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Pure Brand Graphics Grid
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] mb-5">
                    Posts show only your brand graphics. Highlights &amp; Bio Link convert buyers.
                  </p>
                </div>
                <PostsBioHighlightsMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.07}
                className="lunera-card p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                    03 · Reels = Viral Traffic
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Template on Every Reel
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] mb-5">
                    Your top brand header &amp; bottom Bio-Link CTA appear on all 500+ monthly reels.
                  </p>
                </div>
                <BrandedReelTemplateMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.14}
                className="lunera-card p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                    04 · Comment Promotion
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Promo in Every Comment
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] mb-5">
                    Pinned offers &amp; quick replies route every &quot;Price?&quot; comment straight to your Bio Link.
                  </p>
                </div>
                <CommentPromoMockup brand={cleanBrand} />
              </AppearBox>
            </div>
          </div>
        </section>

        {/* ================= 3. OUR PROCESS (FLOWING CONNECTOR BEAM + 4 CLEAN STEPS) ================= */}
        <section id="process" className="relative py-24 overflow-hidden scroll-mt-16 bg-white">
          {/* Subtle top ambient spotlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[#4686fe]/[0.05] blur-[90px] pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                  Our Process
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-2 leading-[1.12]">
                  Research first. Checked before &amp; after.
                </h2>
              </div>
              <p className="text-sm text-[#666666] max-w-sm">
                Nothing publishes blindly—every page starts with deep research and gets monitored live.
              </p>
            </div>

            <div className="relative">
              {/* Flowing horizontal light beam behind the 4 step cards on desktop */}
              <div className="hidden lg:block absolute top-10 left-8 right-8 h-[1px] bg-[#eaeef4] overflow-hidden pointer-events-none">
                <div className="animate-flow-beam h-full w-40 bg-gradient-to-r from-transparent via-[#4686fe] to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="bg-white/90 backdrop-blur-xs border border-[#eaeef4] hover:border-[#4686fe]/40 rounded-[24px] p-6 flex flex-col justify-between transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(70,134,254,0.22)]"
                  >
                    <div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#f4f8ff] border border-[#dce8ff] text-xs font-mono font-semibold text-[#4686fe]">
                        {step.number}
                      </span>
                      <h3 className="text-base font-semibold tracking-[-0.015em] text-black mt-4 mb-2 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#666666] leading-relaxed mb-5">
                        {step.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-4 border-t border-[#f1f5f9]">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-xs font-medium text-[#171717]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#16a34a] flex-shrink-0" />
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

        {/* ================= 4. BEFORE VS AFTER + KEY METRICS ================= */}
        <section
          id="story"
          className="relative py-24 bg-section-mist border-y border-[#eaeef4] scroll-mt-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-55 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                The Difference
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-2 leading-[1.12]">
                What changes when you join.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
              <AppearBox className="bg-white/85 backdrop-blur-xs border border-[#eaeaea] rounded-[24px] p-7">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#888888]">
                  Before
                </span>
                <h3 className="text-lg font-semibold text-black mt-1 mb-5">
                  {BEFORE_AFTER_STORY.beforeTitle}
                </h3>
                <ul className="space-y-3">
                  {BEFORE_AFTER_STORY.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm text-[#666666]">
                      <XCircle className="w-4 h-4 text-[#a1a1aa] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </AppearBox>

              <AppearBox delay={0.08} className="relative">
                {/* Soft ambient glow behind the "After" card */}
                <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-[#4686fe]/20 via-[#659bff]/15 to-[#16a34a]/15 blur-lg opacity-70 pointer-events-none" />
                <div className="relative bg-white border-[1.5px] border-[#4686fe]/80 rounded-[24px] p-7 h-full">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                    After
                  </span>
                  <h3 className="text-lg font-semibold text-black mt-1 mb-5">
                    {BEFORE_AFTER_STORY.afterTitle}
                  </h3>
                  <ul className="space-y-3">
                    {BEFORE_AFTER_STORY.afterPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-black">
                        <CheckCircle2 className="w-4 h-4 text-[#16a34a] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AppearBox>
            </div>

            {/* Clean Hairline Metrics Bar */}
            <AppearBox className="max-w-4xl mx-auto bg-white border border-[#e6eaf2] rounded-[24px] py-7 px-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#eeeeee] shadow-[0_12px_36px_-26px_rgba(15,23,42,0.12)]">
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

        {/* ================= 5. MINIMALIST PRICING WITH SUBTLE SPOTLIGHT ================= */}
        <section id="pricing" className="relative py-24 scroll-mt-16 bg-pricing-mist overflow-hidden">
          <div className="lunera-container relative z-10">
            <div className="text-center max-w-xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                Pricing
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-2 leading-[1.12]">
                Simple plans, clear ROI.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {PRICING_TIERS.map((tier, idx) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className={`relative rounded-[24px] p-7 flex flex-col justify-between bg-white transition-shadow ${
                    tier.highlighted
                      ? "border-[1.5px] border-[#4686fe] shadow-[0_24px_60px_-26px_rgba(70,134,254,0.36)]"
                      : "border border-[#eaeef4] hover:border-[#d5dde8] hover:shadow-[0_16px_36px_-24px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-base font-semibold text-black">{tier.name}</h3>
                      <span
                        className={`relative overflow-hidden text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                          tier.highlighted
                            ? "bg-[#4686fe] text-white"
                            : "bg-[#f4f4f5] text-[#666666]"
                        }`}
                      >
                        {tier.highlighted && (
                          <span className="animate-sheen absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
                        )}
                        <span className="relative z-10">
                          {tier.highlighted ? tier.badge : tier.expectedReach}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1 my-4">
                      <span className="text-4xl font-semibold tracking-[-0.035em] text-black">
                        {tier.price}
                      </span>
                      <span className="text-sm text-[#737373]">{tier.period}</span>
                    </div>
                    <p className="text-sm text-[#666666] mb-6">{tier.description}</p>

                    <LuneraButton
                      variant={
                        tier.highlighted
                          ? "blue"
                          : tier.cta === "Contact Sales"
                          ? "outline"
                          : "primary"
                      }
                      href={tier.cta === "Contact Sales" ? "/contact" : undefined}
                      onClick={tier.cta === "Contact Sales" ? undefined : () => setDeployModal(true)}
                      className="w-full mb-6"
                    >
                      {tier.cta}
                    </LuneraButton>

                    <ul className="space-y-2.5 pt-5 border-t border-[#f0f0f0] text-sm text-[#171717]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-[#4686fe] flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 6. REVIEWS + FAQ ================= */}
        <section className="relative py-24 bg-section-mist border-t border-[#eaeef4] overflow-hidden">
          <div className="lunera-container relative z-10">
            <div className="mb-20">
              <div className="text-center max-w-xl mx-auto mb-10">
                <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                  Client Results
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-2 leading-[1.12]">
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
                    className="bg-white border border-[#e6eaf2] hover:border-[#c9d7f2] rounded-[20px] p-5 flex flex-col justify-between transition-shadow hover:shadow-[0_14px_30px_-22px_rgba(70,134,254,0.28)]"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 mb-2.5">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                        ))}
                      </div>
                      <h4 className="text-sm font-semibold text-black mb-1">{item.headline}</h4>
                      <p className="text-xs text-[#666666] leading-relaxed mb-4">{item.quote}</p>
                    </div>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#f4f4f5]">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#eaeaea]"
                      />
                      <div>
                        <p className="text-xs font-semibold text-black">{item.name}</p>
                        <p className="text-[11px] text-[#888888]">{item.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Clean Minimalist FAQ */}
            <div
              id="faq"
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-16 border-t border-[#e5eaf2] scroll-mt-20"
            >
              <div className="lg:col-span-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#4686fe]">
                  FAQ
                </span>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-black mt-2 mb-3 leading-[1.12]">
                  Quick answers.
                </h2>
                <p className="text-sm text-[#666666] mb-5">
                  Everything you need to know before launching.
                </p>
                <LuneraButton variant="outline" href="/contact">
                  Ask a question
                </LuneraButton>
              </div>

              <div className="lg:col-span-8 space-y-2.5">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl bg-white border transition-colors overflow-hidden ${
                        isOpen ? "border-[#c7dbff]" : "border-[#e6eaf2] hover:border-[#d4dce8]"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                      >
                        <span className="text-sm font-medium text-black">{faq.q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-[#737373] flex-shrink-0"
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
                            <div className="px-5 pb-4 text-sm text-[#666666] leading-relaxed border-t border-[#f4f4f5] pt-3">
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

        {/* ================= 7. MONOCHROME LUXURY FINAL CTA WITH ANIMATED AURORA ================= */}
        <section className="py-20 bg-white">
          <div className="lunera-container">
            <div className="relative rounded-[32px] bg-[#090b10] text-white px-6 py-16 sm:py-20 text-center overflow-hidden border border-white/10 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.45)]">
              <div
                className="absolute inset-0 opacity-[0.16] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="animate-orb-slow absolute -top-24 left-1/3 w-[480px] h-[230px] rounded-full bg-[#4686fe]/35 blur-[95px] pointer-events-none" />
              <div className="animate-orb-slower absolute -bottom-24 right-1/3 w-[360px] h-[200px] rounded-full bg-[#16a34a]/20 blur-[90px] pointer-events-none" />

              <div className="relative z-10 max-w-xl mx-auto">
                <span className="text-xs font-mono uppercase tracking-wider text-[#93c5fd]">
                  Deep Research · 5 Branded IDs · Checked Before &amp; After
                </span>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white mt-3 mb-7 leading-[1.1]">
                  Launch 5 pages in your brand name.
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <LuneraButton
                    variant="white"
                    onClick={() => setDeployModal(true)}
                    className="px-7 py-3.5 w-full sm:w-auto"
                  >
                    Launch My 5 Pages
                  </LuneraButton>
                  <LuneraButton
                    variant="outline"
                    href="/contact"
                    className="px-7 py-3.5 w-full sm:w-auto !bg-transparent !text-white !border-white/25 hover:!bg-white/10"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md bg-white border border-[#eaeaea] rounded-[28px] p-8 shadow-2xl relative"
            >
              <button
                onClick={() => {
                  setDeployModal(false);
                  setDeploySubmitted(false);
                }}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#f4f4f5] text-[#666666]"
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
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-black">
                    Launch Your 5 Brand Pages
                  </h3>
                  <p className="text-xs text-[#666666]">
                    Share your brand name &amp; WhatsApp to start deep niche research.
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-[#666666] mb-1">
                      Brand Name
                    </label>
                    <input
                      required
                      value={brandInput}
                      onChange={(e) => setBrandInput(e.target.value)}
                      placeholder="e.g. apexloans"
                      className="w-full bg-[#fafafa] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4686fe]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#666666] mb-1">
                      Business Type
                    </label>
                    <select className="w-full bg-[#fafafa] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4686fe]">
                      <option>FinTech &amp; Loan Agent (DSA)</option>
                      <option>Stock Market &amp; Trading Mentor</option>
                      <option>Real Estate &amp; Luxury Broker</option>
                      <option>D2C &amp; Wellness Brand</option>
                      <option>Coaching / Agency</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#666666] mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#fafafa] border border-[#eaeaea] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4686fe]"
                    />
                  </div>
                  <LuneraButton type="submit" variant="primary" className="w-full py-3">
                    Get My 5-Page Blueprint
                  </LuneraButton>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="w-11 h-11 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-semibold text-black mb-1">Blueprint Queued</h4>
                  <p className="text-sm text-[#666666] mb-5">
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
