import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionTag } from "@/components/ui/MotionPrimitives";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      items: [
        "Brand & Onboarding Information: When you request a 5-Domain blueprint, we collect your brand name, niche vertical, WhatsApp contact number, and official Meta Page credentials.",
        "Analytics & Performance Data: We log reel impressions, queue buffer health, and UTM click events per domain to report ROI.",
      ],
    },
    {
      title: "2. How We Use Your Information",
      items: [
        "To provision and operate your 5 dedicated Instagram domain accounts safely.",
        "To configure custom brand overlay templates, Gemini AI prompts, and story stickers.",
        "To maintain 5-Layer Meta Iron Shield compliance and circuit-breaker safety.",
      ],
    },
    {
      title: "3. Account Ownership & Confidentiality",
      items: [
        "We never share your proprietary brand kits, customer lists, or API tokens with third parties.",
        "You retain 100% permanent ownership of all 5 Instagram accounts created for your business.",
      ],
    },
    {
      title: "4. Contact Information",
      items: [
        "For privacy or onboarding inquiries, contact hello@startuproad.ai.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="lunera-container max-w-3xl">
          <SectionTag>Legal</SectionTag>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-black mt-4 mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#999999] pb-8 border-b border-[#eeeeee] mb-10">
            StartupRoad AI • Version 1.0 | Last Updated: Nov 2026
          </p>

          <div className="space-y-8">
            {sections.map((s) => (
              <section key={s.title}>
                <h3 className="text-xl font-semibold text-black mb-3">{s.title}</h3>
                <ul className="space-y-2.5 text-sm text-[#605f5f] leading-relaxed">
                  {s.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
