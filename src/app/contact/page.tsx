"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MessageSquare, Plus, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  AppearBox,
  StaggerHeading,
  SectionTag,
  LuneraButton,
} from "@/components/ui/MotionPrimitives";
import { CONTACT_FAQS } from "@/data/lunera-data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-16 sm:py-24">
          <div className="lunera-container max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <AppearBox>
                <SectionTag>Contact</SectionTag>
              </AppearBox>
              <StaggerHeading
                text="Book your 5-domain blueprint."
                as="h1"
                className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-black mt-4 mb-4"
              />
              <p className="text-base text-[#605f5f]">
                Got a question about automating 500+ reels/month? We&apos;ll reply on WhatsApp or email within 2 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <AppearBox className="lg:col-span-7 bg-[#fafafa] border border-[#e6e6e6] rounded-[24px] p-6 sm:p-8">
                {!submitted ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#605f5f] mb-1.5">Founder / Brand Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Vikram Sharma"
                        className="w-full bg-white border border-[#e6e6e6] rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#4686fe] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#605f5f] mb-1.5">WhatsApp / Email</label>
                      <input
                        type="text"
                        required
                        placeholder="+91 98765 43210 or founder@company.com"
                        className="w-full bg-white border border-[#e6e6e6] rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#4686fe] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#605f5f] mb-1.5">Plan Interest</label>
                      <select
                        required
                        defaultValue=""
                        className="w-full bg-white border border-[#e6e6e6] rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#4686fe] transition-colors"
                      >
                        <option value="" disabled>
                          Select…
                        </option>
                        <option value="5-Domain Army">5-Domain Army (₹25,000/mo)</option>
                        <option value="Starter Network">Starter Network (₹15,000/mo)</option>
                        <option value="Enterprise Scale">Enterprise Scale (₹45,000/mo)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#605f5f] mb-1.5">Your Niche & Target Link</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your business, product posters, and target WhatsApp funnel..."
                        className="w-full bg-white border border-[#e6e6e6] rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#4686fe] transition-colors"
                      />
                    </div>
                    <LuneraButton type="submit" variant="primary" className="w-full py-3.5">
                      Request 5-Domain Audit
                    </LuneraButton>
                  </form>
                ) : (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#16a34a] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-black mb-2">Audit Request Received</h3>
                    <p className="text-sm text-[#605f5f] mb-6">
                      Our automation engineers will prepare your 5-domain blueprint and contact you within 2 hours.
                    </p>
                    <LuneraButton variant="outline" onClick={() => setSubmitted(false)}>
                      Submit another inquiry
                    </LuneraButton>
                  </div>
                )}
              </AppearBox>

              <div className="lg:col-span-5 space-y-4">
                <AppearBox delay={0.1} className="lunera-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#659bff]/15 text-[#4686fe] flex items-center justify-center mb-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h5 className="text-base font-semibold text-black mb-1">Email us</h5>
                  <p className="text-xs text-[#605f5f] mb-3">
                    Direct onboarding inquiries & brand kit submissions.
                  </p>
                  <a href="mailto:hello@startuproad.ai" className="text-sm font-medium text-[#4686fe] hover:underline">
                    hello@startuproad.ai
                  </a>
                </AppearBox>

                <AppearBox delay={0.15} className="lunera-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#659bff]/15 text-[#4686fe] flex items-center justify-center mb-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h5 className="text-base font-semibold text-black mb-1">WhatsApp Strategy Desk</h5>
                  <p className="text-xs text-[#605f5f] mb-3">
                    Available Mon–Sat, 10am–8pm IST for live system demos.
                  </p>
                  <span className="text-sm font-medium text-[#4686fe]">+91 98765 43210</span>
                </AppearBox>

                <AppearBox delay={0.2} className="lunera-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#659bff]/15 text-[#4686fe] flex items-center justify-center mb-4">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <h5 className="text-base font-semibold text-black mb-1">Live Channel Showcase</h5>
                  <p className="text-xs text-[#605f5f] mb-3">
                    Inspect our 7 live production accounts (@startup_road, @trading_road_, @gudtree_).
                  </p>
                  <a href="/#integration" className="text-sm font-medium text-[#4686fe] hover:underline">
                    View 5-Domain Showcase
                  </a>
                </AppearBox>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#fafafa] border-t border-[#eeeeee]">
          <div className="lunera-container max-w-4xl">
            <div className="text-center mb-12">
              <SectionTag>FAQ</SectionTag>
              <StaggerHeading
                text="Your questions, quick answers."
                as="h2"
                className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-black mt-4 mb-3"
              />
              <p className="text-sm text-[#605f5f]">
                Can&apos;t find what you&apos;re looking for? Reach out through the form above.
              </p>
            </div>

            <div className="space-y-3">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="bg-white border border-[#e6e6e6] rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-medium text-black">{faq.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-7 h-7 rounded-full bg-[#fafafa] border border-[#e6e6e6] flex items-center justify-center flex-shrink-0"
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
                          <div className="px-5 pb-5 text-sm text-[#605f5f] border-t border-[#f4f4f4] pt-4">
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
