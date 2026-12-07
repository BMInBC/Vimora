import type { VisitorEventType } from "./activityStore";

const VISITOR_ID_KEY = "vimora_anonymous_visitor_id";
const ATTRIBUTION_KEY = "vimora_utm_attribution";

interface StoredAttribution {
  utmSource?: string;
  utmCampaign?: string;
  referrer?: string;
}

export function getOrCreateVisitorId(): string {
  if (typeof window === "undefined") return "guest_server";
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const rand =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 8)
        : Math.random().toString(36).slice(2, 10);
    const created = `guest_${rand}`;
    localStorage.setItem(VISITOR_ID_KEY, created);
    return created;
  } catch {
    return "guest_unknown";
  }
}

export function captureAttribution(): StoredAttribution {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || undefined;
    const utmCampaign = params.get("utm_campaign") || undefined;

    let referrer: string | undefined;
    if (document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (refUrl.host !== window.location.host) {
          referrer = refUrl.host;
        }
      } catch {}
    }

    const raw = localStorage.getItem(ATTRIBUTION_KEY);
    const existing: StoredAttribution = raw ? JSON.parse(raw) : {};
    const merged: StoredAttribution = {
      utmSource: utmSource || existing.utmSource,
      utmCampaign: utmCampaign || existing.utmCampaign,
      referrer: referrer || existing.referrer,
    };

    if (merged.utmSource || merged.utmCampaign || merged.referrer) {
      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return {};
  }
}

function detectClientEnv(): {
  deviceType: string;
  os: string;
  browser: string;
  timezone: string;
} {
  if (typeof window === "undefined") {
    return {
      deviceType: "Unknown",
      os: "Unknown",
      browser: "Unknown",
      timezone: "UTC",
    };
  }

  const ua = navigator.userAgent || "";
  const isTauri = "__TAURI_INTERNALS__" in window || "__TAURI__" in window;

  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const deviceType = isTauri ? "Desktop App" : isMobile ? "Mobile" : "Desktop";

  let os = "Unknown";
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Browser";
  if (isTauri) browser = "Vimora Desktop";
  else if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

  let timezone = "UTC";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {}

  return { deviceType, os, browser, timezone };
}

export interface TrackEventInput {
  eventType: VisitorEventType;
  path?: string;
  email?: string | null;
  inputFormat?: string;
  outputFormat?: string;
  presetName?: string;
  conversionStatus?: "completed" | "failed";
  originalSizeBytes?: number;
  outputSizeBytes?: number;
}

export function trackVisitorEvent(input: TrackEventInput): void {
  if (typeof window === "undefined") return;
  // Never track on /admin itself
  const currentPath = input.path || window.location.pathname || "/";
  if (currentPath.startsWith("/admin")) return;

  try {
    const visitorId = getOrCreateVisitorId();
    const attribution = captureAttribution();
    const env = detectClientEnv();

    const payload = {
      visitorId,
      isGuest: !input.email,
      email: input.email || null,
      eventType: input.eventType,
      path: currentPath,
      inputFormat: input.inputFormat,
      outputFormat: input.outputFormat,
      presetName: input.presetName,
      conversionStatus: input.conversionStatus,
      originalSizeMb:
        typeof input.originalSizeBytes === "number" && input.originalSizeBytes > 0
          ? Number((input.originalSizeBytes / (1024 * 1024)).toFixed(2))
          : undefined,
      outputSizeMb:
        typeof input.outputSizeBytes === "number" && input.outputSizeBytes > 0
          ? Number((input.outputSizeBytes / (1024 * 1024)).toFixed(2))
          : undefined,
      deviceType: env.deviceType,
      os: env.os,
      browser: env.browser,
      timezone: env.timezone,
      utmSource: attribution.utmSource,
      utmCampaign: attribution.utmCampaign,
      referrer: attribution.referrer,
    };

    void fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking: never interfere with user flow
  }
}
