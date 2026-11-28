"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Link2,
  Heart,
  MessageCircle,
  Send,
  Pin,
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
];

const AUTO_CYCLE_MS = 5200;

function getBrandInitials(brand: string) {
  const clean = brand.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return clean.slice(0, 2) || "YB";
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatVideoTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/**
 * Clean, Branded Zero-Latency Inline YouTube Player
 * - Pre-warms & silently pre-buffers stream behind our clarity thumbnail for 0ms click start
 * - Clips out YouTube's top channel/date bar ("Niraj" / "29 Nov") & bottom YouTube branding
 * - Replaces Pause/End states with our own clean Resume/Replay overlay (zero "More videos")
 * - Provides crisp custom Play/Pause, scrub bar, Mute, and Fullscreen controls
 */
export function InstantHeroVideo({
  videoId,
  brand,
}: {
  videoId: string;
  brand: string;
}) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const userClickedRef = useRef(false);
  const hasPrewarmedRef = useRef(false);

  const postCommand = (func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*"
    );
  };

  useEffect(() => {
    let active = true;

    const initPlayer = () => {
      if (!active || !iframeRef.current || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(iframeRef.current, {
        events: {
          onReady: (e) => {
            if (!active) return;
            setIsReady(true);
            try {
              const dur = e.target.getDuration();
              if (dur > 0) setDuration(dur);
            } catch {
              // ignore
            }

            if (userClickedRef.current) {
              e.target.unMute();
              e.target.setVolume(100);
              e.target.playVideo();
            } else if (!hasPrewarmedRef.current) {
              // Silently pre-buffer initial segment behind our poster for 0ms click playback
              e.target.mute();
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (!active) return;
            const PLAYING = window.YT?.PlayerState?.PLAYING ?? 1;
            const PAUSED = window.YT?.PlayerState?.PAUSED ?? 2;
            const ENDED = window.YT?.PlayerState?.ENDED ?? 0;

            if (e.data === PLAYING) {
              if (!userClickedRef.current && !hasPrewarmedRef.current) {
                hasPrewarmedRef.current = true;
                e.target.pauseVideo();
                return;
              }
              setIsPlaying(true);
              setHasEnded(false);
              try {
                const dur = e.target.getDuration();
                if (dur > 0) setDuration(dur);
              } catch {
                // ignore
              }
            } else if (e.data === PAUSED && userClickedRef.current) {
              setIsPlaying(false);
            } else if (e.data === ENDED && userClickedRef.current) {
              setIsPlaying(false);
              setHasEnded(true);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }

      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevReady) prevReady();
        initPlayer();
      };
    }

    return () => {
      active = false;
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, [videoId]);

  // Smooth progress scrubber polling while playing (+ early end-screen guard so YouTube's "More videos" never flashes)
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      try {
        const p = playerRef.current;
        if (!p) return;
        const ct = p.getCurrentTime();
        const dur = p.getDuration();
        if (Number.isFinite(ct)) setCurrentTime(ct);
        if (Number.isFinite(dur) && dur > 0) {
          setDuration(dur);
          if (dur - ct <= 0.35 && ct > 1) {
            p.pauseVideo();
            setIsPlaying(false);
            setHasEnded(true);
            setCurrentTime(dur);
          }
        }
      } catch {
        // ignore
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const startFromBeginning = () => {
    userClickedRef.current = true;
    setHasStarted(true);
    setHasEnded(false);
    setIsPlaying(true);
    setIsMuted(false);

    const p = playerRef.current;
    if (p) {
      try {
        p.seekTo(0, true);
        p.unMute();
        p.setVolume(100);
        p.playVideo();
        return;
      } catch {
        // fallback below
      }
    }
    postCommand("seekTo", [0, true]);
    postCommand("unMute");
    postCommand("setVolume", [100]);
    postCommand("playVideo");
  };

  const togglePlayPause = () => {
    if (!hasStarted || hasEnded) {
      startFromBeginning();
      return;
    }
    const p = playerRef.current;
    if (isPlaying) {
      setIsPlaying(false);
      try {
        p ? p.pauseVideo() : postCommand("pauseVideo");
      } catch {
        postCommand("pauseVideo");
      }
    } else {
      setIsPlaying(true);
      try {
        if (p) {
          if (!isMuted) {
            p.unMute();
            p.setVolume(100);
          }
          p.playVideo();
        } else {
          postCommand("playVideo");
        }
      } catch {
        postCommand("playVideo");
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const p = playerRef.current;
    try {
      if (nextMuted) {
        p ? p.mute() : postCommand("mute");
      } else {
        if (p) {
          p.unMute();
          p.setVolume(100);
        } else {
          postCommand("unMute");
        }
      }
    } catch {
      // ignore
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetSec = ratio * duration;
    setCurrentTime(targetSec);
    try {
      playerRef.current
        ? playerRef.current.seekTo(targetSec, true)
        : postCommand("seekTo", [targetSec, true]);
    } catch {
      // ignore
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-[#070f23] flex items-center justify-center overflow-hidden select-none group/player"
    >
      {/* Strict 16:9 clipped viewport so 130px top & 130px bottom letterbox clipping stays exact even in fullscreen */}
      <div className="relative w-full max-h-full aspect-video overflow-hidden bg-[#070f23]">
        {/* Pre-mounted YouTube iframe: controls=0 + pointer-events-none + 130px top/bottom letterbox clip
            completely hides YouTube's top channel/date bar ("Niraj" / "29 Nov") & bottom YouTube logo while keeping 100% of 16:9 video */}
        <iframe
          ref={iframeRef}
          id={`hero-yt-${videoId}`}
          loading="eager"
          className="pointer-events-none absolute left-0 w-full h-[calc(100%+260px)] -top-[130px]"
          src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&controls=0&disablekb=1&fs=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&cc_load_policy=0`}
          title="StartupRoad AI System Walkthrough"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />

        {/* 1. INITIAL CLARITY THUMBNAIL (Instant 0ms Click-to-Play) */}
        {!hasStarted && (
          <button
            type="button"
            onClick={startFromBeginning}
            className="absolute inset-0 z-30 w-full h-full group cursor-pointer block text-left"
            aria-label="Play walkthrough video instantly inline"
          >
            <HeroVideoPoster brand={brand} isReady={isReady} />
          </button>
        )}

        {/* 2. TRANSPARENT CLICK SHIELD WHILE PLAYING (Toggles Play/Pause & blocks any YouTube redirect) */}
        {hasStarted && (
          <div
            onClick={togglePlayPause}
            className="absolute inset-0 z-20 cursor-pointer"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          />
        )}

        {/* 3. CLEAN PAUSED / ENDED OVERLAY (100% hides YouTube's "More videos" shelf & channel bar) */}
        {hasStarted && !isPlaying && (
          <button
            type="button"
            onClick={togglePlayPause}
            className="absolute inset-0 z-30 bg-[#060f26]/96 backdrop-blur-xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-opacity"
          >
            <div className="w-15 h-15 sm:w-18 sm:h-18 rounded-full bg-white text-[#0b4ecc] flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.45)] hover:scale-108 transition-transform">
              {hasEnded ? (
                <RotateCcw className="w-6 h-6 sm:w-7 sm:h-7" />
              ) : (
                <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-[#0b4ecc] ml-1" />
              )}
            </div>
            <span className="text-xs sm:text-sm font-semibold text-white">
              {hasEnded ? "Replay Walkthrough" : "Resume Video"}
            </span>
          </button>
        )}

        {/* 4. SLEEK CUSTOM MINIMALIST CONTROLS BAR (Zero YouTube Logo, Zero Channel Link, Zero Date) */}
        {hasStarted && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`absolute bottom-0 inset-x-0 z-40 px-3 sm:px-4 pb-2.5 sm:pb-3 pt-8 bg-gradient-to-t from-[#070f23]/92 via-[#070f23]/45 to-transparent transition-opacity duration-200 ${
              isPlaying ? "opacity-0 group-hover/player:opacity-100 focus-within:opacity-100" : "opacity-100"
            }`}
          >
            {/* Interactive Progress Scrubber */}
            <div
              onClick={handleSeek}
              className="w-full h-3 flex items-center cursor-pointer group/bar mb-1.5"
            >
              <div className="w-full h-1 group-hover/bar:h-1.5 bg-white/25 rounded-full overflow-hidden transition-all">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] rounded-full"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-white" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>

                <span className="text-[11px] font-mono text-white/85">
                  {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 1. High-Clarity Editorial Hero Video Thumbnail (Clearly explains what is inside the video!)
 */
export function HeroVideoPoster({
  brand,
  isReady = false,
}: {
  brand: string;
  isReady?: boolean;
}) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full h-full relative bg-[#071128] text-white overflow-hidden select-none">
      {/* Subtle Cobalt-Navy Editorial Studio Backdrop */}
      <img
        src="/images/tidemark-sky.jpg"
        alt="StartupRoad AI Demo Thumbnail"
        className="absolute inset-0 w-full h-full object-cover object-bottom opacity-35 scale-[1.03] group-hover:scale-106 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060f26]/95 via-[#0a1c46]/88 to-[#0b4ecc]/65" />
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Main Split Editorial Thumbnail Layout */}
      <div className="relative z-10 w-full h-full p-4 sm:p-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* LEFT SIDE: Crystal-Clear Video Promise + Instant Play CTA */}
        <div className="flex-1 text-left max-w-[440px]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/12 border border-white/25 backdrop-blur-md text-[10px] sm:text-[11px] font-medium text-white mb-2.5 sm:mb-4">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isReady ? "bg-[#22c55e]" : "bg-[#60a5fa] animate-pulse"
              }`}
            />
            <span>{isReady ? "Ready · Instant Play" : "System Walkthrough"}</span>
          </div>

          <h3 className="text-[17px] min-[400px]:text-[20px] sm:text-[28px] lg:text-[32px] font-semibold tracking-[-0.03em] leading-[1.12] text-white mb-1.5 sm:mb-2.5">
            How 5 Branded Pages
            <br />
            <span className="text-[#7db6ff]">Bring Daily Leads.</span>
          </h3>

          <p className="sm:hidden text-[10px] text-white/75 mb-2 leading-snug">
            5 Pages · 500+ Branded Reels · Bio Leads
          </p>
          <p className="hidden sm:block text-[13px] text-white/80 leading-relaxed mb-5 max-w-sm">
            Watch the real workflow: 5 branded IDs, Reel Brand Template, Pinned Comment Promo &amp; Bio-Link Sales.
          </p>

          {/* High-Contrast Play Pill Button */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 mt-0.5 sm:mt-0">
            <div className="relative flex items-center justify-center">
              <motion.span
                animate={{ scale: [1, 1.38, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
                className="absolute w-10 h-10 sm:w-14 sm:h-14 rounded-full border-2 border-white/60"
              />
              <div className="w-9 h-9 sm:w-13 sm:h-13 rounded-full bg-white text-[#0b4ecc] flex items-center justify-center shadow-[0_12px_32px_rgba(36,99,235,0.55)] group-hover:scale-110 transition-transform duration-300 relative z-10">
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-[#0b4ecc] ml-0.5" />
              </div>
            </div>
            <div>
              <span className="block text-[11.5px] sm:text-[13.5px] font-semibold text-white leading-tight">
                Play Demo Now
              </span>
              <span className="block text-[9.5px] sm:text-[11px] text-[#a9cbff]">
                Plays right here · No redirect
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Crisp Mini Visual Preview of What's Inside the Video (Reel + 5 IDs + Bio Link) */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mini Live Reel Card (visible on mobile & desktop for instant visual clarity) */}
          <div className="w-[78px] min-[400px]:w-[88px] sm:w-[126px] lg:w-[144px] aspect-[9/14.5] rounded-[14px] sm:rounded-[18px] border-2 border-white/30 bg-[#0a1630] overflow-hidden shadow-[0_20px_40px_-14px_rgba(0,0,0,0.6)] flex flex-col justify-between relative group-hover:-translate-y-1 transition-transform duration-500">
            <div className="relative z-10 tm-cobalt-gradient px-1.5 sm:px-2 py-1 sm:py-1.5 flex items-center gap-1 sm:gap-1.5">
              <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white text-[#2463eb] text-[6.5px] sm:text-[7px] font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <span className="text-[7px] sm:text-[8px] font-semibold text-white truncate">
                @{brand}.official
              </span>
            </div>
            <img
              src="/images/real-reel-founder.jpg"
              alt="Reel Preview"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/90 via-transparent to-[#0b4ecc]/20" />
            <div className="relative z-10 mt-auto p-1.5 sm:p-2 text-center">
              <span className="inline-block text-[6.5px] sm:text-[7.5px] font-semibold bg-[#16a34a] text-white px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap">
                Tap Bio Link →
              </span>
            </div>
          </div>

          {/* 3 Floating Clarity Feature Chips */}
          <div className="hidden md:flex flex-col gap-2 w-[150px]">
            <div className="rounded-xl bg-white/12 border border-white/20 backdrop-blur-md px-3 py-2 text-left">
              <span className="text-[9px] font-mono text-[#93c5fd] block">01 · SETUP</span>
              <span className="text-[11px] font-semibold text-white">5 Branded Pages</span>
            </div>
            <div className="rounded-xl bg-white/12 border border-white/20 backdrop-blur-md px-3 py-2 text-left">
              <span className="text-[9px] font-mono text-[#93c5fd] block">02 · TRAFFIC</span>
              <span className="text-[11px] font-semibold text-white">500+ Reels / mo</span>
            </div>
            <div className="rounded-xl bg-[#16a34a]/25 border border-[#86efac]/40 backdrop-blur-md px-3 py-2 text-left">
              <span className="text-[9px] font-mono text-[#a0fab8] block">03 · SALES</span>
              <span className="text-[11px] font-semibold text-white">Comments + Bio Link</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 01: Clean 5 Branded Accounts → 1 Shared Bio Link
 */
function StageFivePages({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full max-w-[375px] mx-auto flex flex-col items-center">
      <div className="w-full bg-white rounded-[18px] border border-[#e7ebf2] shadow-[0_18px_40px_-22px_rgba(10,22,48,0.2)] overflow-hidden">
        <div className="px-3.5 py-2 border-b border-[#f1f5f9] flex items-center justify-between bg-[#f8faff]">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#2463eb]" />
            <span className="text-[11px] font-semibold text-[#0a1630]">
              5 Accounts In Your Name
            </span>
          </div>
          <span className="text-[9px] font-mono font-semibold text-[#2463eb] bg-[#eaf1ff] px-2 py-0.5 rounded-full">
            100% Owned
          </span>
        </div>

        <div className="divide-y divide-[#f3f5f8]">
          {FIVE_PAGES.map((page, idx) => (
            <div
              key={page.number}
              className="px-3.5 py-1.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={REAL_POST_PHOTOS[idx % REAL_POST_PHOTOS.length].img}
                  alt={page.role}
                  className="w-6 h-6 rounded-full object-cover border border-[#dce7ff] flex-shrink-0"
                />
                <div className="flex items-center gap-1 min-w-0">
                  <span className="text-[11.5px] font-semibold text-[#0a1630] truncate">
                    @{brand}
                    {page.suffix}
                  </span>
                  <BadgeCheck className="w-3 h-3 text-[#2463eb] flex-shrink-0" />
                </div>
              </div>
              <span className="text-[9.5px] text-[#55607a] font-medium whitespace-nowrap flex-shrink-0">
                {page.monthlyVolume}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center my-1.5 text-[#2463eb]">
        <div className="w-5 h-5 rounded-full bg-white border border-[#bfd4ff] flex items-center justify-center shadow-2xs">
          <ArrowDown className="w-3 h-3" />
        </div>
      </div>

      <div className="w-full bg-[#0a1630] text-white rounded-[16px] px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-[0_14px_30px_-16px_rgba(10,22,48,0.45)]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-full bg-[#16a34a] flex items-center justify-center flex-shrink-0">
            <Link2 className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="text-left min-w-0">
            <span className="text-[9px] font-mono text-[#a0fab8] block leading-none mb-0.5">
              YOUR BIO LINK ON ALL 5 IDs
            </span>
            <span className="text-[12px] font-semibold text-white truncate block leading-tight">
              wa.me/{brand}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0 leading-tight">
          <span className="text-[11px] font-semibold text-white block">500+ Reels</span>
          <span className="text-[9.5px] text-[#a9cbff] block">+ 45 Brand Posts</span>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 02: Compact 9:16 Branded Reel + Precision Callouts
 */
function StageBrandedReel({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full flex items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="hidden xl:flex items-center gap-2 absolute -left-40 top-5 z-20">
          <div className="bg-white border border-[#dce7ff] rounded-xl px-2.5 py-1.5 shadow-sm text-left">
            <span className="text-[9px] font-mono font-bold text-[#2463eb] block">TOP FRAME</span>
            <span className="text-[10.5px] font-semibold text-[#0a1630]">Brand Header</span>
          </div>
          <div className="w-4 h-[1.5px] bg-[#2463eb]/50" />
        </div>

        <div className="hidden xl:flex items-center gap-2 absolute -right-40 bottom-5 z-20">
          <div className="w-4 h-[1.5px] bg-[#16a34a]/50" />
          <div className="bg-white border border-[#bbf7d0] rounded-xl px-2.5 py-1.5 shadow-sm text-left">
            <span className="text-[9px] font-mono font-bold text-[#16a34a] block">BOTTOM CTA</span>
            <span className="text-[10.5px] font-semibold text-[#0a1630]">Bio Link CTA</span>
          </div>
        </div>

        <div className="w-[196px] sm:w-[208px] aspect-[9/14] bg-[#0a1630] rounded-[24px] border-[3px] border-white shadow-[0_22px_45px_-20px_rgba(10,22,48,0.38)] overflow-hidden flex flex-col justify-between relative">
          <div className="relative z-10 tm-cobalt-gradient px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-5 h-5 rounded-full bg-white text-[#2463eb] text-[8.5px] font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <div className="min-w-0 text-left">
                <div className="text-[9.5px] font-semibold text-white truncate">
                  @{brand}.official
                </div>
                <div className="text-[7px] text-white/90 font-mono leading-none">
                  BRAND TEMPLATE
                </div>
              </div>
            </div>
            <span className="text-[8.5px] font-semibold bg-white/22 text-white px-2 py-0.5 rounded-full">
              Follow
            </span>
          </div>

          <div className="relative z-10 h-[2px] w-full bg-white/20 overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "0%"] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "linear" }}
              className="h-full w-full bg-white"
            />
          </div>

          <div className="relative flex-1 flex flex-col items-center justify-end pb-3.5 px-2.5 text-center overflow-hidden">
            <img
              src="/images/real-reel-founder.jpg"
              alt="Branded Instagram Reel Frame"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/85 via-[#0a1630]/15 to-transparent" />

            <div className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0a1630]/65 border border-white/25 text-[8.5px] font-medium text-white backdrop-blur-sm">
              <Sparkles className="w-2.5 h-2.5 text-[#a9cbff]" />
              <span>124K Views</span>
            </div>

            <div className="relative z-10 pr-6 w-full">
              <div className="bg-[#0a1630]/82 backdrop-blur-sm border border-white/20 rounded-xl px-2 py-1.5">
                <p className="text-[9.5px] font-semibold text-white leading-snug">
                  3 Mistakes Costing You Daily Buyers
                </p>
              </div>
            </div>

            <div className="absolute right-2 bottom-3 z-10 flex flex-col items-center gap-2 text-white drop-shadow">
              <div className="flex flex-col items-center">
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span className="text-[7.5px]">18K</span>
              </div>
              <div className="flex flex-col items-center">
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="text-[7.5px]">412</span>
              </div>
              <div className="flex flex-col items-center">
                <Send className="w-3.5 h-3.5" />
                <span className="text-[7.5px]">3.2K</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 bg-[#16a34a] px-3 py-2 flex items-center justify-between text-white overflow-hidden">
            <div className="animate-sheen absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />
            <span className="relative z-10 text-[9.5px] font-semibold">Tap Bio Link to Order</span>
            <span className="relative z-10 text-[9px] font-mono bg-white/20 px-1.5 py-0.5 rounded">
              →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 03: Compact Comments Brand Promotion Drawer
 */
function StageCommentPromo({ brand }: { brand: string }) {
  const initials = getBrandInitials(brand);

  return (
    <div className="w-full max-w-[305px] mx-auto bg-white rounded-[20px] border border-[#e7ebf2] shadow-[0_20px_45px_-22px_rgba(10,22,48,0.22)] overflow-hidden">
      <div className="relative h-10 overflow-hidden flex items-center justify-between px-3.5 text-white text-[10px]">
        <img
          src="/images/real-comment-bg.jpg"
          alt="Reel preview"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0a1630]/68 backdrop-blur-[1px]" />
        <span className="relative z-10 font-mono font-semibold">REEL COMMENTS</span>
        <span className="relative z-10 text-[9.5px] bg-white/20 px-2 py-0.5 rounded-full">
          412
        </span>
      </div>

      <div className="p-3 space-y-2.5 text-left">
        <div className="rounded-xl bg-[#eaf1ff]/80 border border-[#bfd4ff] p-2.5">
          <div className="flex items-center justify-between gap-1 mb-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-4.5 h-4.5 rounded-full tm-cobalt-gradient text-white text-[7.5px] font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <span className="text-[10.5px] font-semibold text-[#0a1630] truncate">
                @{brand}.official
              </span>
              <BadgeCheck className="w-3 h-3 text-[#2463eb] flex-shrink-0" />
            </div>
            <span className="inline-flex items-center gap-0.5 text-[8px] font-mono font-bold text-[#2463eb] bg-white px-1.5 py-0.5 rounded-full border border-[#cfe2ff]">
              <Pin className="w-2 h-2" />
              PINNED
            </span>
          </div>
          <p className="text-[10.5px] text-[#0a1630] leading-snug">
            Want pricing or offers? Tap our Bio Link for instant WhatsApp order →
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <img
              src="/images/real-avatar-1.jpg"
              alt="rahul_k"
              className="w-5 h-5 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0"
            />
            <span className="text-[10.5px] font-semibold text-[#0a1630]">rahul_k</span>
            <span className="text-[10.5px] text-[#55607a]">Price please?</span>
          </div>
          <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
            <div className="w-4 h-4 rounded-full tm-cobalt-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {initials}
            </div>
            <div className="text-[10px] leading-snug">
              <span className="font-semibold text-[#0a1630] mr-1">@{brand}.official</span>
              <span className="text-[#15803d] font-medium">
                Tap Bio Link for instant WhatsApp catalog!
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[#f3f5f8]">
          <div className="flex items-center gap-2">
            <img
              src="/images/real-avatar-2.jpg"
              alt="priya.m"
              className="w-5 h-5 rounded-full object-cover border border-[#e7ebf2] flex-shrink-0"
            />
            <span className="text-[10.5px] font-semibold text-[#0a1630]">priya.m</span>
            <span className="text-[10.5px] text-[#55607a]">Link send karo!</span>
          </div>
          <div className="ml-6 pl-2.5 border-l-2 border-[#86efac] flex items-start gap-1.5">
            <div className="w-4 h-4 rounded-full tm-cobalt-gradient text-white text-[7px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {initials}
            </div>
            <div className="text-[10px] leading-snug">
              <span className="font-semibold text-[#0a1630] mr-1">@{brand}.official</span>
              <span className="text-[#55607a]">Link is right in our Bio →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * STAGE VIEW 04: Compact Sales Profile (Bio Link + Highlights + Brand Posts Grid)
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
    <div className="w-full max-w-[280px] mx-auto bg-white rounded-[20px] border border-[#e7ebf2] shadow-[0_20px_45px_-22px_rgba(10,22,48,0.22)] overflow-hidden">
      <div className="px-3.5 py-2 flex items-center justify-between border-b border-[#f3f5f8]">
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-semibold text-[#0a1630]">@{brand}.official</span>
          <BadgeCheck className="w-3.5 h-3.5 text-[#2463eb]" />
        </div>
        <span className="text-[8.5px] font-mono text-[#15803d] bg-[#e8f7ee] px-2 py-0.5 rounded-full font-semibold">
          SALES PROFILE
        </span>
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#0a1630] to-[#2463eb] text-white font-bold text-[10.5px] flex items-center justify-center flex-shrink-0">
            {initials}
          </div>
          <div className="flex-1 grid grid-cols-3 text-center">
            <div>
              <div className="text-[11px] font-semibold text-[#0a1630]">9</div>
              <div className="text-[8.5px] text-[#55607a]">Posts</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#0a1630]">42K</div>
              <div className="text-[8.5px] text-[#55607a]">Followers</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[#0a1630]">100+</div>
              <div className="text-[8.5px] text-[#55607a]">Reels</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1.5 bg-[#e8f7ee] border border-[#bbf7d0] rounded-xl px-2.5 py-1.5 mb-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Link2 className="w-3 h-3 text-[#16a34a] flex-shrink-0" />
            <span className="text-[10.5px] font-semibold text-[#15803d] truncate">
              wa.me/{brand}
            </span>
          </div>
          <span className="text-[8px] font-mono font-bold uppercase text-[#16a34a] bg-white px-1.5 py-0.5 rounded border border-[#dcfce7]">
            Bio Link
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 mb-2">
          {highlights.map(({ label, Icon }) => (
            <div key={label} className="flex flex-col items-center gap-0.5">
              <div className="w-7.5 h-7.5 rounded-full border border-[#2463eb]/35 bg-[#eaf1ff]/60 flex items-center justify-center text-[#2463eb]">
                <Icon className="w-3 h-3" />
              </div>
              <span className="text-[8px] font-medium text-[#55607a]">{label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 border-t border-[#f3f5f8] mb-1.5">
          <div className="py-1 flex items-center justify-center border-b-2 border-[#0a1630] text-[#0a1630]">
            <LayoutGrid className="w-3 h-3" />
          </div>
          <div className="py-1 flex items-center justify-center text-[#98a2b8]">
            <Film className="w-3 h-3" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1">
          {REAL_POST_PHOTOS.map((p, idx) => (
            <div
              key={idx}
              className="relative aspect-[5/4] rounded-[6px] overflow-hidden bg-[#f3f5f8]"
            >
              <img src={p.img} alt={p.badge} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1630]/80 via-transparent to-transparent" />
              <span className="absolute bottom-1 left-1 right-1 text-[6px] font-bold tracking-tight text-white truncate">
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
    outcome: "100% Owned By You",
    title: "5 pages built in your name",
    line: "All 5 IDs carry your brand name & shared Bio Link.",
  },
  {
    num: "02",
    tab: "Brand Reel",
    outcome: "Viral Traffic Engine",
    title: "Brand template on every Reel",
    line: "500+ reels/mo with your top logo & bottom Bio CTA.",
  },
  {
    num: "03",
    tab: "Comments",
    outcome: "Zero Missed Leads",
    title: "Brand promo in every comment",
    line: "Pinned offer & instant replies answer every 'Price?'.",
  },
  {
    num: "04",
    tab: "Posts & Bio",
    outcome: "Direct WhatsApp Sales",
    title: "Brand posts & link close sales",
    line: "Clean brand grid, Highlights & Bio Link convert buyers.",
  },
] as const;

/**
 * COMPACT, AUTO-ADVANCING (PAUSE ON INTERACTION) 4-STEP INTERACTIVE SYSTEM SHOWCASE
 */
export function InteractiveSystemShowcase({ brand }: { brand: string }) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % SYSTEM_STEPS.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSelect = (idx: number) => {
    setActiveStep(idx);
    setIsPaused(true);
  };

  const goPrev = () => handleSelect(activeStep === 0 ? 3 : activeStep - 1);
  const goNext = () => handleSelect(activeStep === 3 ? 0 : activeStep + 1);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-white border border-[#e7ebf2] rounded-[24px] sm:rounded-[28px] shadow-[0_18px_45px_-28px_rgba(10,22,48,0.16)] overflow-hidden"
    >
      {/* MOBILE COMPACT 4-STEP PILL BAR (< lg) */}
      <div className="lg:hidden p-2.5 bg-[#f6f8fb] border-b border-[#e7ebf2]">
        <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-white border border-[#e7ebf2]">
          {SYSTEM_STEPS.map((s, idx) => {
            const active = activeStep === idx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`relative py-1.5 px-1 rounded-xl text-center transition-colors cursor-pointer ${active ? "text-white" : "text-[#55607a]"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="showcaseMobilePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl tm-cobalt-gradient shadow-[0_4px_12px_-4px_rgba(36,99,235,0.5)]"
                  />
                )}
                <span className="relative z-10 block text-[11px] font-semibold leading-tight">
                  {s.tab}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* COMPACT 2-COLUMN SPLIT STAGE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN (Desktop: Compact Timeline 4-Step Selector with Live Progress Bar) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-4 sm:p-5 border-r border-[#e7ebf2] bg-white">
          <div className="space-y-1.5">
            {SYSTEM_STEPS.map((step, idx) => {
              const active = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`relative overflow-hidden w-full text-left rounded-[15px] px-3.5 py-2.5 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#f4f8ff] border-[#2463eb]/45 shadow-[0_8px_20px_-16px_rgba(36,99,235,0.35)]"
                      : "bg-white border-transparent hover:bg-[#f8faff] hover:border-[#e7ebf2]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10.5px] font-bold flex-shrink-0 mt-0.5 transition-colors ${active
                        ? "tm-cobalt-gradient text-white"
                        : "bg-[#f3f5f8] text-[#55607a]"
                        }`}
                    >
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[13.5px] font-semibold text-[#0a1630] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-[11.5px] text-[#55607a] leading-snug mt-0.5">
                        {step.line}
                      </p>
                    </div>
                  </div>

                  {/* Subtle live progress bar when auto-playing */}
                  {active && !isPaused && (
                    <motion.div
                      key={`prog-${activeStep}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_CYCLE_MS / 1000, ease: "linear" }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2463eb] origin-left"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[#f1f5f9]">
            <span className="text-[11px] font-mono text-[#55607a]">
              Step 0{activeStep + 1} / 04 · {isPaused ? "Interactive" : "Auto-preview"}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous step"
                className="w-7 h-7 rounded-full border border-[#e7ebf2] hover:border-[#2463eb] text-[#0a1630] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next step"
                className="w-7 h-7 rounded-full border border-[#e7ebf2] hover:border-[#2463eb] text-[#0a1630] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: COMPACT, RAZOR-SHARP VISUAL STAGE */}
        <div className="lg:col-span-7 relative px-4 py-4 sm:px-6 sm:py-5 flex flex-col items-center justify-center min-h-[325px] sm:min-h-[355px] bg-gradient-to-br from-[#eaf1ff]/80 via-[#f6f9ff] to-[#ffffff] overflow-hidden">
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#2463eb]/[0.08] blur-3xl pointer-events-none" />

          {/* Outcome Clarity Badge (Desktop top-right) */}
          <span className="hidden sm:inline-flex items-center gap-1.5 absolute top-3.5 right-4 z-20 px-2.5 py-1 rounded-full bg-white/90 border border-[#dce7ff] text-[10px] font-mono font-semibold text-[#2463eb] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a]" />
            <span>{SYSTEM_STEPS[activeStep].outcome}</span>
          </span>

          {/* Mobile 1-Line Caption */}
          <div className="lg:hidden text-center mb-3 max-w-xs">
            <h3 className="text-[14.5px] font-semibold text-[#0a1630]">
              {SYSTEM_STEPS[activeStep].title}
            </h3>
            <p className="text-[11.5px] text-[#55607a] mt-0.5">
              {SYSTEM_STEPS[activeStep].line}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full flex items-center justify-center"
            >
              {activeStep === 0 && <StageFivePages brand={brand} />}
              {activeStep === 1 && <StageBrandedReel brand={brand} />}
              {activeStep === 2 && <StageCommentPromo brand={brand} />}
              {activeStep === 3 && <StagePostsProfile brand={brand} />}
            </motion.div>
          </AnimatePresence>

          {/* Compact Mobile Prev/Next Row */}
          <div className="lg:hidden flex items-center justify-between w-full max-w-[285px] mt-3.5 pt-2.5 border-t border-[#dce7ff]/70">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#55607a] cursor-pointer"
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
                  onClick={() => handleSelect(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeStep === i ? "w-5 bg-[#2463eb]" : "w-1.5 bg-[#bfd4ff]"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2463eb] cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* SINGLE COMPACT BOTTOM SUMMARY STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#e7ebf2] border-t border-[#e7ebf2] bg-[#fafcff]">
        {FIVE_ID_COMBINED_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`py-2.5 px-3 text-center flex items-center justify-center gap-1.5 ${idx >= 2 ? "border-t lg:border-t-0 border-[#e7ebf2]" : ""
              }`}
          >
            <span className="text-[13.5px] sm:text-[14.5px] font-semibold tracking-[-0.02em] text-[#0a1630]">
              {stat.value}
            </span>
            <span className="text-[11px] text-[#55607a] font-medium truncate">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
