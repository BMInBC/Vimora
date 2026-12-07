export type VisitorEventType = "page_visit" | "conversion" | "download_click";

export interface VisitorActivityEvent {
  id: string;
  visitorId: string;
  isGuest: boolean;
  email: string | null;
  eventType: VisitorEventType;
  path: string;
  inputFormat?: string;
  outputFormat?: string;
  presetName?: string;
  conversionStatus?: "completed" | "failed";
  originalSizeMb?: number;
  outputSizeMb?: number;
  deviceType: string;
  os: string;
  browser: string;
  timezone: string;
  location: string;
  countryCode?: string;
  utmSource?: string;
  utmCampaign?: string;
  referrer?: string;
  timestamp: string;
}

const REDIS_KEY = "vimora:admin:visitor_activity";
const MAX_EVENTS = 500;

declare global {
  // eslint-disable-next-line no-var
  var __vimoraActivityEvents: VisitorActivityEvent[] | undefined;
}

function getMemoryStore(): VisitorActivityEvent[] {
  if (!globalThis.__vimoraActivityEvents) {
    globalThis.__vimoraActivityEvents = [];
  }
  return globalThis.__vimoraActivityEvents;
}

function getRedisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export function getActivityStorageMode(): "redis" | "memory" {
  return getRedisCredentials() ? "redis" : "memory";
}

export async function saveVisitorActivityEvent(
  event: VisitorActivityEvent
): Promise<"redis" | "memory"> {
  const creds = getRedisCredentials();
  if (creds) {
    try {
      const serialized = JSON.stringify(event);
      await fetch(`${creds.url}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${creds.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["LPUSH", REDIS_KEY, serialized],
          ["LTRIM", REDIS_KEY, 0, MAX_EVENTS - 1],
        ]),
        cache: "no-store",
      });
      return "redis";
    } catch {
      // Fall back to in-memory if Redis request fails transiently
    }
  }

  const store = getMemoryStore();
  store.unshift(event);
  if (store.length > MAX_EVENTS) {
    store.length = MAX_EVENTS;
  }
  return "memory";
}

export async function listVisitorActivityEvents(
  limit = 200
): Promise<{ events: VisitorActivityEvent[]; storageMode: "redis" | "memory" }> {
  const creds = getRedisCredentials();
  if (creds) {
    try {
      const res = await fetch(
        `${creds.url}/lrange/${encodeURIComponent(REDIS_KEY)}/0/${Math.max(0, limit - 1)}`,
        {
          headers: {
            Authorization: `Bearer ${creds.token}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { result?: string[] };
        const parsed: VisitorActivityEvent[] = [];
        for (const item of data.result || []) {
          try {
            parsed.push(JSON.parse(item) as VisitorActivityEvent);
          } catch {}
        }
        return { events: parsed, storageMode: "redis" };
      }
    } catch {
      // Fall through to memory store
    }
  }

  return {
    events: getMemoryStore().slice(0, limit),
    storageMode: "memory",
  };
}
