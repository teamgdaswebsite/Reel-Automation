import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      items: [
        "Brand & Onboarding Details: When you request a 5-page blueprint, we collect your brand name, business niche, WhatsApp contact number, and target Bio Link.",
        "Performance Analytics: We track reach, pinned comment engagement, and Bio Link clicks across your 5 branded pages to optimize weekly growth.",
      ],
    },
    {
      title: "2. How We Use Your Information",
      items: [
        "To perform deep niche & competitor research tailored to your buyers.",
        "To set up and manage your 5 branded Instagram pages, pure brand graphic Posts, Highlights, Reel Templates, and comment promos.",
        "To run pre-post quality/safety checks and post-live performance monitoring.",
      ],
    },
    {
      title: "3. Account Ownership & Confidentiality",
      items: [
        "We never share your brand assets, customer lists, or credentials with third parties.",
        "You retain 100% permanent ownership of all 5 Instagram accounts created in your brand name.",
      ],
    },
    {
      title: "4. Contact Information",
      items: ["For privacy or onboarding questions, email hello@startuproad.ai."],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0a1630] flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="lunera-container max-w-3xl">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
            Legal
          </span>
          <h1 className="text-[28px] sm:text-[38px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-2 mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#6b7690] pb-6 border-b border-[#e7ebf2] mb-8">
            StartupRoad AI · Last Updated: Nov 2026
          </p>

          <div className="space-y-7">
            {sections.map((s) => (
              <section key={s.title}>
                <h3 className="text-lg font-semibold text-[#0a1630] mb-2">{s.title}</h3>
                <ul className="space-y-2 text-sm text-[#55607a] leading-relaxed">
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
