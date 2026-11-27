/**
 * Lunera Pro Design System Tokens
 * Extracted directly from https://lunera.framer.ai/
 */

export const luneraColors = {
  neutral: {
    white: "#ffffff",
    surface: "#fafafa",
    surfaceAlt: "#f4f4f4",
    surfaceMuted: "#eeeeee",
    border: "#e6e6e6",
    borderStrong: "#dadada",
    gray300: "#cccccc",
    gray400: "#bdbdbd",
    gray500: "#aeaeae",
    gray600: "#999999",
    textMuted: "#605f5f",
    textDark: "#1a1a1a",
    black: "#000000",
  },
  brand: {
    electricBlue: "#4686fe",
    skyBlue: "#659bff",
    softBlue: "#c7dbff",
    blueTint10: "rgba(101, 155, 255, 0.10)",
    blueTint15: "rgba(101, 155, 255, 0.15)",
  },
  semantic: {
    starGold: "#fac020",
    positive: "#16a34a",
    positiveBg: "#dcfce7",
  },
} as const;

export const luneraTypography = {
  fontFamily: {
    sans: '"Geist", "Inter Tight", sans-serif',
    mono: '"Geist Mono", monospace',
  },
  scale: {
    display: { size: "64px", lineHeight: "1.06", tracking: "-0.035em", weight: 600 },
    h2: { size: "48px", lineHeight: "1.12", tracking: "-0.03em", weight: 600 },
    h3: { size: "32px", lineHeight: "1.2", tracking: "-0.025em", weight: 600 },
    h4: { size: "22px", lineHeight: "1.3", tracking: "-0.02em", weight: 600 },
    h5: { size: "20px", lineHeight: "1.35", tracking: "-0.02em", weight: 600 },
    h6: { size: "18px", lineHeight: "1.4", tracking: "-0.015em", weight: 600 },
    bodyLg: { size: "18px", lineHeight: "1.55", tracking: "-0.01em", weight: 400 },
    body: { size: "16px", lineHeight: "1.55", tracking: "-0.01em", weight: 400 },
    caption: { size: "14px", lineHeight: "1.4", tracking: "-0.01em", weight: 500 },
  },
  openTypeFeatures: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
} as const;

export const luneraMotion = {
  springAppear: {
    type: "spring" as const,
    duration: 0.8,
    bounce: 0.2,
  },
  springFast: {
    type: "spring" as const,
    duration: 0.45,
    bounce: 0.2,
  },
  springSmooth: {
    type: "spring" as const,
    duration: 0.9,
    bounce: 0,
  },
  viewport: {
    once: true,
    amount: 0.2,
  },
} as const;
