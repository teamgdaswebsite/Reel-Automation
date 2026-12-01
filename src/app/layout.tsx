import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "StartupRoad AI — 5 Branded Instagram Pages For Daily Leads & Sales",
  description:
    "We build and run 5 branded Instagram pages in your name. 500+ templated reels bring traffic, pinned comment promos guide buyers, and pure brand posts + your bio link close daily sales.",
  openGraph: {
    title: "StartupRoad AI — 5 Branded Instagram Pages For You",
    description:
      "Deep niche research, 5 branded IDs, 500+ templated reels/mo, 45+ pure brand posts, and pinned comment promos — checked before and after every post.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="preconnect" href="https://s.ytimg.com" />
        <link rel="dns-prefetch" href="https://googlevideo.com" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#0a1630]">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
