import { NextRequest, NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/firebase/config";
import {
  listVisitorActivityEvents,
  saveVisitorActivityEvent,
  type VisitorActivityEvent,
  type VisitorEventType,
} from "@/lib/analytics/activityStore";

export const dynamic = "force-dynamic";

function cleanString(value: unknown, maxLen = 80): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function decodeHeader(value: string | null): string | undefined {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value).trim() || undefined;
  } catch {
    return value.trim() || undefined;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;

    const rawType = body.eventType;
    const eventType: VisitorEventType =
      rawType === "conversion" || rawType === "download_click"
        ? rawType
        : "page_visit";

    // Extract approximate location from Vercel edge geo headers (no GPS required)
    const city = decodeHeader(req.headers.get("x-vercel-ip-city"));
    const region = decodeHeader(req.headers.get("x-vercel-ip-country-region"));
    const country = decodeHeader(req.headers.get("x-vercel-ip-country"));
    const locationParts = [city, region, country].filter(Boolean);
    const location =
      locationParts.length > 0 ? locationParts.join(", ") : "Unknown / Local";

    const email = cleanString(body.email, 120) || null;
    const event: VisitorActivityEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      visitorId: cleanString(body.visitorId, 40) || "guest_unknown",
      isGuest: !email,
      email,
      eventType,
      path: cleanString(body.path, 120) || "/",
      inputFormat: cleanString(body.inputFormat, 20),
      outputFormat: cleanString(body.outputFormat, 20),
      presetName: cleanString(body.presetName, 80),
      conversionStatus:
        body.conversionStatus === "completed" || body.conversionStatus === "failed"
          ? body.conversionStatus
          : undefined,
      originalSizeMb:
        typeof body.originalSizeMb === "number" && isFinite(body.originalSizeMb)
          ? body.originalSizeMb
          : undefined,
      outputSizeMb:
        typeof body.outputSizeMb === "number" && isFinite(body.outputSizeMb)
          ? body.outputSizeMb
          : undefined,
      deviceType: cleanString(body.deviceType, 30) || "Unknown",
      os: cleanString(body.os, 30) || "Unknown",
      browser: cleanString(body.browser, 40) || "Unknown",
      timezone: cleanString(body.timezone, 60) || "UTC",
      location,
      countryCode: country,
      utmSource: cleanString(body.utmSource, 60),
      utmCampaign: cleanString(body.utmCampaign, 80),
      referrer: cleanString(body.referrer, 100),
      timestamp: new Date().toISOString(),
    };

    const storageMode = await saveVisitorActivityEvent(event);
    return NextResponse.json({ ok: true, storageMode });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const adminEmailHeader = (req.headers.get("x-admin-email") || "").trim().toLowerCase();
  if (!adminEmailHeader || adminEmailHeader !== ADMIN_EMAIL.toLowerCase()) {
    return NextResponse.json({ error: "Forbidden: Admin access only" }, { status: 403 });
  }

  const { events, storageMode } = await listVisitorActivityEvents(200);
  return NextResponse.json({ events, storageMode });
}
