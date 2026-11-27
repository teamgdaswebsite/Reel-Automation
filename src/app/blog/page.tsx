"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppearBox } from "@/components/ui/MotionPrimitives";
import { BLOG_POSTS } from "@/data/lunera-data";

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-white text-[#0a1630] flex flex-col">
      <Navbar overSky />

      <main className="flex-1">
        {/* Tidemark Cobalt Sky Mini Hero */}
        <section className="relative pt-24 sm:pt-28 pb-12 overflow-hidden bg-[#0b4ecc] text-white">
          <img
            src="/images/tidemark-sky.jpg"
            alt="Cobalt sky clouds"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none"
          />
          <div className="tm-sky-card-overlay absolute inset-0 pointer-events-none" />
          <div className="lunera-container relative z-10 max-w-2xl text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm text-[11px] font-mono uppercase tracking-wider text-white mb-3">
              Playbooks
            </span>
            <h1 className="text-[26px] sm:text-[38px] font-semibold tracking-[-0.035em] leading-[1.12] mb-3">
              Guides to grow organically.
            </h1>
            <p className="text-[13.5px] sm:text-[15px] text-white/85">
              How 5 branded Instagram pages, templated reels, and pinned comment promos bring daily sales.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16 tm-section-ice">
          <div className="lunera-container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {BLOG_POSTS.map((post, idx) => (
                <AppearBox key={post.slug} delay={idx * 0.05}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group bg-white border border-[#e7ebf2] rounded-[22px] overflow-hidden hover:border-[#bfd4ff] hover:shadow-[0_18px_36px_-22px_rgba(36,99,235,0.28)] transition-all flex flex-col h-full"
                  >
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#e7ebf2] bg-[#f6f8fb]">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#6b7690] mb-2 font-mono">
                          <span>{post.date}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h5 className="text-[15.5px] font-semibold text-[#0a1630] mb-1.5 group-hover:text-[#2463eb] transition-colors">
                          {post.title}
                        </h5>
                        <p className="text-[13px] text-[#55607a] leading-relaxed mb-4">
                          {post.excerpt}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2463eb]">
                        <span>Read Playbook</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </AppearBox>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
