"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, animate } from "framer-motion";
import { luneraMotion } from "@/design-system/tokens";

interface AppearBoxProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  scaleFrom?: number;
}

/**
 * Replicates Lunera's Framer Appear spring physics (scale 0.88->1, opacity, bounce 0.2).
 */
export function AppearBox({
  children,
  className = "",
  delay = 0,
  yOffset = 20,
  scaleFrom = 0.95,
}: AppearBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0.001, y: yOffset, scale: scaleFrom }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={luneraMotion.viewport}
      transition={{
        type: "spring",
        duration: 0.8,
        bounce: 0.2,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

/**
 * Smooth staggered word-by-word text motion for headings.
 */
export function StaggerHeading({
  text,
  as = "h2",
  className = "",
  delay = 0,
}: StaggerHeadingProps) {
  const words = text.split(" ");
  const Tag = motion[as];

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={luneraMotion.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "100%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { type: "spring", duration: 0.7, bounce: 0.15 },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface AnimatedCounterProps {
  from?: number;
  to: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

/**
 * Scroll-triggered numerical counter matching Lunera's Metrics bar (10K+, 99.9%, 50M+).
 */
export function AnimatedCounter({
  from = 0,
  to,
  decimals = 0,
  suffix = "",
  label,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(from.toFixed(decimals));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(from, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
    });
    return () => controls.stop();
  }, [isInView, from, to, decimals]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center px-5 py-2">
      <div className="flex items-baseline text-3xl sm:text-[36px] font-semibold tracking-[-0.03em] text-black">
        <span>{displayValue}</span>
        <span className="text-[#0085ee]">{suffix}</span>
      </div>
      <span className="text-xs sm:text-[13px] text-[#696969] font-medium mt-1">{label}</span>
    </div>
  );
}

export function SectionTag({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-[-0.01em] bg-[#659bff]/10 text-[#4686fe] border border-[#659bff]/20 ${className}`}
    >
      {children}
    </span>
  );
}

interface LuneraButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "blue" | "white";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}

export function LuneraButton({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
}: LuneraButtonProps) {
  const variants = {
    primary:
      "bg-[#102329] text-white hover:bg-[#163038] shadow-[0_2px_6px_rgba(16,35,41,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]",
    outline:
      "bg-white text-[#212121] border border-[#e5e5e5] hover:border-[#cccccc] hover:bg-[#f8f7f7] shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
    blue:
      "bg-gradient-to-br from-[#0085ee] to-[#72bdf7] text-white hover:opacity-95 shadow-[0_6px_22px_rgba(0,133,238,0.34),inset_0_1px_0_rgba(255,255,255,0.35)]",
    white:
      "bg-white text-[#102329] hover:bg-[#f8f7f7] shadow-[0_2px_10px_rgba(0,0,0,0.12)]",
  };

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-[-0.01em] transition-all duration-200 cursor-pointer active:scale-[0.97] hover:scale-[1.02] ${variants[variant]} ${className}`;

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
}
