import { buildSafeFfmpegArgs } from "./converter";
import type { ConversionOptions, OutputFormat } from "../types";

type FFmpegInstance = import("@ffmpeg/ffmpeg").FFmpeg;

let ffmpegInstance: FFmpegInstance | null = null;
let loadPromise: Promise<FFmpegInstance> | null = null;

const CORE_CDNS = [
  "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd",
  "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd",
];

function getMimeType(format: OutputFormat | string): string {
  switch (format.toLowerCase()) {
    case "mp4":
    case "m4v":
      return "video/mp4";
    case "webm":
      return "video/webm";
    case "mov":
      return "video/quicktime";
    case "mkv":
      return "video/x-matroska";
    case "avi":
      return "video/x-msvideo";
    case "mp3":
      return "audio/mpeg";
    case "wav":
      return "audio/wav";
    case "aac":
      return "audio/aac";
    case "flac":
      return "audio/flac";
    case "ogg":
      return "audio/ogg";
    default:
      return "application/octet-stream";
  }
}

export function shouldUseBrowserWasm(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  // Use local native /api/convert on localhost; use 100% client-side WebAssembly on hosted Vercel/production
  return host !== "localhost" && host !== "127.0.0.1";
}

async function getLoadedFfmpeg(
  onStatus?: (msg: string) => void
): Promise<FFmpegInstance> {
  if (ffmpegInstance && ffmpegInstance.loaded) {
    return ffmpegInstance;
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = (async () => {
    onStatus?.("Loading in-browser FFmpeg engine (~30 MB, cached after first load)...");
    const [{ FFmpeg }, { toBlobURL }] = await Promise.all([
      import("@ffmpeg/ffmpeg"),
      import("@ffmpeg/util"),
    ]);

    const instance = new FFmpeg();
    let lastError: unknown = null;

    for (const baseUrl of CORE_CDNS) {
      try {
        const coreURL = await toBlobURL(
          `${baseUrl}/ffmpeg-core.js`,
          "text/javascript"
        );
        const wasmURL = await toBlobURL(
          `${baseUrl}/ffmpeg-core.wasm`,
          "application/wasm"
        );
        await instance.load({ coreURL, wasmURL });
        ffmpegInstance = instance;
        return instance;
      } catch (err) {
        lastError = err;
      }
    }

    loadPromise = null;
    throw new Error(
      `Could not load in-browser FFmpeg engine: ${
        lastError instanceof Error ? lastError.message : "Network error"
      }`
    );
  })();

  return loadPromise;
}

export interface BrowserConvertParams {
  file: File;
  outputFileName: string;
  options: ConversionOptions;
  durationSeconds?: number;
  sourceWidth?: number;
  sourceHeight?: number;
  sourceFps?: number;
  hasAudio?: boolean;
  onProgress?: (percent: number, speed?: string) => void;
  signal?: AbortSignal;
}

export interface BrowserConvertResult {
  downloadUrl: string;
  outputFileName: string;
  outputSizeBytes: number;
  encoderUsed: string;
}

export async function convertBrowserMedia(
  params: BrowserConvertParams
): Promise<BrowserConvertResult> {
  const {
    file,
    outputFileName,
    options,
    durationSeconds,
    sourceWidth,
    sourceHeight,
    sourceFps,
    hasAudio,
    onProgress,
    signal,
  } = params;

  onProgress?.(2, "Loading engine...");
  const ffmpeg = await getLoadedFfmpeg();

  if (signal?.aborted) {
    throw new DOMException("Conversion canceled by user", "AbortError");
  }

  const { fetchFile } = await import("@ffmpeg/util");

  const inputExt = (file.name.split(".").pop() || "mp4").toLowerCase();
  const outputExt = (options.outputFormat || "mp4").toLowerCase();
  const safeId = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const inName = `in_${safeId}.${inputExt}`;
  const outName = `out_${safeId}.${outputExt}`;

  const logs: string[] = [];
  const logHandler = ({ message }: { message: string }) => {
    if (message) {
      logs.push(message);
      if (logs.length > 40) logs.shift();
    }
  };

  const progressHandler = ({ progress }: { progress: number }) => {
    if (typeof progress === "number" && isFinite(progress)) {
      const pct = Math.min(99, Math.max(5, Math.round(5 + progress * 93)));
      onProgress?.(pct, "Browser WASM");
    }
  };

  const abortHandler = () => {
    try {
      ffmpeg.terminate();
    } catch {}
    ffmpegInstance = null;
    loadPromise = null;
  };

  ffmpeg.on("log", logHandler);
  ffmpeg.on("progress", progressHandler);
  signal?.addEventListener("abort", abortHandler, { once: true });

  try {
    onProgress?.(4, "Reading file...");
    const fileData = await fetchFile(file);
    await ffmpeg.writeFile(inName, fileData);

    // Build FFmpeg args for CPU WebAssembly (no hardware GPU encoders in browser WASM)
    const wasmOptions: ConversionOptions = {
      ...options,
      // Use H.264 in browser WASM so large files finish smoothly on phones/laptops
      videoCodec:
        options.videoCodec === "hevc" || options.videoCodec === "av1"
          ? "h264"
          : options.videoCodec,
    };

    const rawArgs = buildSafeFfmpegArgs({
      inputPath: inName,
      outputPath: outName,
      options: wasmOptions,
      enableGpu: false,
      durationSeconds,
    });

    // Strip flags not needed/supported by ffmpeg.wasm exec and tune for fast mobile/browser CPU encoding
    const args: string[] = [];
    for (let i = 0; i < rawArgs.length; i++) {
      if (rawArgs[i] === "-progress") {
        i += 1; // skip pipe:1
        continue;
      }
      if (rawArgs[i] === "-nostats") continue;

      // Speedup 1: switch x264 -preset medium -> ultrafast (~4x-5x faster on single-threaded mobile WASM)
      if (rawArgs[i] === "-preset" && i + 1 < rawArgs.length) {
        args.push("-preset", "ultrafast");
        i += 1;
        continue;
      }

      // Speedup 2: use fast_bilinear scaling & lighter blur in browser WASM (keeps desktop Lanczos intact)
      if ((rawArgs[i] === "-vf" || rawArgs[i] === "-filter_complex") && i + 1 < rawArgs.length) {
        const tunedFilter = rawArgs[i + 1]
          .replace(/flags=lanczos\+accurate_rnd/g, "flags=fast_bilinear")
          .replace(/boxblur=25:5/g, "boxblur=12:2");
        args.push(rawArgs[i], tunedFilter);
        i += 1;
        continue;
      }

      args.push(rawArgs[i]);
    }

    onProgress?.(6, "Encoding locally...");
    const exitCode = await ffmpeg.exec(args);

    if (signal?.aborted) {
      throw new DOMException("Conversion canceled by user", "AbortError");
    }

    if (exitCode !== 0) {
      const tail = logs.slice(-6).join(" | ");
      throw new Error(
        `In-browser FFmpeg exited with code ${exitCode}${tail ? `: ${tail}` : ""}`
      );
    }

    const rawOutput = await ffmpeg.readFile(outName);
    const bytes =
      rawOutput instanceof Uint8Array
        ? new Uint8Array(rawOutput)
        : new TextEncoder().encode(String(rawOutput));

    const blob = new Blob([bytes], { type: getMimeType(outputExt) });
    const downloadUrl = URL.createObjectURL(blob);

    onProgress?.(100, "Done");
    return {
      downloadUrl,
      outputFileName,
      outputSizeBytes: blob.size,
      encoderUsed: "wasm (libx264)",
    };
  } finally {
    ffmpeg.off("log", logHandler);
    ffmpeg.off("progress", progressHandler);
    signal?.removeEventListener("abort", abortHandler);
    try {
      await ffmpeg.deleteFile(inName);
    } catch {}
    try {
      await ffmpeg.deleteFile(outName);
    } catch {}
  }
}
