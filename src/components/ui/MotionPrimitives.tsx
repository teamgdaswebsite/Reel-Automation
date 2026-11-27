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
    <div ref={ref} className="flex flex-col items-center justify-center text-center px-2 sm:px-5 py-1 sm:py-2">
      <div className="flex items-baseline text-[24px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#0a1630]">
        <span>{displayValue}</span>
        <span className="text-[#2463eb]">{suffix}</span>
      </div>
      <span className="text-[10.5px] sm:text-[13px] text-[#55607a] font-medium mt-0.5 sm:mt-1 leading-tight">
        {label}
      </span>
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
      "bg-[#0a1630] text-white hover:bg-[#14254a] shadow-[0_6px_18px_-6px_rgba(10,22,48,0.35)]",
    outline:
      "bg-white text-[#0a1630] border border-[#e7ebf2] hover:border-[#bfd4ff] hover:bg-[#f6f8fb] shadow-[0_1px_2px_rgba(10,22,48,0.04)]",
    blue:
      "bg-gradient-to-r from-[#2463eb] to-[#3b7bff] text-white hover:opacity-95 shadow-[0_10px_24px_-8px_rgba(36,99,235,0.45)]",
    white:
      "bg-white text-[#0a1630] hover:bg-[#f3f7ff] shadow-[0_8px_24px_-8px_rgba(6,20,60,0.28)]",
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
