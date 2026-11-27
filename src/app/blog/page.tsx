"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppearBox, StaggerHeading, SectionTag } from "@/components/ui/MotionPrimitives";
import { BLOG_POSTS } from "@/data/lunera-data";

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <div className="lunera-container">
          <div className="max-w-2xl mb-16">
            <AppearBox>
              <SectionTag>Playbooks</SectionTag>
            </AppearBox>
            <StaggerHeading
              text="Guides to grow organically."
              as="h1"
              className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-black mt-4 mb-4 leading-[1.1]"
            />
            <p className="text-base text-[#605f5f] leading-relaxed">
              Practical strategies on keeping your Instagram grid clean while scaling 5 pages to bring daily WhatsApp leads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <AppearBox key={post.slug} delay={idx * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group bg-[#fafafa] border border-[#e6e6e6] rounded-[24px] overflow-hidden hover:bg-white hover:border-[#cccccc] hover:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.08)] transition-all flex flex-col h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#eeeeee] bg-white">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#999999] mb-3 font-mono">
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h5 className="text-lg font-semibold text-black mb-2 group-hover:text-[#4686fe] transition-colors">
                        {post.title}
                      </h5>
                      <p className="text-sm text-[#605f5f] leading-relaxed mb-5">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-black group-hover:text-[#4686fe] transition-colors">
                      <span>Read Playbook</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </AppearBox>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
