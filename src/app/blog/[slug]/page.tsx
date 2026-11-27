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
    <div className="min-h-screen bg-white text-black flex flex-col">
      <Navbar />

      <main className="flex-1 py-16 sm:py-24">
        <article className="lunera-container max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-[#605f5f] mb-8 font-medium">
            <Link href="/blog" className="hover:text-black transition-colors inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Playbooks</span>
            </Link>
            <span>/</span>
            <span className="text-black truncate">{post.title}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-black leading-[1.12] mb-6">
            {post.title}
          </h1>

          <div className="flex items-center justify-between py-4 border-y border-[#eeeeee] mb-8 text-sm">
            <div>
              <p className="font-semibold text-black">{post.author}</p>
              <p className="text-xs text-[#605f5f]">{post.authorRole}</p>
            </div>
            <time className="text-xs font-mono text-[#999999]">
              {post.date} • {post.readTime}
            </time>
          </div>

          <div className="aspect-[16/9] rounded-[24px] overflow-hidden border border-[#e6e6e6] mb-10 bg-[#fafafa]">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8">
            {post.sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-black mb-3">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#605f5f] leading-[1.7]">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
