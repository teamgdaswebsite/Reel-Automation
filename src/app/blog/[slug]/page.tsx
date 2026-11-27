import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS } from "@/data/lunera-data";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#0a1630] flex flex-col">
      <Navbar />

      <main className="flex-1 py-10 sm:py-16">
        <article className="lunera-container max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-[#55607a] mb-6 font-medium">
            <Link
              href="/blog"
              className="hover:text-[#2463eb] transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Playbooks</span>
            </Link>
            <span>/</span>
            <span className="text-[#0a1630] truncate">{post.title}</span>
          </div>

          <h1 className="text-[26px] sm:text-[38px] font-semibold tracking-[-0.03em] text-[#0a1630] leading-[1.15] mb-5">
            {post.title}
          </h1>

          <div className="flex items-center justify-between py-3.5 border-y border-[#e7ebf2] mb-7 text-sm">
            <div>
              <p className="font-semibold text-[#0a1630] text-[13.5px]">{post.author}</p>
              <p className="text-xs text-[#55607a]">{post.authorRole}</p>
            </div>
            <time className="text-xs font-mono text-[#6b7690]">
              {post.date} · {post.readTime}
            </time>
          </div>

          <div className="aspect-[16/9] rounded-[22px] overflow-hidden border border-[#e7ebf2] mb-8 bg-[#f6f8fb]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-7">
            {post.sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#0a1630] mb-2">
                  {sec.heading}
                </h2>
                <p className="text-[15px] text-[#55607a] leading-[1.7]">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
