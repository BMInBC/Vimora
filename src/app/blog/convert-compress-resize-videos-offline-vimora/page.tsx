import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE_URL } from "@/lib/site";
import { ArrowLeft, Calendar, ChevronDown, Clock, Download, Check } from "lucide-react";

const POST_URL = `${SITE_URL}/blog/convert-compress-resize-videos-offline-vimora`;

export const metadata: Metadata = {
  title: "Vimora: Convert, Compress & Resize Videos Offline on Windows",
  description:
    "Convert HEVC, MOV, and MKV to MP4, shrink clips for WhatsApp or Discord, and reframe 16:9 to 9:16 offline on Windows with Vimora.",
  keywords: [
    "video converter",
    "video compressor",
    "hevc to mp4",
    "mov to mp4",
    "tiktok video resizer",
    "offline media converter",
    "vimora",
  ],
  authors: [{ name: "BMInBC" }],
  alternates: {
    canonical: POST_URL,
  },
  openGraph: {
    title: "Vimora: Convert, Compress & Resize Videos Offline on Windows",
    description:
      "Convert HEVC, MOV, and MKV to MP4, shrink clips for WhatsApp or Discord, and reframe 16:9 to 9:16 offline on Windows with Vimora.",
    type: "article",
    publishedTime: "2026-12-02",
    modifiedTime: "2026-12-02",
    authors: ["BMInBC"],
    siteName: "Vimora",
  },
};

const DESTINATION_ROWS = [
  {
    group: "Short-form vertical",
    presets: "TikTok, Instagram Reels, YouTube Shorts",
    specs: "1080×1920 (9:16), MP4",
    fps: "30 / 60",
  },
  {
    group: "Social feed",
    presets: "Instagram Feed, X / Twitter, Facebook",
    specs: "1:1 square or 16:9 MP4",
    fps: "30 / 60",
  },
  {
    group: "Messaging & communities",
    presets: "WhatsApp, Discord, Telegram",
    specs: "Under 16 MB, 20 MB, 50 MB",
    fps: "Auto-budget",
  },
  {
    group: "YouTube",
    presets: "1080p 60fps, High-Quality, 4K Ultra HD",
    specs: "16:9 MP4 (H.264 / HEVC)",
    fps: "60",
  },
  {
    group: "Audio extraction",
    presets: "MP3, Lossless WAV, Podcast Master",
    specs: "320 kbps MP3 / PCM WAV",
    fps: "Audio only",
  },
];

const PLAN_COMPARISON_ROWS = [
  {
    feature: "Watermarks",
    free: "None",
    pro: "None",
    freeHighlight: true,
  },
  {
    feature: "GPU Acceleration (NVENC, QSV, AMF)",
    free: "Included",
    pro: "Included",
    freeHighlight: true,
  },
  {
    feature: "Maximum Export Resolution",
    free: "1080p Full HD",
    pro: "8K UHD & 4K 60fps",
    freeHighlight: false,
  },
  {
    feature: "Batch Queue Size",
    free: "Up to 3 files",
    pro: "Unlimited files",
    freeHighlight: false,
  },
  {
    feature: "Custom Presets",
    free: "1 preset",
    pro: "Unlimited presets",
    freeHighlight: false,
  },
  {
    feature: "Conversion History",
    free: "Last 20 exports",
    pro: "Unlimited history",
    freeHighlight: false,
  },
  {
    feature: "Archival Masters",
    free: "Standard presets",
    pro: "Full archival presets",
    freeHighlight: false,
  },
];

export default function VimoraOfflineBlogPost() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Vimora: Convert, Compress & Resize Videos Offline on Windows",
    description:
      "Convert HEVC, MOV, and MKV to MP4, shrink clips for WhatsApp or Discord, and reframe 16:9 to 9:16 offline on Windows with Vimora.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    author: {
      "@type": "Organization",
      name: "BMInBC",
    },
    publisher: {
      "@type": "Organization",
      name: "Vimora",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": POST_URL,
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size={28} priority />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Posts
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

      <main className="max-w-4xl mx-auto px-6 pt-10 sm:pt-12">
        <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-12 shadow-xs">
          {/* Article Meta */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
              Product Guide
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              December 2, 2026
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              5 min read
            </span>
            <span>By BMInBC</span>
          </div>

          {/* H1 Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight mb-6">
            Vimora: Convert, Compress &amp; Resize Videos Offline on Windows
          </h1>

          {/* Intro */}
          <div className="space-y-4 text-base text-slate-700 leading-relaxed mb-8">
            <p>
              If you have ever waited ten minutes for a browser-based converter to upload a 1 GB iPhone clip, only to hit a paywall or a watermark on the export, you already know why cloud video tools break down for real work. Every time you need to shrink a clip for Discord, turn a widescreen recording into a TikTok, or open an HEVC file on Windows, sending raw footage to a remote server slows you down.
            </p>
            <p>
              <strong>Vimora</strong> (Vimora Video &amp; Audio Converter) is a Windows desktop application that runs the entire conversion pipeline locally on your PC. Powered by an embedded FFmpeg engine and automatic GPU acceleration (NVIDIA NVENC, Intel Quick Sync, and AMD AMF), it converts, compresses, and reframes video and audio without file uploads, cloud queues, or watermarks.
            </p>
          </div>

          {/* Key Takeaways Box */}
          <aside className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B6FFB] shrink-0 mt-0.5" />
                <span>
                  <strong>100% local processing:</strong> Your videos and audio never leave your PC, eliminating upload wait times, file-size paywalls, and watermarks.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B6FFB] shrink-0 mt-0.5" />
                <span>
                  <strong>Exact target-size compression:</strong> Fit fast-sending targets like WhatsApp (under 16 MB) or Discord&apos;s 20 MB cap automatically without guessing bitrates.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B6FFB] shrink-0 mt-0.5" />
                <span>
                  <strong>Smart 9:16 vertical reframing:</strong> Turn landscape 16:9 footage into TikTok, Instagram Reels, and YouTube Shorts clips with live phone-mockup previews.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0B6FFB] shrink-0 mt-0.5" />
                <span>
                  <strong>Automatic GPU acceleration:</strong> Vimora detects NVIDIA NVENC, Intel Quick Sync, or AMD AMF hardware encoders for faster exports, with safe CPU fallback.
                </span>
              </li>
            </ul>
          </aside>

          <div className="space-y-10 text-slate-700 leading-relaxed">
            {/* Section 1 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Why Online Video Converters Slow Creators Down
              </h2>
              <p className="mb-3">
                Online converters are built for occasional tiny files, not daily creator workflows or large camera recordings. Uploading gigabytes of raw 1080p or 4K footage over a standard internet connection takes longer than the conversion itself, and most web tools cap free file sizes, throttle export speeds, or stamp a watermark across your video.
              </p>
              <p>
                Running conversions locally on your own hardware flips that equation. Because Vimora executes FFmpeg directly inside a lightweight native Windows app, your conversion starts the instant you drop in a file or folder. There is no upload bar, no server queue, and no third-party cloud storing your unreleased client edits or personal clips.
              </p>
            </section>

            {/* Section 2 + Oxfords Table 1 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Built-In Destination Presets Instead of Codec Guesswork
              </h2>
              <p className="mb-6">
                You do not need to memorize container formats, AAC sample rates, or H.264 profiles just to post a video. Vimora organizes exports by where your file is actually going, so you pick a destination and let the app configure the technical settings for you.
              </p>

              {/* Oxfords Table 1: single hairline separator, subtle header surface, strongest weight on identifying column, right-aligned tabular-nums */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th scope="col" className="py-3.5 pl-5 pr-4">
                        Destination
                      </th>
                      <th scope="col" className="py-3.5 px-4">
                        Included presets
                      </th>
                      <th scope="col" className="py-3.5 px-4">
                        Output format
                      </th>
                      <th scope="col" className="py-3.5 pl-4 pr-5 text-right">
                        Frame rate (fps)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {DESTINATION_ROWS.map((row) => (
                      <tr
                        key={row.group}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="py-4 pl-5 pr-4 font-semibold text-slate-950 whitespace-nowrap">
                          {row.group}
                        </td>
                        <td className="py-4 px-4 text-slate-600">{row.presets}</td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 font-mono text-xs font-medium whitespace-nowrap">
                            {row.specs}
                          </span>
                        </td>
                        <td className="py-4 pl-4 pr-5 text-right font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                          {row.fps}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Compress Videos to an Exact File Size Without Trial and Error
              </h2>
              <p className="mb-3">
                Fit fast-sending targets like WhatsApp (under 16 MB) or Discord&apos;s 20 MB cap without exporting three times to guess the bitrate. While WhatsApp&apos;s hard media caps reach 100 MB (720p) or 64 MB (480p) and 2 GB for documents, keeping clips under 16 MB is the fast-sending, low-data sweet spot that avoids slow uploads and heavy re-compression.
              </p>
              <p>
                Pick a preset target such as <strong>10 MB, 16 MB, 20 MB, 50 MB, 100 MB</strong>, or type any custom megabyte limit. Vimora calculates the video and audio bitrate budget for your clip&apos;s duration and resolution before encoding starts, warns you if a target is too tight for the clip length, and checks the final output size when the export finishes. When hitting an exact megabyte ceiling matters most, you can enable optional two-pass encoding for tight size accuracy.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Turn Landscape Footage into 9:16 Vertical Clips
              </h2>
              <p className="mb-4">
                Reposting widescreen YouTube videos, gameplay recordings, or interviews to TikTok, Reels, and Shorts often leaves awkward black bars or cuts off the speaker. Vimora includes a live 9:16 phone-mockup preview so you see how your actual video frames before you export.
              </p>
              <ol className="list-decimal pl-5 space-y-2 text-slate-700">
                <li>
                  <strong>Crop to Fill:</strong> Fills the full <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">1080×1920</code> vertical frame with Center, Top, Bottom, or manual framing control.
                </li>
                <li>
                  <strong>Blurred Background:</strong> Keeps the full widescreen video centered over a matching blurred backdrop.
                </li>
                <li>
                  <strong>Black Bars:</strong> Preserves the entire original frame cleanly inside a vertical canvas.
                </li>
                <li>
                  <strong>Keep Original Aspect Ratio:</strong> Exports in the source dimensions when you only want format conversion or compression.
                </li>
              </ol>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Convert HEVC, iPhone MOV, MKV, WebM, and AVI to Universal MP4
              </h2>
              <p className="mb-3">
                Windows users frequently run into iPhone HEVC (H.265) or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.mov</code> clips that refuse to open in older editors, or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.mkv</code> and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.webm</code> downloads that will not play cleanly on mobile devices. Vimora accepts HEVC/H.265, MOV, MKV, WebM, AVI, and MP4 inputs and converts them locally into universal MP4 files with zero extra codec packs required.
              </p>
              <p>
                Every conversion uses your PC&apos;s detected hardware encoder when available (NVIDIA NVENC, Intel Quick Sync, or AMD AMF) and automatically falls back to reliable CPU encoding (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">x264</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">x265</code>, or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">VP9</code>) on machines without a dedicated GPU.
              </p>
            </section>

            {/* Section 6 + Oxfords Table 2 */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Free vs. Pro: What You Get Out of the Box
              </h2>
              <p className="mb-6">
                Vimora&apos;s free tier is built to be genuinely useful for everyday creators, not a crippled trial. You get unlimited 1080p MP4 and MP3 exports, GPU hardware acceleration, exact target-size compression, and zero watermarks.
              </p>

              {/* Oxfords Table 2: comparison table with quiet Pro column tint and clear status marks */}
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th scope="col" className="py-3.5 pl-5 pr-4">
                        Capability
                      </th>
                      <th scope="col" className="py-3.5 px-4">
                        Vimora Free
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-5 text-right text-[#0B6FFB] bg-[#0B6FFB]/[0.04]"
                      >
                        Vimora Pro
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {PLAN_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.feature}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="py-4 pl-5 pr-4 font-semibold text-slate-950">
                          {row.feature}
                        </td>
                        <td className="py-4 px-4 text-slate-600">
                          {row.freeHighlight ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-semibold">
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              {row.free}
                            </span>
                          ) : (
                            row.free
                          )}
                        </td>
                        <td className="py-4 pl-4 pr-5 text-right font-semibold text-slate-950 tabular-nums bg-[#0B6FFB]/[0.03]">
                          {row.pro}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ Section (Accessible native dropdowns) */}
            <section className="pt-4 border-t border-slate-200">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mb-5">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
                <details className="group" open>
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-bold text-slate-900">
                      Does Vimora upload my videos to any server?
                    </h3>
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed">
                    No. All video and audio probing, resizing, compression, and encoding run 100% locally on your Windows PC using an embedded FFmpeg engine. Your files never leave your computer.
                  </div>
                </details>

                <details className="group">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-bold text-slate-900">
                      Do I need a dedicated graphics card to use Vimora?
                    </h3>
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed">
                    No. Vimora automatically detects NVIDIA, Intel, and AMD hardware encoders for faster exports, and safely falls back to CPU encoding (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono">x264</code> / <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono">x265</code>) if your system does not have a supported GPU.
                  </div>
                </details>

                <details className="group">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-bold text-slate-900">
                      Can I extract just the audio from a video file?
                    </h3>
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed">
                    Yes. Select the Audio destination group to extract audio from any supported video into <strong>MP3 (320 kbps)</strong>, <strong>lossless WAV</strong>, or a <strong>Podcast Audio Master</strong> preset.
                  </div>
                </details>

                <details className="group">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-slate-900 hover:bg-slate-50/70 transition-colors [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base font-bold text-slate-900">
                      Will the free version put a watermark on my videos?
                    </h3>
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed">
                    Never. Both Vimora Free and Vimora Pro export clean, watermark-free video and audio files.
                  </div>
                </details>
              </div>
            </section>

            {/* Bottom CTA — aligned 100% with local offline desktop app */}
            <section className="bg-slate-950 text-white rounded-xl p-8 text-center">
              <h2 className="text-2xl font-extrabold mb-2">
                Ready to Convert Faster on Your Own PC?
              </h2>
              <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
                Stop waiting on cloud upload bars and file-size paywalls. Download Vimora for Windows 10/11 to convert, compress, and resize your videos 100% offline.
              </p>
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 bg-[#0B6FFB] hover:bg-[#0958cc] text-white text-xs font-bold px-6 py-3.5 rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Vimora for Windows
              </Link>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
