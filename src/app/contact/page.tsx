"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MessageSquare, Plus, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppearBox, LuneraButton } from "@/components/ui/MotionPrimitives";
import { CONTACT_FAQS, LUNERA_ASSETS } from "@/data/lunera-data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [plan, setPlan] = useState("5-Page Growth Army (₹45,000/mo)");

  return (
    <div className="min-h-screen bg-white text-[#0a1630] flex flex-col">
      <Navbar overSky />

      <main className="flex-1">
        {/* Tidemark Cobalt Sky Mini Hero Header */}
        <section className="relative pt-24 sm:pt-28 pb-12 overflow-hidden bg-[#0b4ecc] text-white">
          <img
            src="/images/tidemark-sky.jpg"
            alt="Cobalt sky clouds"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
          />
          <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />
          <div className="lunera-container relative z-10 text-center max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm text-[11px] font-mono uppercase tracking-wider text-white mb-3">
              Free Strategy Demo
            </span>
            <h1 className="text-[26px] sm:text-[38px] font-semibold tracking-[-0.035em] leading-[1.12] mb-3">
              Book your 5-page brand blueprint.
            </h1>
            <p className="text-[13.5px] sm:text-[15px] text-white/85">
              Share your brand name &amp; niche—we reply on WhatsApp within 2 hours with a custom plan.
            </p>
          </div>
        </section>

        {/* Contact Form + Strategy Desk Cards */}
        <section className="py-12 sm:py-16 tm-section-white">
          <div className="lunera-container max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <AppearBox className="lg:col-span-7 tm-card p-6 sm:p-8">
                {!submitted ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#55607a] mb-1.5">
                        Founder / Brand Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Apex Loans"
                        className="w-full bg-white border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm text-[#0a1630] focus:outline-none focus:border-[#2463eb]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#55607a] mb-1.5">
                        WhatsApp Number or Email
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="+91 98765 43210 or founder@company.com"
                        className="w-full bg-white border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm text-[#0a1630] focus:outline-none focus:border-[#2463eb]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#55607a] mb-1.5">
                        Plan Interest
                      </label>
                      <select
                        required
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="w-full bg-white border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm text-[#0a1630] focus:outline-none focus:border-[#2463eb]"
                      >
                        <option value="Starter Network (₹30,000/mo)">
                          Starter Network (₹30,000/mo · 3 Branded Pages)
                        </option>
                        <option value="5-Page Growth Army (₹45,000/mo)">
                          5-Page Growth Army (₹45,000/mo · 5 Branded Pages)
                        </option>
                        <option value="Enterprise Scale (₹75,000/mo)">
                          Enterprise Scale (₹75,000/mo · 10+ Branded Pages)
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#55607a] mb-1.5">
                        Your Niche &amp; Target Bio Link
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your business, offers, and WhatsApp/website link..."
                        className="w-full bg-white border border-[#e7ebf2] rounded-xl px-4 py-2.5 text-sm text-[#0a1630] focus:outline-none focus:border-[#2463eb]"
                      />
                    </div>
                    <LuneraButton type="submit" variant="blue" className="w-full py-3">
                      Request Free 5-Page Blueprint
                    </LuneraButton>
                  </form>
                ) : (
                  <div className="py-10 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#e8f7ee] text-[#16a34a] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#0a1630] mb-2">
                      Blueprint Request Received
                    </h3>
                    <p className="text-sm text-[#55607a] mb-6">
                      Our research team will prepare your custom <strong>{plan}</strong> plan and message you within 2 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <LuneraButton
                        variant="blue"
                        href={`https://wa.me/${LUNERA_ASSETS.whatsappNumber}?text=${encodeURIComponent(
                          `Hi StartupRoad AI! I just requested a blueprint for ${plan}.`
                        )}`}
                      >
                        Message on WhatsApp
                      </LuneraButton>
                      <LuneraButton variant="outline" onClick={() => setSubmitted(false)}>
                        Submit Another
                      </LuneraButton>
                    </div>
                  </div>
                )}
              </AppearBox>

              <div className="lg:col-span-5 space-y-4">
                <AppearBox delay={0.08} className="tm-card p-5">
                  <div className="w-9 h-9 rounded-xl bg-[#eaf1ff] text-[#2463eb] flex items-center justify-center mb-3">
                    <Mail className="w-4 h-4" />
                  </div>
                  <h5 className="text-sm font-semibold text-[#0a1630] mb-1">Email Desk</h5>
                  <p className="text-xs text-[#55607a] mb-2.5">
                    Direct onboarding inquiries &amp; brand kit submissions.
                  </p>
                  <a
                    href="mailto:hello@startuproad.ai"
                    className="text-xs font-semibold text-[#2463eb] hover:underline"
                  >
                    hello@startuproad.ai
                  </a>
                </AppearBox>

                <AppearBox delay={0.14} className="tm-card p-5">
                  <div className="w-9 h-9 rounded-xl bg-[#e8f7ee] text-[#16a34a] flex items-center justify-center mb-3">
                    <Phone className="w-4 h-4" />
                  </div>
                  <h5 className="text-sm font-semibold text-[#0a1630] mb-1">
                    WhatsApp Strategy Desk
                  </h5>
                  <p className="text-xs text-[#55607a] mb-2.5">
                    Mon–Sat, 10am–8pm IST for live system walkthroughs.
                  </p>
                  <a
                    href={`https://wa.me/${LUNERA_ASSETS.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#15803d] hover:underline"
                  >
                    +91 98765 43210 →
                  </a>
                </AppearBox>

                <AppearBox delay={0.2} className="tm-card p-5">
                  <div className="w-9 h-9 rounded-xl bg-[#eaf1ff] text-[#2463eb] flex items-center justify-center mb-3">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <h5 className="text-sm font-semibold text-[#0a1630] mb-1">
                    Interactive 5-Page Preview
                  </h5>
                  <p className="text-xs text-[#55607a] mb-2.5">
                    Type your brand name to preview your 5 IDs, reel template &amp; comments live.
                  </p>
                  <a
                    href="/#visual-proof"
                    className="text-xs font-semibold text-[#2463eb] hover:underline"
                  >
                    Open Live Preview →
                  </a>
                </AppearBox>
              </div>
            </div>
          </div>
        </section>

        {/* Contact FAQs */}
        <section className="py-16 tm-section-ice border-t border-[#e7ebf2]">
          <div className="lunera-container max-w-3xl">
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2463eb]">
                FAQ
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#0a1630] mt-1.5">
                Quick onboarding answers.
              </h2>
            </div>

            <div className="space-y-2.5">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-[#e7ebf2] rounded-[18px] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-3.5 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="text-[13.5px] font-medium text-[#0a1630]">{faq.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-[#55607a] flex-shrink-0"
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
                          <div className="px-5 pb-4 text-[13px] text-[#55607a] border-t border-[#f3f5f8] pt-3">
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
        </section>
      </main>

      <Footer />
    </div>
  );
}
