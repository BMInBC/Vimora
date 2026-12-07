"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/firebase/authContext";
import { Logo } from "@/components/Logo";
import {
  Download, CheckCircle2, Shield, Cpu, Monitor,
  HardDrive, FileCode, ArrowLeft, Terminal, AlertTriangle
} from "lucide-react";

export default function DownloadPage() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("auto") === "1" || params.get("download") === "true") {
        const link = document.createElement("a");
        link.href = "/downloads/Vimora_1.0.0_x64_en-US.msi";
        link.download = "Vimora_1.0.0_x64_en-US.msi";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans flex flex-col">
      {/* Navigation */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {!loading && !user ? (
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <Logo size={28} priority />
            </Link>
          ) : (
            <div />
          )}
          <div className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-medium">
            <Link href="/" className="text-slate-600 hover:text-slate-900 flex items-center gap-1 whitespace-nowrap">
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Home
            </Link>
            <Link
              href="/converter"
              className="bg-slate-950 hover:bg-slate-800 text-white font-bold px-3 sm:px-4 py-2 rounded-xl transition-all shadow-sm whitespace-nowrap"
            >
              Web Converter
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#0B6FFB]/10 text-[#0B6FFB] text-xs font-bold px-3.5 py-1.5 rounded-full mb-6">
            <Monitor className="w-3.5 h-3.5 shrink-0" /> Official Desktop Release (Tauri 2) &bull; Windows &amp; macOS
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold font-nunito tracking-tight text-slate-950 mb-4">
            Download Vimora Desktop
          </h1>
          <p className="text-slate-600 text-base md:text-lg">
            Convert, compress, and resize your videos and audio right on your PC. Fast, 100% private, and watermark-free—with zero file uploads or cloud limits.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 flex-wrap">
            <a
              href="https://github.com/BMInBC/Vimora/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-slate-950 hover:bg-slate-800 text-white font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <Download className="w-5 h-5 text-[#0BB3FA] shrink-0" />
              Windows Installer (.msi / .exe)
            </a>
            <a
              href="https://github.com/BMInBC/Vimora/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0B6FFB] hover:bg-blue-600 text-white font-bold px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <Download className="w-5 h-5 text-white shrink-0" />
              macOS Installer (.dmg Universal)
            </a>
            <a
              href="https://github.com/BMInBC/Vimora/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold px-6 py-3.5 sm:py-4 rounded-2xl border border-slate-200 shadow-sm transition-all text-sm"
              title="All releases and platform binaries on GitHub"
            >
              <HardDrive className="w-4 h-4 text-slate-600 shrink-0" />
              All Releases on GitHub
            </a>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Version 1.0.0 &bull; Windows 10/11 & macOS 11+ (Apple Silicon & Intel) &bull; 100% Offline & Private
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-900">
              <Cpu className="w-5 h-5 text-[#0B6FFB]" />
            </div>
            <h3 className="font-bold text-lg font-nunito mb-1">Direct Hardware Access</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Bypasses browser sandbox limits to saturate your NVIDIA, AMD, or Intel GPU encoder chips for peak FPS.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-900">
              <Shield className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="font-bold text-lg font-nunito mb-1">Air-Gapped Privacy</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Convert sensitive commercial footage, proprietary client video, and personal audio with 100% offline security.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-4 text-slate-900">
              <FileCode className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="font-bold text-lg font-nunito mb-1">Batch Explorer Drag & Drop</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Drag hundreds of gigabytes directly from Windows File Explorer without memory throttling or page limits.
            </p>
          </div>
        </div>

        {/* System Requirements & Verification */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-bold font-nunito">System Requirements &amp; Prerequisites</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <h3 className="font-bold text-slate-700">Minimum Requirements</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>Windows</strong>: Windows 10 (Build 19041+) or Windows 11 (64-bit)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>macOS</strong>: macOS 11 Big Sur, Monterey, Ventura, Sonoma, or Sequoia</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span>4 GB RAM (8 GB+ recommended for 4K video)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span>200 MB free storage for application</span></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-slate-700">Hardware Acceleration Support</h3>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>Apple Silicon</strong>: M1, M2, M3, M4 &amp; Intel Macs (VideoToolbox)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>NVIDIA</strong>: GTX 900 series, RTX 20/30/40/50 series (NVENC)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>AMD</strong>: Radeon RX 400 or newer / RDNA (AMF)</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> <span><strong>Intel</strong>: Skylake 6th Gen Core or newer / Intel Arc (QuickSync)</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-start gap-3 bg-blue-50/50 p-4 rounded-xl border border-blue-200/60">
            <Terminal className="w-5 h-5 text-[#0B6FFB] shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <strong>FFmpeg Engine:</strong> Vimora communicates directly with FFmpeg. On Windows and macOS systems, Vimora auto-detects FFmpeg in standard installation paths or PATH (e.g. WinGet on Windows, Homebrew on macOS) and unlocks maximum hardware acceleration.
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-8 px-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Vimora Desktop. Built with Tauri 2 and Next.js.
      </footer>
    </div>
  );
}