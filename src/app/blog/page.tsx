import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { SITE_URL } from "@/lib/site";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Vimora Video & Audio Converter",
  description:
    "Guides on converting HEVC, MOV, and MKV to MP4, shrinking videos for WhatsApp and Discord, and reframing widescreen clips for vertical feeds offline.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size={28} priority />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
            <Link
              href="/download"
              className="inline-flex items-center gap-1.5 bg-slate-950 text-white text-xs font-bold px-3.5 py-2 rounded-md hover:bg-slate-800 transition-colors"
            >
              Download
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 sm:py-16">
        <div className="mb-10 pb-6 border-b border-slate-200">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B6FFB] mb-2">
            Vimora Blog
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-3">
            Guides for Offline Video &amp; Audio Workflows
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            Practical guides on converting, compressing, and reframing media locally on Windows without cloud uploads or watermarks.
          </p>
        </div>

        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 hover:border-slate-300 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-2">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-[#0B6FFB] transition-colors"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {post.description}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B6FFB] hover:text-[#0958cc] transition-colors"
              >
                Read article <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
