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
    <div className="min-h-screen bg-white text-[#0a0a0a] flex flex-col relative">
      {/* Ultra-thin 2px Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4686fe] via-[#659bff] to-[#16a34a] origin-left z-[60] pointer-events-none"
      />

      <Navbar onDeployClick={() => setDeployModal(true)} />

      <main className="flex-1">
        {/* ================= 1. PREMIUM PEARL-AURORA HERO (COMPACT 2-LINE SCALE) ================= */}
        <section className="relative pt-12 sm:pt-18 pb-18 overflow-hidden bg-premium-hero">
          <div className="absolute inset-0 bg-minimal-grid pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />
          <div className="animate-orb-slow absolute -top-24 left-1/4 w-[440px] h-[300px] rounded-full bg-[#4686fe]/[0.13] blur-[100px] pointer-events-none" />
          <div className="animate-orb-slower absolute top-24 right-1/5 w-[360px] h-[260px] rounded-full bg-[#818cf8]/[0.09] blur-[100px] pointer-events-none" />

          <div className="lunera-container relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#dfe6f4] shadow-[0_4px_14px_-6px_rgba(70,134,254,0.2)] text-[11.5px] font-medium text-[#3f3f46] mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#4686fe] animate-pulse" />
              <span>5 Branded Instagram Pages · Zero Filming</span>
              <span className="animate-sheen absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#4686fe]/20 to-transparent pointer-events-none" />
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
              className="text-[13.5px] sm:text-[15px] text-[#52525b] max-w-lg leading-[1.6] mb-7"
            >
              Deep research, your brand name, bio link, reel templates &amp; comment promos—
              <br className="hidden sm:block" />{" "}
              checked before and after every post.
            </motion.p>

            {/* Clean Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-3 mb-11 w-full sm:w-auto"
            >
              <LuneraButton
                variant="primary"
                onClick={() => setDeployModal(true)}
                className="w-full sm:w-auto px-6 py-2.5 text-[13.5px]"
              >
                Launch My 5 Pages
              </LuneraButton>
              <LuneraButton
                variant="outline"
                href="#visual-proof"
                className="w-full sm:w-auto px-6 py-2.5 text-[13.5px] bg-white/90"
              >
                <span>See Live Preview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </LuneraButton>
            </motion.div>

            {/* Studio Inline YouTube Player with luminous gradient bezel */}
            <motion.div
              ref={heroStageRef}
              style={{ y: heroVideoY }}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[860px] p-[1.5px] rounded-[28px] bg-gradient-to-b from-[#4686fe]/45 via-[#cfdcf4] to-[#e2e8f0] shadow-[0_32px_85px_-32px_rgba(70,134,254,0.36)]"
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

            {/* Clean Single Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-[860px] mt-10 pt-6 border-t border-[#e5ebf5] flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {TRUST_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#52525b]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4686fe]" />
                  <span>{pillar}</span>
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= 2. LIVE INTERACTIVE VISUAL PROOF (FROSTED PEARL-SAPPHIRE STUDIO) ================= */}
        <section
          id="visual-proof"
          className="relative py-20 bg-premium-studio border-y border-[#e3e9f4] scroll-mt-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-70 pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
              <div className="max-w-md">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                  Live System Preview
                </span>
                <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                  See how your 5 pages work.
                </h2>
              </div>

              <div className="flex items-center gap-2 bg-white/95 border border-[#dce4f2] rounded-full p-1.5 pl-4 shadow-[0_8px_22px_-12px_rgba(70,134,254,0.24)] w-full md:w-auto md:min-w-[280px] focus-within:border-[#4686fe] transition-colors">
                <span className="text-xs text-[#737373] whitespace-nowrap">Your brand:</span>
                <div className="flex items-center flex-1 bg-[#f8fafc] border border-[#e7ecf5] rounded-full px-3 py-1">
                  <span className="text-xs font-mono text-[#4686fe] font-semibold">@</span>
                  <input
                    type="text"
                    value={brandInput}
                    onChange={(e) => setBrandInput(e.target.value)}
                    placeholder="yourbrand"
                    aria-label="Preview your brand name"
                    className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-black focus:outline-none placeholder:text-[#a1a1aa] ml-0.5"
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
              <AppearBox className="lunera-card p-5 flex flex-col justify-between hover:-translate-y-1">
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#16a34a]">
                    02 · Posts + Bio Link = Sales
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Pure Brand Graphics Grid
                  </h3>
                  <p className="text-[13px] text-[#52525b] leading-relaxed mb-4">
                    Posts show only your brand graphics. Highlights &amp; Bio Link close orders.
                  </p>
                </div>
                <PostsBioHighlightsMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.07}
                className="lunera-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#4686fe]">
                    03 · Reels = Viral Traffic
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Template on Every Reel
                  </h3>
                  <p className="text-[13px] text-[#52525b] leading-relaxed mb-4">
                    Your top brand header &amp; bottom Bio-Link CTA stay on all 500+ reels.
                  </p>
                </div>
                <BrandedReelTemplateMockup brand={cleanBrand} />
              </AppearBox>

              <AppearBox
                delay={0.14}
                className="lunera-card p-5 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#4686fe]">
                    04 · Comment Promotion
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-black mt-1 mb-1">
                    Brand Promo in Every Comment
                  </h3>
                  <p className="text-[13px] text-[#52525b] leading-relaxed mb-4">
                    Pinned offers &amp; quick replies route every &quot;Price?&quot; comment to your Bio Link.
                  </p>
                </div>
                <CommentPromoMockup brand={cleanBrand} />
              </AppearBox>
            </div>
          </div>
        </section>

        {/* ================= 3. OUR PROCESS (IVORY-SILK + FLOWING CONNECTOR BEAM) ================= */}
        <section id="process" className="relative py-20 overflow-hidden scroll-mt-16 bg-premium-light">
          <div className="absolute inset-0 bg-minimal-grid opacity-60 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
              <div className="max-w-md">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                  Our Process
                </span>
                <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                  Research first. Checked before &amp; after.
                </h2>
              </div>
              <p className="text-[13.5px] text-[#52525b] max-w-xs leading-relaxed">
                Nothing publishes blindly—every page starts with deep research and gets tracked live.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-10 left-8 right-8 h-[1px] bg-[#dfe6f3] overflow-hidden pointer-events-none">
                <div className="animate-flow-beam h-full w-40 bg-gradient-to-r from-transparent via-[#4686fe] to-transparent" />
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
                    className="lunera-card p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#eef4ff] border border-[#d6e4ff] text-[11px] font-mono font-semibold text-[#4686fe]">
                        {step.number}
                      </span>
                      <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-black mt-3.5 mb-1.5 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] text-[#52525b] leading-relaxed mb-4">
                        {step.description}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-3.5 border-t border-[#eef2f8]">
                      {step.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-[11.5px] font-medium text-[#18181b]"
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
          className="relative py-20 bg-premium-studio border-y border-[#e3e9f4] scroll-mt-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-studio-dots opacity-55 pointer-events-none" />
          <div className="absolute inset-0 bg-grain-subtle pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                The Difference
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                What changes when you join.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-10">
              <AppearBox className="bg-white/85 backdrop-blur-sm border border-[#e3e8f2] rounded-[24px] p-6">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#888888]">
                  Before
                </span>
                <h3 className="text-[16px] font-semibold text-black mt-1 mb-4">
                  {BEFORE_AFTER_STORY.beforeTitle}
                </h3>
                <ul className="space-y-2.5">
                  {BEFORE_AFTER_STORY.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-[#52525b]">
                      <XCircle className="w-4 h-4 text-[#a1a1aa] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </AppearBox>

              <AppearBox delay={0.08} className="relative">
                <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-[#4686fe]/25 via-[#818cf8]/15 to-[#16a34a]/20 blur-lg opacity-75 pointer-events-none" />
                <div className="relative bg-white border-[1.5px] border-[#4686fe]/85 rounded-[24px] p-6 h-full">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-wider text-[#4686fe]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
                    After
                  </span>
                  <h3 className="text-[16px] font-semibold text-black mt-1 mb-4">
                    {BEFORE_AFTER_STORY.afterTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {BEFORE_AFTER_STORY.afterPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-[13.5px] font-medium text-black">
                        <CheckCircle2 className="w-4 h-4 text-[#16a34a] flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AppearBox>
            </div>

            <AppearBox className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm border border-[#e3e9f4] rounded-[24px] py-6 px-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#eef2f8] shadow-[0_14px_36px_-26px_rgba(15,23,42,0.14)]">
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

        {/* ================= 5. FLAGSHIP SPOTLIGHT PRICING (STARTING ₹30,000/MO) ================= */}
        <section id="pricing" className="relative py-20 scroll-mt-16 bg-premium-pricing overflow-hidden">
          <div className="absolute inset-0 bg-minimal-grid opacity-55 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="text-center max-w-md mx-auto mb-12">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                Pricing · Starting ₹30,000/mo
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-black mt-1.5 leading-[1.15]">
                Simple plans, clear ROI.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {PRICING_TIERS.map((tier, idx) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className={`relative rounded-[24px] p-6 flex flex-col justify-between bg-white/95 backdrop-blur-sm transition-shadow ${
                    tier.highlighted
                      ? "border-[1.5px] border-[#4686fe] shadow-[0_26px_65px_-28px_rgba(70,134,254,0.4)]"
                      : "border border-[#e3e9f4] hover:border-[#cdd8ea] hover:shadow-[0_18px_38px_-24px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h3 className="text-[15px] font-semibold text-black">{tier.name}</h3>
                      <span
                        className={`relative overflow-hidden text-[10.5px] font-medium px-2.5 py-0.5 rounded-full ${
                          tier.highlighted
                            ? "bg-[#4686fe] text-white"
                            : "bg-[#f1f5f9] text-[#52525b]"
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

                    <div className="flex items-baseline gap-1 my-3.5">
                      <span className="text-[32px] font-semibold tracking-[-0.035em] text-black">
                        {tier.price}
                      </span>
                      <span className="text-xs text-[#737373]">{tier.period}</span>
                    </div>
                    <p className="text-[13px] text-[#52525b] mb-5">{tier.description}</p>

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
                      className="w-full mb-5 py-2.5 text-[13px]"
                    >
                      {tier.cta}
                    </LuneraButton>

                    <ul className="space-y-2.5 pt-4 border-t border-[#eef2f8] text-[13px] text-[#18181b]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#4686fe] flex-shrink-0" />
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
        <section className="relative py-20 bg-premium-studio border-t border-[#e3e9f4] overflow-hidden">
          <div className="absolute inset-0 bg-studio-dots opacity-45 pointer-events-none" />

          <div className="lunera-container relative z-10">
            <div className="mb-16">
              <div className="text-center max-w-md mx-auto mb-9">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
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
                    className="bg-white/95 backdrop-blur-xs border border-[#e3e9f4] hover:border-[#c9d7f2] rounded-[20px] p-4.5 flex flex-col justify-between transition-shadow hover:shadow-[0_14px_30px_-22px_rgba(70,134,254,0.28)]"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                        ))}
                      </div>
                      <h4 className="text-[13.5px] font-semibold text-black mb-1">{item.headline}</h4>
                      <p className="text-[12px] text-[#52525b] leading-relaxed mb-4">{item.quote}</p>
                    </div>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-[#f1f5f9]">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-7 h-7 rounded-full object-cover border border-[#e5eaf2]"
                      />
                      <div>
                        <p className="text-xs font-semibold text-black">{item.name}</p>
                        <p className="text-[11px] text-[#737373]">{item.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Clean Minimalist FAQ */}
            <div
              id="faq"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-14 border-t border-[#e1e8f3] scroll-mt-20"
            >
              <div className="lg:col-span-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#4686fe]">
                  FAQ
                </span>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-black mt-1.5 mb-2.5 leading-[1.15]">
                  Quick answers.
                </h2>
                <p className="text-[13px] text-[#52525b] mb-5">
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
                      className={`rounded-2xl bg-white/95 border transition-colors overflow-hidden ${
                        isOpen ? "border-[#b8d0ff]" : "border-[#e3e9f4] hover:border-[#cfd9ea]"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-3.5 flex items-center justify-between text-left gap-4 cursor-pointer"
                      >
                        <span className="text-[13.5px] font-medium text-black">{faq.q}</span>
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
                            <div className="px-5 pb-4 text-[13px] text-[#52525b] leading-relaxed border-t border-[#f1f5f9] pt-3">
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

        {/* ================= 7. OBSIDIAN-SAPPHIRE LUXURY FINAL CTA ================= */}
        <section className="py-18 bg-white">
          <div className="lunera-container">
            <div className="relative rounded-[30px] bg-premium-dark text-white px-6 py-14 sm:py-18 text-center overflow-hidden border border-white/15 shadow-[0_32px_75px_-30px_rgba(15,23,42,0.52)]">
              <div
                className="absolute inset-0 opacity-[0.18] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="animate-orb-slow absolute -top-24 left-1/3 w-[440px] h-[220px] rounded-full bg-[#4686fe]/35 blur-[95px] pointer-events-none" />
              <div className="animate-orb-slower absolute -bottom-24 right-1/3 w-[340px] h-[190px] rounded-full bg-[#16a34a]/22 blur-[90px] pointer-events-none" />

              <div className="relative z-10 max-w-lg mx-auto">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#93c5fd]">
                  Deep Research · 5 Branded IDs · Checked Before &amp; After
                </span>
                <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.03em] text-white mt-3 mb-6 leading-[1.15]">
                  Launch 5 pages in your brand name.
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <LuneraButton
                    variant="white"
                    onClick={() => setDeployModal(true)}
                    className="px-6 py-3 text-[13.5px] w-full sm:w-auto"
                  >
                    Launch My 5 Pages
                  </LuneraButton>
                  <LuneraButton
                    variant="outline"
                    href="/contact"
                    className="px-6 py-3 text-[13.5px] w-full sm:w-auto !bg-transparent !text-white !border-white/25 hover:!bg-white/10"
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
              className="w-full max-w-md bg-white border border-[#e3e9f4] rounded-[28px] p-7 shadow-2xl relative"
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
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-black">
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
                      className="w-full bg-[#f8fafc] border border-[#e3e9f4] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4686fe]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#666666] mb-1">
                      Business Type
                    </label>
                    <select className="w-full bg-[#f8fafc] border border-[#e3e9f4] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4686fe]">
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
                      className="w-full bg-[#f8fafc] border border-[#e3e9f4] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#4686fe]"
                    />
                  </div>
                  <LuneraButton type="submit" variant="primary" className="w-full py-2.5 text-sm">
                    Get My 5-Page Blueprint
                  </LuneraButton>
                </form>
              ) : (
                <div className="text-center py-6">
                  <div className="w-11 h-11 rounded-full bg-[#f0fdf4] text-[#16a34a] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-black mb-1">Blueprint Queued</h4>
                  <p className="text-xs sm:text-sm text-[#666666] mb-5">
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
