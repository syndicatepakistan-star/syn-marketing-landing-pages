/**
 * Creator links of the website's own affiliate programme: `?aff=<affiliate id>`.
 *
 * the-syndicate.com pays the commission but cannot read this domain's storage. So the click is reported
 * from here, and the creator goes along with every checkout and every link to the-syndicate.com
 * (Frontend-Dashboard affiliateAttribution.ts reads the same params). The credit lasts 30 days.
 */
import { landedFromGrinLink } from "@/lib/grin";

const CLICK_API = "https://the-syndicate.com/api/track/click";
const STORAGE_KEY = "syndicate_affiliate";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30;
const ID = /^[A-Za-z0-9_-]{3,80}$/;

type Affiliate = { id: string; visitorId: string; savedAt: number };

let current: Affiliate | null = null;

function readSaved(): Affiliate | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null") as Partial<Affiliate> | null;
    if (!saved || !ID.test(String(saved.id)) || !ID.test(String(saved.visitorId))) return null;
    if (typeof saved.savedAt !== "number" || Date.now() - saved.savedAt > MAX_AGE_MS) return null;
    return saved as Affiliate;
  } catch {
    return null;
  }
}

function newVisitorId(): string {
  return `v-${window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`}`;
}

/** Call once at startup after `initGrin`, before the router can change the URL. The latest creator link wins. */
export function initAffiliate(): void {
  if (typeof window === "undefined") return;
  const saved = readSaved();
  const id = (new URLSearchParams(window.location.search).get("aff") || "").trim();
  if (!ID.test(id)) {
    // A newer GRIN creator link takes over, so one sale never pays two creators.
    if (landedFromGrinLink()) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Storage blocked: nothing was saved.
      }
      return;
    }
    current = saved;
    return;
  }

  current = { id, visitorId: saved?.id === id ? saved.visitorId : newVisitorId(), savedAt: Date.now() };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Storage blocked: the creator still counts for this visit.
  }
  // Local and preview copies must not add clicks. The backend counts each visitor once per creator.
  if (!/(^|\.)thesyndicatecreators\.org$/.test(window.location.hostname)) return;
  void fetch(CLICK_API, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ affiliate_id: id, visitor_id: current.visitorId }),
  }).catch(() => undefined);
}

export function hasAffiliate(): boolean {
  return current !== null;
}

/** Identifies the creator, so a checkout session is never reused for another one. */
export function affiliateCacheKey(): string {
  return current ? `${current.id}|${current.visitorId}` : "";
}

/** Fields merged into the `/api/landing/checkout-session` body. */
export function affiliateCheckoutFields(): { affiliate_id?: string; visitor_id?: string } {
  return current ? { affiliate_id: current.id, visitor_id: current.visitorId } : {};
}

/** Put the creator on a the-syndicate.com URL so credit survives the domain change. */
export function withAffiliate(href: string): string {
  if (!current || !href) return href;
  try {
    const url = new URL(href);
    if (url.hostname !== "the-syndicate.com") return href;
    url.searchParams.set("aff", current.id);
    url.searchParams.set("affv", current.visitorId);
    url.searchParams.set("afft", String(Math.floor(current.savedAt / 1000)));
    return url.toString();
  } catch {
    return href;
  }
}
